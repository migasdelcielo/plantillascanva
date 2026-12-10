// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Dominio definitivo (placeholder listo para reemplazar).
  site: 'https://aricanvas.com',

  // Todas las páginas visuales se prerenderizan (HTML estático servido desde el CDN de Cloudflare).
  // Solo los endpoints de `src/pages/api/**` declaran `export const prerender = false`
  // y se ejecutan on-demand en el Worker.
  output: 'static',
  adapter: cloudflare(),

  // Necesario para que los webhooks externos de Mercado Pago (POST sin mismo Origin)
  // y los endpoints JSON bajo proxies de preview no reciban 403 Forbidden.
  security: {
    checkOrigin: false,
  },

  integrations: [
    sitemap({
      // Las páginas transaccionales no aportan valor SEO.
      filter: (page) => !/\/(gracias|checkout)\//.test(page),
    }),
  ],

  // Variables de entorno tipadas. Las secretas solo existen en el servidor (Worker);
  // las PUBLIC_* se incrustan en el HTML/JS durante el build.
  env: {
    schema: {
      PUBLIC_WHATSAPP_NUMBER: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_BANK_ALIAS: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_BANK_HOLDER: envField.string({ context: 'client', access: 'public', optional: true }),
      MP_ACCESS_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      MP_WEBHOOK_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      BREVO_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      BREVO_LIST_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      MAIL_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      MAIL_FROM_NAME: envField.string({ context: 'server', access: 'secret', optional: true }),
      DELIVERY_VAULT_JSON: envField.string({ context: 'server', access: 'secret', optional: true }),
      FREE_SAMPLE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});