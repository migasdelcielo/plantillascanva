# Estudio Ilustrado — Tienda de Plantillas Editables en Canva

Tienda editorial (Fase 2) de plantillas ilustradas editables en **Canva**, construida con **Astro**, **TypeScript (strict)** y **Tailwind CSS v4** (`@tailwindcss/vite`).

## Sistema de Diseño («Lemon Cream & Red Wine»)

- **Paleta:** Lemon Cream (`#FFF7E1`), Superficie Marfil (`#FFFDF7`), Bordes cálidos (`#EADEC4`), Red Wine (`#790C12` / hover `#58080D`) y Texto Vino-Espresso (`#2B1416` / `#6E5254`).
- **Tipografía:** *Cormorant Garamond* (títulos editoriales), *Pinyon Script* (acento puntual en Hero y Lead Magnet) y *Plus Jakarta Sans* (UI, precios y lectura).
- **Carrito Global:** Store desacoplado en `src/scripts/cart.ts` persistido en `localStorage` y sincronizado mediante eventos (`cart:updated`, `cart:open`) con `src/components/CartDrawer.astro`.

## Estructura del Proyecto

```text
/
├── .github/workflows/deploy.yml  # Despliegue automático en GitHub Pages
├── public/
│   ├── favicon.svg
│   └── images/templates/         # 24 láminas .jpg 4:3 (8 portadas, 8 hover interiores y 8 detalles)
├── src/
│   ├── components/
│   │   ├── CartDrawer.astro      # Carrito lateral global montado en Layout.astro
│   │   ├── CatalogSection.astro  # Filtros, buscador instantáneo, orden y grilla desacoplada
│   │   ├── Footer.astro          # Footer en Red Wine con links rápidos y aviso legal Canva
│   │   ├── Hero.astro            # Propuesta de valor + CTAs + collage enlazado a productos
│   │   ├── HowItWorks.astro      # Flujo de compra y edición en 3 pasos
│   │   ├── LeadMagnetBanner.astro# Bloque protagonista en Red Wine con muestra gratuita
│   │   ├── Navbar.astro          # Barra sticky con navegación multi-página y contador global
│   │   ├── TemplateCard.astro    # Tarjeta 4:3 enlazada a /plantillas/[slug] + botón rápido de carrito
│   │   └── TrustBar.astro        # 4 garantías para compradores no diseñadores
│   ├── data/
│   │   └── templates.ts          # Catálogo enriquecido (galerías, entregables, reseñas, FAQs)
│   ├── layouts/
│   │   └── Layout.astro          # Metadatos SEO dinámicos, fuentes y CartDrawer global
│   ├── pages/
│   │   ├── index.astro           # Home + Catálogo interactivo
│   │   └── plantillas/
│   │       └── [slug].astro      # Página individual de producto (galería, reseñas, FAQ y sticky buy box)
│   ├── scripts/
│   │   └── cart.ts               # Store de carrito en localStorage + eventos personalizados
│   ├── styles/
│   │   └── global.css            # Tokens @theme "Lemon Cream & Red Wine"
│   └── utils/
│       └── paths.ts              # Helper withBase para compatibilidad con subrutas en GitHub Pages
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Comandos

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo local en `http://localhost:4321` |
| `npm run check` | Ejecuta validación estricta de tipos TypeScript y plantillas Astro |
| `npm run build` | Genera la compilación estática de producción (Home + 8 páginas de producto) |
| `npm run preview` | Previsualiza localmente el sitio compilado |
