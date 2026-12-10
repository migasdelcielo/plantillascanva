# Estudio Ilustrado — Tienda de Plantillas Editables en Canva

Base de proyecto (Fase 1) para e-commerce editorial de plantillas ilustradas editables en **Canva**, construida con **Astro**, **TypeScript (strict)** y **Tailwind CSS v4** (`@tailwindcss/vite`).

## Stack y Arquitectura

- **Framework:** Astro (`astro/tsconfigs/strict`)
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`) con tokens de diseño en `src/styles/global.css`
- **Interactividad:** Vanilla TypeScript ligero en cliente (filtrado instantáneo, búsqueda normalizada sin tildes, ordenamiento, modal de vista rápida y mini-carrito)
- **Tipografía:** *Fraunces* (Serif editorial) + *Plus Jakarta Sans* (UI Sans)

## Estructura del Proyecto

```text
/
├── public/
│   ├── favicon.svg
│   └── images/templates/         # Ilustraciones de portada (cover) y vistas interiores (hover)
├── src/
│   ├── components/
│   │   ├── CatalogSection.astro  # Catálogo interactivo (filtros, buscador, orden, vista rápida y carrito)
│   │   ├── Footer.astro          # Links rápidos, redes y aviso legal sobre Canva
│   │   ├── Hero.astro            # Propuesta de valor + CTAs + collage editorial
│   │   ├── HowItWorks.astro      # Flujo de compra y edición en 3 pasos
│   │   ├── LeadMagnetBanner.astro# Suscripción por email con regalo gratuito ("Calma Diaria")
│   │   ├── Navbar.astro          # Barra superior sticky con accesos de filtro y contador de carrito
│   │   ├── TemplateCard.astro    # Tarjeta 4:3 con transición cover -> hover y badges
│   │   └── TrustBar.astro        # Barra de garantías (entrega inmediata, Canva Gratis, celu/PC)
│   ├── data/
│   │   └── templates.ts          # Interfaces TypeScript estrictas y catálogo de 8 plantillas
│   ├── layouts/
│   │   └── Layout.astro          # Metadatos SEO, Open Graph y fuentes de Google Fonts
│   ├── pages/
│   │   └── index.astro           # Landing Page principal + Catálogo
│   └── styles/
│       └── global.css            # Sistema de diseño ("Galería Editorial") y animaciones
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Comandos

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo local en `http://localhost:4321` |
| `npx astro check` | Ejecuta validación estricta de tipos TypeScript y plantillas Astro |
| `npm run build` | Genera la compilación estática de producción en `./dist/` |
| `npm run preview` | Previsualiza localmente el sitio compilado |
