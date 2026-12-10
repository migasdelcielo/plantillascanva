import { withBase } from '../utils/paths';

export type CanvaVersion = 'Gratis' | 'Pro';

export type TemplateCategory =
  | 'Redes Sociales'
  | 'Invitaciones'
  | 'Planners'
  | 'Emprendedores'
  | 'Presentaciones';

export type CatalogFilter =
  | 'Todas'
  | 'Redes Sociales'
  | 'Invitaciones'
  | 'Planners'
  | 'Emprendedores'
  | 'Presentaciones'
  | 'Packs'
  | 'Gratis';

export interface Template {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: TemplateCategory;
  price: number;
  originalPrice?: number;
  isFree: boolean;
  isBestseller: boolean;
  canvaVersion: CanvaVersion;
  slidesCount: number;
  format: string;
  coverImage: string;
  hoverImage: string;
  tags: string[];
  shortDescription: string;
}

export const CATALOG_FILTERS: readonly CatalogFilter[] = [
  'Todas',
  'Redes Sociales',
  'Invitaciones',
  'Planners',
  'Emprendedores',
  'Presentaciones',
  'Packs',
  'Gratis',
] as const;

export const templates: Template[] = [
  {
    id: 'tpl-01',
    slug: 'botanica-editorial-pack-redes',
    title: 'Botánica Editorial — Pack Redes',
    subtitle: 'Posts, carruseles e historias con gouache orgánico pintado a mano',
    category: 'Redes Sociales',
    price: 24,
    originalPrice: 38,
    isFree: false,
    isBestseller: true,
    canvaVersion: 'Gratis',
    slidesCount: 30,
    format: '1080x1350px + 1080x1920px',
    coverImage: withBase('/images/templates/botanica-redes-cover.jpg'),
    hoverImage: withBase('/images/templates/botanica-redes-hover.jpg'),
    tags: ['instagram', 'redes sociales', 'pack', 'bundle', 'botanica', 'stories', 'posts'],
    shortDescription:
      'Colección completa de 30 plantillas coordinadas para feed e historias de Instagram. Incluye jarrones de cerámica y ramas de olivo ilustradas en exclusiva, listas para adaptar a la paleta de tu marca en Canva Gratis.',
  },
  {
    id: 'tpl-02',
    slug: 'jardin-secreto-invitacion-boda',
    title: 'Jardín Secreto — Suite de Invitación',
    subtitle: 'Papelería digital e imprimible con acuarela silvestre y mapa ilustrado',
    category: 'Invitaciones',
    price: 16,
    isFree: false,
    isBestseller: true,
    canvaVersion: 'Gratis',
    slidesCount: 8,
    format: 'A5 + 1080x1920px',
    coverImage: withBase('/images/templates/jardin-invitacion-cover.jpg'),
    hoverImage: withBase('/images/templates/jardin-invitacion-hover.jpg'),
    tags: ['boda', 'casamiento', 'eventos', 'invitacion', 'acuarela', 'rsvp', 'imprimible'],
    shortDescription:
      'Suite completa de 8 piezas para bodas y celebraciones íntimas: invitación principal, Save the Date, tarjeta RSVP, menú, números de mesa y mapa ilustrado editable al 100% sin suscripción Pro.',
  },
  {
    id: 'tpl-03',
    slug: 'calma-diaria-planner-gratuito',
    title: 'Calma Diaria — Planner Semanal',
    subtitle: 'Organizador semanal, seguimiento de hábitos y notas con viñetas de autor',
    category: 'Planners',
    price: 0,
    isFree: true,
    isBestseller: false,
    canvaVersion: 'Gratis',
    slidesCount: 6,
    format: 'A4 Imprimible',
    coverImage: withBase('/images/templates/calma-planner-cover.jpg'),
    hoverImage: withBase('/images/templates/calma-planner-hover.jpg'),
    tags: ['gratis', 'freebie', 'planner', 'agenda', 'habitos', 'organizacion', 'a4'],
    shortDescription:
      'Regalo de bienvenida del estudio: 6 páginas ilustradas en tamaño A4 para planificar tu semana sin estrés. Editá los títulos en Canva Gratis o descargalo directo en PDF listo para imprimir.',
  },
  {
    id: 'tpl-04',
    slug: 'atelier-kit-branding-emprendedores',
    title: 'Atelier — Kit Branding & Precios',
    subtitle: 'Lista de precios, tarjetas de agradecimiento, packaging y guía visual',
    category: 'Emprendedores',
    price: 29,
    originalPrice: 46,
    isFree: false,
    isBestseller: true,
    canvaVersion: 'Gratis',
    slidesCount: 42,
    format: 'A4 + 1080x1350px + Tarjetas',
    coverImage: withBase('/images/templates/atelier-branding-cover.jpg'),
    hoverImage: withBase('/images/templates/atelier-branding-hover.jpg'),
    tags: ['branding', 'emprendedores', 'pack', 'bundle', 'lista de precios', 'packaging', 'catalogo'],
    shortDescription:
      'Todo lo que una marca artesanal o creativa necesita para elevar la experiencia de sus clientes: catálogos, lista de precios, etiquetas colgantes, tarjeta de gracias, certificados de regalo y sellos ilustrados.',
  },
  {
    id: 'tpl-05',
    slug: 'terracota-studio-presentacion-editorial',
    title: 'Terracota Studio — Pitch & Portfolio',
    subtitle: 'Presentación creativa con ilustraciones lineales y grillas limpias',
    category: 'Presentaciones',
    price: 22,
    isFree: false,
    isBestseller: false,
    canvaVersion: 'Gratis',
    slidesCount: 24,
    format: '1920x1080px (16:9)',
    coverImage: withBase('/images/templates/terracota-pitch-cover.jpg'),
    hoverImage: withBase('/images/templates/terracota-pitch-hover.svg'),
    tags: ['presentaciones', 'portfolio', 'propuesta comercial', 'pitch deck', 'estudio', 'slides'],
    shortDescription:
      '24 diapositivas panorámicas pensadas para presentar propuestas comerciales, portfolios creativos o talleres online con estética de revista editorial e ilustraciones en tinta terracota.',
  },
  {
    id: 'tpl-06',
    slug: 'bitacora-creativa-agenda-metas',
    title: 'Bitácora Creativa — Agenda & Finanzas',
    subtitle: 'Planificador mensual sin fechas, control de proyectos y stickers digitales',
    category: 'Planners',
    price: 18,
    isFree: false,
    isBestseller: false,
    canvaVersion: 'Gratis',
    slidesCount: 18,
    format: 'A4 + Tablet PDF',
    coverImage: withBase('/images/templates/bitacora-agenda-cover.jpg'),
    hoverImage: withBase('/images/templates/bitacora-agenda-hover.svg'),
    tags: ['agenda', 'planner', 'finanzas', 'proyectos', 'metas', 'stickers', 'goodnotes'],
    shortDescription:
      'Agenda perpetua ilustrada para ordenar ideas, entregas y finanzas de tus proyectos. Incluye calendarios perpetuos, balance mensual de ingresos/gastos y más de 40 viñetas botánicas.',
  },
  {
    id: 'tpl-07',
    slug: 'sobremesa-mediterranea-invitacion-digital',
    title: 'Sobremesa Mediterránea — Invitación',
    subtitle: 'Tarjetas verticales animables con limones en gouache y cerámica',
    category: 'Invitaciones',
    price: 14,
    isFree: false,
    isBestseller: false,
    canvaVersion: 'Pro',
    slidesCount: 5,
    format: '1080x1920px',
    coverImage: withBase('/images/templates/sobremesa-invitacion-cover.jpg'),
    hoverImage: withBase('/images/templates/sobremesa-invitacion-hover.svg'),
    tags: ['cumpleaños', 'brunch', 'verano', 'invitacion digital', 'whatsapp', 'mediterraneo'],
    shortDescription:
      'Invitación vertical de 5 pantallas ideal para enviar por WhatsApp o Instagram: portada ilustrada con limones mediterráneos, carta de menú, mapa y confirmación con transiciones animadas de Canva Pro.',
  },
  {
    id: 'tpl-08',
    slug: 'narrativa-visual-carruseles-educativos',
    title: 'Narrativa Visual — Carruseles Continuos',
    subtitle: 'Secuencias educativas donde la ilustración fluye de una tarjeta a otra',
    category: 'Redes Sociales',
    price: 19,
    isFree: false,
    isBestseller: true,
    canvaVersion: 'Gratis',
    slidesCount: 15,
    format: '1080x1350px (4:5)',
    coverImage: withBase('/images/templates/narrativa-carruseles-cover.jpg'),
    hoverImage: withBase('/images/templates/narrativa-carruseles-hover.svg'),
    tags: ['carrusel', 'instagram', 'educativo', 'storytelling', 'contenido', 'creadoras'],
    shortDescription:
      'Diseñado para aumentar guardados y tiempo de lectura en Instagram: 15 diapositivas verticales con ilustraciones botánicas continuas que conectan visualmente cada tarjeta del carrusel.',
  },
];
