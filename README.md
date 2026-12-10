# AriCanvas — Tienda de Plantillas Ilustradas Editables en Canva

E-commerce editorial de productos digitales construido con **Astro**, **Tailwind CSS v4**, **TypeScript strict** y preparado para desplegar en **Cloudflare Pages / Workers**.

## Características principales (Fase 3)

- **Identidad AriCanvas ("Lemon Cream & Red Wine"):** Paleta `#FFF7E1` / `#790C12` con `Cormorant Garamond`, `Pinyon Script` y `Plus Jakarta Sans`.
- **Sistema de Moneda Híbrido (ARS / USD):** Detección automática por zona horaria/idioma (`src/scripts/currency.ts`), selector **ARS | USD** en el Navbar y precios duales explícitos en `src/data/templates.ts`.
- **Checkout Híbrido y Bóveda Privada:**
  - **ARS (Argentina):** Mercado Pago (`POST /api/checkout/mercadopago` recalculando precios en servidor + `POST /api/webhooks/mercadopago`) y Transferencia Bancaria con **10% OFF** automático, copia de Alias en 1 clic y botón prellenado de WhatsApp.
  - **USD (Internacional):** Checkout por producto conectado a **Lemon Squeezy**.
  - **Seguridad:** Los enlaces reales de Canva viven únicamente en el servidor (`src/server/delivery-vault.ts`), nunca en el bundle del navegador. Si faltan las variables secretas, la tienda opera en **Modo Demo/Sandbox** sin errores 500.
- **Lead Magnet conectado:** `POST /api/leads/subscribe` registra el email en **Brevo** y envía la muestra gratuita (`Calma Diaria`).
- **SEO & Legal:** Datos estructurados JSON-LD (`Organization`, `WebSite`, `Product`, `AggregateRating`, `FAQPage`), `sitemap-index.xml`, `robots.txt`, `/licencia-y-terminos` y `/privacidad`.

## Desarrollo local

```bash
npm install
cp .env.example .env
npm run dev
```

Validación de tipos y build de producción:

```bash
npm run check
npm run build
```

## Despliegue en Cloudflare Pages / Workers

1. En tu panel de **Cloudflare**, creá un proyecto conectado a este repositorio de GitHub.
2. Configurá los parámetros de compilación:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `22` (variable `NODE_VERSION=22` si tu proyecto no usa la versión por defecto).
3. En **Settings → Environment variables**, cargá:
   - **Públicas (Text):** `PUBLIC_WHATSAPP_NUMBER`, `PUBLIC_BANK_ALIAS`, `PUBLIC_BANK_HOLDER`.
   - **Secretas (Encrypt):** `MP_ACCESS_TOKEN`, `MP_WEBHOOK_SECRET`, `BREVO_API_KEY`, `BREVO_LIST_ID` (o `RESEND_API_KEY`), `MAIL_FROM_EMAIL`, `DELIVERY_VAULT_JSON`, `FREE_SAMPLE_URL`.
4. En **Mercado Pago Developers → Tus integraciones → Webhooks**, configurá la URL de notificación apuntando a:
   `https://tudominio.com/api/webhooks/mercadopago` (evento `payment`).
5. Actualizá `site` en `astro.config.mjs`, `public/robots.txt` y las URLs `lemonSqueezyUrl` en `src/data/templates.ts` cuando conectes tu dominio y productos reales.
