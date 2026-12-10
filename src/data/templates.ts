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

export interface TemplateGalleryItem {
  src: string;
  caption: string;
}

export interface TemplateReview {
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
}

export interface TemplateFaq {
  question: string;
  answer: string;
}

export interface Template {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: TemplateCategory;
  /** Precio explícito en pesos argentinos (cobro local vía Mercado Pago o transferencia). */
  priceArs: number;
  originalPriceArs?: number;
  /** Precio explícito en dólares (cobro internacional vía Lemon Squeezy). */
  priceUsd: number;
  originalPriceUsd?: number;
  /**
   * URL pública del checkout de Lemon Squeezy para este producto.
   * Las URLs que contienen "REEMPLAZAR" se tratan como placeholder (modo demo).
   */
  lemonSqueezyUrl?: string;
  isFree: boolean;
  isBestseller: boolean;
  canvaVersion: CanvaVersion;
  slidesCount: number;
  format: string;
  coverImage: string;
  hoverImage: string;
  tags: string[];
  shortDescription: string;
  gallery: TemplateGalleryItem[];
  whatsIncluded: string[];
  editableFeatures: string[];
  idealFor: string[];
  rating: number;
  reviewsCount: number;
  reviews: TemplateReview[];
  faqs: TemplateFaq[];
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

const COMMON_CANVA_FAQS: TemplateFaq[] = [
  {
    question: '¿Necesito pagar Canva Pro o instalar algún programa?',
    answer:
      'No. La plantilla está diseñada específicamente con tipografías y elementos compatibles con cuentas gratuitas de Canva. Solo abrís el link desde tu navegador o desde la app gratuita del celular y empezás a editar.',
  },
  {
    question: '¿Cómo recibo la plantilla después de completar mi pedido?',
    answer:
      'De forma inmediata: en pantalla y en tu correo recibís un PDF de bienvenida con el botón de acceso directo. Al hacer clic, Canva crea automáticamente una copia privada en tu propia cuenta.',
  },
  {
    question: '¿El link caduca o puedo usarla todas las veces que quiera?',
    answer:
      'No caduca nunca. Una vez guardada en tu cuenta de Canva, podés reutilizarla, duplicar páginas y crear nuevas versiones ilimitadas para tu marca o tus proyectos personales.',
  },
  {
    question: '¿Qué licencia de uso incluye mi compra?',
    answer:
      'Incluye licencia comercial y personal para publicar tus diseños finales en redes sociales, enviarlos en PDF o imprimirlos para tu negocio. No está permitido revender ni redistribuir el link editable como plantilla.',
  },
];

export const templates: Template[] = [
  {
    id: 'tpl-01',
    slug: 'botanica-editorial-pack-redes',
    title: 'Botánica Editorial — Pack Redes',
    subtitle: 'Posts, carruseles e historias con gouache orgánico pintado a mano',
    category: 'Redes Sociales',
    priceArs: 28900,
    originalPriceArs: 45900,
    priceUsd: 24,
    originalPriceUsd: 38,
    lemonSqueezyUrl: 'https://aricanvas.lemonsqueezy.com/buy/REEMPLAZAR-tpl-01',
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
    gallery: [
      {
        src: withBase('/images/templates/botanica-redes-cover.jpg'),
        caption: 'Presentación editorial de portadas para feed de Instagram en formato vertical 4:5.',
      },
      {
        src: withBase('/images/templates/botanica-redes-hover.jpg'),
        caption: 'Vista completa del sistema de posts, historias coordinadas y paleta editable en Canva.',
      },
      {
        src: withBase('/images/templates/botanica-redes-detail.jpg'),
        caption: 'Detalle de cerca: trazos en gouache de cerámica y ramas de olivo con grillas tipográficas.',
      },
    ],
    whatsIncluded: [
      '18 plantillas verticales para feed y carruseles (1080×1350 px)',
      '12 plantillas coordinadas para Instagram Stories (1080×1920 px)',
      '14 ilustraciones botánicas y de cerámica en alta resolución ya integradas',
      'Paleta de 5 colores armónicos y combinación de fuentes gratuitas preconfiguradas',
      'Guía rápida en PDF con link directo y consejos para armar un feed coherente',
    ],
    editableFeatures: [
      'Cambiás titulares, textos y precios con doble clic como en un documento de texto',
      'Adaptás los fondos y acentos a los colores de tu marca en un solo clic',
      'Podés mover, agrandar, duplicar o quitar cualquiera de las ilustraciones',
      'Funciona al 100% en Canva Gratis desde el celular o la computadora',
    ],
    idealFor: [
      'Marcas artesanales, estudios de cerámica, decoración, cosmética natural y bienestar',
      'Emprendedoras que quieren un feed prolijo sin contratar diseño mes a mes',
      'Creadoras de contenido que buscan carruseles cálidos y reconocibles',
    ],
    rating: 4.9,
    reviewsCount: 64,
    reviews: [
      {
        author: 'Valentina R.',
        role: 'Creadora de velas de soja',
        rating: 5,
        date: 'Hace 2 semanas',
        comment:
          'Nunca había logrado que mi Instagram se viera tan parejo. En media tarde dejé listos los posts de todo el mes desde el celu y sin tener Canva Pro.',
      },
      {
        author: 'Camila M.',
        role: 'Nutricionista integral',
        rating: 5,
        date: 'Hace 1 mes',
        comment:
          'Las ilustraciones tienen una calidez que no encontrás en las plantillas genéricas de Canva. Cambiar a mis colores me llevó literalmente cinco minutos.',
      },
      {
        author: 'Lucía G.',
        role: 'Tienda de decoración textil',
        rating: 5,
        date: 'Hace 2 meses',
        comment:
          'La guía en PDF es súper clara. Yo soy cero tecnológica y pude editar todas las portadas de mis lanzamientos sin trabarme ni una vez.',
      },
    ],
    faqs: COMMON_CANVA_FAQS,
  },
  {
    id: 'tpl-02',
    slug: 'jardin-secreto-invitacion-boda',
    title: 'Jardín Secreto — Suite de Invitación',
    subtitle: 'Papelería digital e imprimible con acuarela silvestre y mapa ilustrado',
    category: 'Invitaciones',
    priceArs: 19900,
    priceUsd: 16,
    lemonSqueezyUrl: 'https://aricanvas.lemonsqueezy.com/buy/REEMPLAZAR-tpl-02',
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
    gallery: [
      {
        src: withBase('/images/templates/jardin-invitacion-cover.jpg'),
        caption: 'Suite principal de invitación botánica en acuarela lista para imprimir o enviar por WhatsApp.',
      },
      {
        src: withBase('/images/templates/jardin-invitacion-hover.jpg'),
        caption: 'Las 8 piezas coordinadas: Save the Date, invitación, mapa ilustrado, RSVP, menú, mesa y agradecimientos.',
      },
      {
        src: withBase('/images/templates/jardin-invitacion-detail.jpg'),
        caption: 'Detalle de coronas de eucalipto pintadas en acuarela y jerarquía tipográfica clásica.',
      },
    ],
    whatsIncluded: [
      'Invitación principal en formato A5 imprimible y versión vertical móvil (1080×1920 px)',
      'Tarjeta Save the Date + Tarjeta de confirmación RSVP + Lista de regalos',
      'Menú de mesa alargado + Numeradores de mesa + Tarjeta de agradecimiento',
      'Base de mapa ilustrado con íconos editables (iglesia, finca, caminos y puntos cardinales)',
      'Instrucciones paso a paso para exportar en PDF de imprenta con líneas de corte',
    ],
    editableFeatures: [
      'Editás nombres, fechas, horarios y lugares manteniendo la caligrafía intacta',
      'Armás tu propio croquis moviendo los arbolitos, caminos y edificios ilustrados',
      'Exportás tanto en imagen para WhatsApp como en PDF de alta calidad para imprenta',
      '100% compatible con Canva Gratis sin marcas de agua',
    ],
    idealFor: [
      'Parejas que organizan su boda al aire libre y quieren papelería de autor sin gastar una fortuna',
      'Aniversarios, bautismos o cenas íntimas con estética natural y romántica',
      'Wedding planners que necesitan resolver papelería coordinada en tiempo récord',
    ],
    rating: 5.0,
    reviewsCount: 47,
    reviews: [
      {
        author: 'Sofía & Tomás',
        role: 'Boda en Córdoba',
        rating: 5,
        date: 'Hace 3 semanas',
        comment:
          'Nos ahorró muchísimo presupuesto y todos los invitados nos preguntaron quién nos había ilustrado las tarjetas. El mapita editable es una joya.',
      },
      {
        author: 'Mariana P.',
        role: 'Organizadora de eventos',
        rating: 5,
        date: 'Hace 1 mes',
        comment:
          'Imprimimos los menús y números de mesa en papel texturado de 250g siguiendo la guía que trae y quedaron dignos de papelería fina.',
      },
    ],
    faqs: [
      ...COMMON_CANVA_FAQS.slice(0, 2),
      {
        question: '¿En qué papel recomiendan imprimir esta suite?',
        answer:
          'Dentro del PDF de descarga incluimos nuestras recomendaciones exactas: papeles opalina telada, algodón o verjurado de 240 a 300 g, y cómo activar las marcas de corte de Canva en 1 clic.',
      },
      COMMON_CANVA_FAQS[2],
    ],
  },
  {
    id: 'tpl-03',
    slug: 'calma-diaria-planner-gratuito',
    title: 'Calma Diaria — Planner Semanal',
    subtitle: 'Organizador semanal, seguimiento de hábitos y notas con viñetas de autor',
    category: 'Planners',
    priceArs: 0,
    priceUsd: 0,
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
    gallery: [
      {
        src: withBase('/images/templates/calma-planner-cover.jpg'),
        caption: 'Planificador semanal y hoja de hábitos con ilustraciones cálidas de café y botánica.',
      },
      {
        src: withBase('/images/templates/calma-planner-hover.jpg'),
        caption: 'Las 6 hojas A4 incluidas: semana, tracker de hábitos, prioridades, comidas, gratitud y notas.',
      },
      {
        src: withBase('/images/templates/calma-planner-detail.jpg'),
        caption: 'Primer plano de las viñetas ilustradas a mano y grillas limpias pensadas para escribir cómodo.',
      },
    ],
    whatsIncluded: [
      '6 hojas tamaño A4 listas para editar en Canva Gratis o imprimir directo',
      'Planificador semanal a vista completa + Lista de prioridades y tareas urgentes',
      'Tracker de hábitos y rituales + Planificador semanal de comidas con lista de compras',
      'Diario de gratitud + Hoja punteada de notas libres con viñetas ilustradas',
    ],
    editableFeatures: [
      'Personalizá los nombres de tus hábitos o secciones antes de imprimir',
      'Duplicá las páginas que más uses o completalo digitalmente en tablet',
      'Comprobá sin costo cómo funcionan nuestras plantillas en tu cuenta de Canva Gratis',
    ],
    idealFor: [
      'Quienes quieren probar la calidad y facilidad de nuestras plantillas antes de comprar un pack',
      'Amantes de la papelería que disfrutan organizar su semana en papel sin fechas fijas',
      'Estudiantes, freelancers y emprendedoras buscando rutinas más amables',
    ],
    rating: 4.9,
    reviewsCount: 112,
    reviews: [
      {
        author: 'Julieta S.',
        role: 'Estudiante de arquitectura',
        rating: 5,
        date: 'Hace 5 días',
        comment:
          'Lo descargué gratis para probar cómo se editaba en Canva y terminé comprando la Bitácora Anual. Es precioso y súper práctico.',
      },
      {
        author: 'Natalia F.',
        role: 'Ceramista artesanal',
        rating: 5,
        date: 'Hace 3 semanas',
        comment:
          'Le cambié los nombres de los hábitos en dos minutos desde el teléfono y lo imprimí en casa. Da gusto arrancar el lunes así.',
      },
    ],
    faqs: [
      {
        question: '¿De verdad es 100% gratis o me pide tarjeta?',
        answer:
          'Es 100% gratuito y no requiere tarjeta ni datos de pago. Solo ingresás tu email y te enviamos el acceso directo al instante.',
      },
      ...COMMON_CANVA_FAQS.slice(0, 2),
      {
        question: '¿Sirve para cualquier mes del año?',
        answer:
          'Sí, al ser un organizador perpetuo sin fechas impresas podés empezar cualquier lunes del año y reimprimirlo todas las semanas que quieras.',
      },
    ],
  },
  {
    id: 'tpl-04',
    slug: 'atelier-kit-branding-emprendedores',
    title: 'Atelier — Kit Branding & Precios',
    subtitle: 'Lista de precios, tarjetas de agradecimiento, packaging y guía visual',
    category: 'Emprendedores',
    priceArs: 34900,
    originalPriceArs: 54900,
    priceUsd: 29,
    originalPriceUsd: 46,
    lemonSqueezyUrl: 'https://aricanvas.lemonsqueezy.com/buy/REEMPLAZAR-tpl-04',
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
    gallery: [
      {
        src: withBase('/images/templates/atelier-branding-cover.jpg'),
        caption: 'Papelería comercial coordinada: lista de precios ilustrada, tarjeta de gracias, etiquetas y paleta.',
      },
      {
        src: withBase('/images/templates/atelier-branding-hover.jpg'),
        caption: 'Muestrario de piezas del pack: catálogo, guía tipográfica, gift card, ficha de cuidados y sellos.',
      },
      {
        src: withBase('/images/templates/atelier-branding-detail.jpg'),
        caption: 'Detalle de ilustraciones lineales de taller artesanal y composición editorial limpia.',
      },
    ],
    whatsIncluded: [
      '8 diseños de Lista de Precios y Catálogo de Productos (A4 y formato vertical WhatsApp)',
      '6 Tarjetas «Gracias por tu pedido» + 6 Fichas de instrucciones de cuidado',
      '6 Etiquetas colgantes para packaging + 4 Certificados de regalo (Gift Cards)',
      '8 Portadas de Historias Destacadas + 4 Sellos circulares ilustrados con texto curvo editable',
      'Tablero de identidad visual (Moodboard, paleta y tipografías) + Guía PDF de impresión',
    ],
    editableFeatures: [
      'Sumá tu logo o usá uno de los sellos tipográficos ilustrados incluidos en el pack',
      'Actualizá precios en segundos desde el celular y reenviá tu catálogo por WhatsApp',
      'Imprimí tarjetas y etiquetas en casa o en gráfica local con medidas estándar',
      'Todo armado con fuentes y recursos 100% libres en Canva Gratis',
    ],
    idealFor: [
      'Emprendimientos de cerámica, papelería, joyería, pastelería, tejido o cosmética',
      'Marcas que quieren que abrir cada paquete sea una experiencia memorable',
      'Tiendas online que venden por Instagram o WhatsApp y necesitan un catálogo claro',
    ],
    rating: 5.0,
    reviewsCount: 53,
    reviews: [
      {
        author: 'Florencia D.',
        role: 'Taller de cerámica hecha a mano',
        rating: 5,
        date: 'Hace 1 semana',
        comment:
          'Antes mandaba los precios escritos en un mensaje de WhatsApp y ahora mando el PDF ilustrado: las consultas cierran mucho más rápido. Vale cada centavo.',
      },
      {
        author: 'Clara B.',
        role: 'Encuadernación artesanal',
        rating: 5,
        date: 'Hace 1 mes',
        comment:
          'Las tarjetitas de cuidado y de agradecimiento elevaron muchísimo mis envíos. Incluso usé uno de los sellitos ilustrados para mis bolsas de lienzo.',
      },
      {
        author: 'Agustina V.',
        role: 'Pastelería boutique',
        rating: 5,
        date: 'Hace 2 meses',
        comment:
          'Súper completo y fácil de usar. En una tarde armé gift cards, menú de precios y etiquetas colgantes con mis colores.',
      },
    ],
    faqs: COMMON_CANVA_FAQS,
  },
  {
    id: 'tpl-05',
    slug: 'terracota-studio-presentacion-editorial',
    title: 'Terracota Studio — Pitch & Portfolio',
    subtitle: 'Presentación creativa con ilustraciones lineales y grillas limpias',
    category: 'Presentaciones',
    priceArs: 26900,
    priceUsd: 22,
    lemonSqueezyUrl: 'https://aricanvas.lemonsqueezy.com/buy/REEMPLAZAR-tpl-05',
    isFree: false,
    isBestseller: false,
    canvaVersion: 'Gratis',
    slidesCount: 24,
    format: '1920x1080px (16:9)',
    coverImage: withBase('/images/templates/terracota-pitch-cover.jpg'),
    hoverImage: withBase('/images/templates/terracota-pitch-hover.jpg'),
    tags: ['presentaciones', 'portfolio', 'propuesta comercial', 'pitch deck', 'estudio', 'slides'],
    shortDescription:
      '24 diapositivas panorámicas pensadas para presentar propuestas comerciales, portfolios creativos o talleres online con estética de revista editorial e ilustraciones en tinta terracota.',
    gallery: [
      {
        src: withBase('/images/templates/terracota-pitch-cover.jpg'),
        caption: 'Cuatro diapositivas principales con ilustraciones finas a mano alzada y maquetación aireada.',
      },
      {
        src: withBase('/images/templates/terracota-pitch-hover.jpg'),
        caption: 'Detalle de diapositivas de propuesta, filosofía, proceso en 4 etapas y paleta editable.',
      },
      {
        src: withBase('/images/templates/terracota-pitch-detail.jpg'),
        caption: 'Acercamiento a la ilustración lineal de estudio creativo y contraste tipográfico.',
      },
    ],
    whatsIncluded: [
      '24 diapositivas panorámicas 16:9 (1920×1080 px) en Canva Gratis',
      'Portadas, índice, manifiesto, presentación de equipo, proceso en etapas y casos de éxito',
      'Diapositivas de cronograma, tabla de presupuesto/inversión y cierre de contacto',
      '8 ilustraciones lineales exclusivas en tinta cálida de manos creando, vasijas y botánica',
      'Guía rápida para exportar como PDF interactivo o presentar directo desde Canva',
    ],
    editableFeatures: [
      'Duplicá, reordená o eliminá slides según la extensión de tu propuesta o clase',
      'Arrastrá fotos de tus trabajos dentro de los marcos listos sin que se deformen',
      'Cambiá toda la paleta cromática de las 24 slides con la función «Cambiar todo» de Canva',
    ],
    idealFor: [
      'Freelancers, interioristas, fotógrafas y consultoras que envían presupuestos en PDF',
      'Docentes y talleristas que dictan cursos online y quieren diapositivas cálidas',
      'Creativas armando su portfolio profesional sin empezar desde una plantilla fría corporativa',
    ],
    rating: 4.8,
    reviewsCount: 29,
    reviews: [
      {
        author: 'Paula E.',
        role: 'Diseñadora de interiores',
        rating: 5,
        date: 'Hace 3 semanas',
        comment:
          'Mis propuestas comerciales pasaron de verse aburridas a parecer una revista. El primer cliente al que le mandé este PDF me felicitó por la presentación.',
      },
      {
        author: 'Elena T.',
        role: 'Mentora de marcas personales',
        rating: 5,
        date: 'Hace 2 meses',
        comment:
          'La uso para todas mis masterclasses grabadas. Se lee clarísimo tanto en pantalla grande como desde el celular.',
      },
    ],
    faqs: COMMON_CANVA_FAQS,
  },
  {
    id: 'tpl-06',
    slug: 'bitacora-creativa-agenda-metas',
    title: 'Bitácora Creativa — Agenda & Finanzas',
    subtitle: 'Planificador mensual sin fechas, control de proyectos y stickers digitales',
    category: 'Planners',
    priceArs: 21900,
    priceUsd: 18,
    lemonSqueezyUrl: 'https://aricanvas.lemonsqueezy.com/buy/REEMPLAZAR-tpl-06',
    isFree: false,
    isBestseller: false,
    canvaVersion: 'Gratis',
    slidesCount: 18,
    format: 'A4 + Tablet PDF',
    coverImage: withBase('/images/templates/bitacora-agenda-cover.jpg'),
    hoverImage: withBase('/images/templates/bitacora-agenda-hover.jpg'),
    tags: ['agenda', 'planner', 'finanzas', 'proyectos', 'metas', 'stickers', 'goodnotes'],
    shortDescription:
      'Agenda perpetua ilustrada para ordenar ideas, entregas y finanzas de tus proyectos. Incluye calendarios perpetuos, balance mensual de ingresos/gastos y más de 40 viñetas botánicas.',
    gallery: [
      {
        src: withBase('/images/templates/bitacora-agenda-cover.jpg'),
        caption: 'Vista abierta de la Bitácora Creativa impresa y anillada junto a su plancha de stickers.',
      },
      {
        src: withBase('/images/templates/bitacora-agenda-hover.jpg'),
        caption: 'Páginas interiores de calendario perpetuo, control de proyectos/finanzas y stickers botánicos.',
      },
      {
        src: withBase('/images/templates/bitacora-agenda-detail.jpg'),
        caption: 'Detalle de coronas florales en gouache y tablas limpias de presupuesto y balance.',
      },
    ],
    whatsIncluded: [
      '18 páginas tamaño A4 editables en Canva Gratis (aptas para anillar o usar en GoodNotes/iPad)',
      'Portadas ilustradas, vista anual, calendario mensual perpetuo y planificador semanal',
      'Planilla de Proyecto & Finanzas (presupuesto, gastos y balance mensual)',
      'Plancha con +40 stickers y pestañas botánicas ilustradas listas para recortar o pegar digitalmente',
    ],
    editableFeatures: [
      'Agregá tu nombre o el de tu emprendimiento en la portada antes de imprimir',
      'Completá los números de cada mes en Canva o dejala en blanco para escribir a mano',
      'Adaptá las columnas de finanzas a tus propias categorías de ingresos y costos',
    ],
    idealFor: [
      'Emprendedoras que quieren llevar pedidos, entregas y números en un solo cuaderno',
      'Usuarias de iPad o tablets Android que buscan un PDF limpio para GoodNotes o Notability',
      'Regalos personalizados o talleres de planificación anual',
    ],
    rating: 4.9,
    reviewsCount: 34,
    reviews: [
      {
        author: 'Rocío A.',
        role: 'Ilustradora freelance',
        rating: 5,
        date: 'Hace 2 semanas',
        comment:
          'Por fin una agenda que trae una hoja de finanzas simple y linda sin fórmulas complicadas. La imprimí y la hice anillar en librería.',
      },
      {
        author: 'Micaela N.',
        role: 'Community Manager',
        rating: 5,
        date: 'Hace 1 mes',
        comment:
          'La uso en el iPad con GoodNotes y los stickers florales quedan divinos para marcar entregas importantes.',
      },
    ],
    faqs: COMMON_CANVA_FAQS,
  },
  {
    id: 'tpl-07',
    slug: 'sobremesa-mediterranea-invitacion-digital',
    title: 'Sobremesa Mediterránea — Invitación',
    subtitle: 'Tarjetas verticales animables con limones en gouache y cerámica',
    category: 'Invitaciones',
    priceArs: 16900,
    priceUsd: 14,
    lemonSqueezyUrl: 'https://aricanvas.lemonsqueezy.com/buy/REEMPLAZAR-tpl-07',
    isFree: false,
    isBestseller: false,
    canvaVersion: 'Pro',
    slidesCount: 5,
    format: '1080x1920px',
    coverImage: withBase('/images/templates/sobremesa-invitacion-cover.jpg'),
    hoverImage: withBase('/images/templates/sobremesa-invitacion-hover.jpg'),
    tags: ['cumpleaños', 'brunch', 'verano', 'invitacion digital', 'whatsapp', 'mediterraneo'],
    shortDescription:
      'Invitación vertical de 5 pantallas ideal para enviar por WhatsApp o Instagram: portada ilustrada con limones mediterráneos, carta de menú, mapa y confirmación con transiciones animadas de Canva Pro.',
    gallery: [
      {
        src: withBase('/images/templates/sobremesa-invitacion-cover.jpg'),
        caption: 'Papelería mediterránea con limones en gouache, jarra de barro y menú coordinado.',
      },
      {
        src: withBase('/images/templates/sobremesa-invitacion-hover.jpg'),
        caption: 'Composición de invitación principal, tarjeta con sello de lacre, menú y paleta mediterránea.',
      },
      {
        src: withBase('/images/templates/sobremesa-invitacion-detail.jpg'),
        caption: 'Detalle de pinceladas de limones amarillos, hojas de olivo y tipografía cálida.',
      },
    ],
    whatsIncluded: [
      '5 pantallas verticales (1080×1920 px) optimizadas para pantalla completa de celular',
      'Portada principal, carta de menú, ubicación/horario, dresscode y cierre de confirmación',
      'Animaciones sutiles preconfiguradas para exportar como video MP4 corto o PDF con links',
      'Versión adicional en formato postal imprimible A6',
    ],
    editableFeatures: [
      'Cambiás el motivo del festejo (cumpleaños, brunch, civil, inauguración o cena de verano)',
      'Podés enviarla como video corto por WhatsApp o como imágenes individuales',
      'Incluye enlace clickeable para Google Maps y confirmación por mensaje',
    ],
    idealFor: [
      'Cumpleaños de día, almuerzos al aire libre, despedidas y celebraciones de verano',
      'Anfitrionas que buscan una invitación fresca, alegre y distinta por WhatsApp',
      'Restaurantes o pop-ups gastronómicos anunciando menús especiales',
    ],
    rating: 4.9,
    reviewsCount: 22,
    reviews: [
      {
        author: 'Belén C.',
        role: 'Cumpleaños de 30',
        rating: 5,
        date: 'Hace 1 mes',
        comment:
          'La mandé en video por WhatsApp para mi cumple de mediodía y todo el mundo me escribió encantado con los limoncitos. Súper rápida de editar.',
      },
      {
        author: 'Inés L.',
        role: 'Taller de cocina mediterránea',
        rating: 5,
        date: 'Hace 2 meses',
        comment:
          'La adaptamos para invitar a una cena pop-up y el menú impreso quedó espectacular sobre las mesas.',
      },
    ],
    faqs: [
      {
        question: '¿Por qué esta plantilla indica Canva Pro?',
        answer:
          'Utiliza una tipografía caligráfica y transiciones de video de Canva Pro. Si tenés cuenta gratuita, igual podés abrirla y reemplazar esa fuente por nuestra alternativa gratuita sugerida en la guía PDF.',
      },
      ...COMMON_CANVA_FAQS.slice(1),
    ],
  },
  {
    id: 'tpl-08',
    slug: 'narrativa-visual-carruseles-educativos',
    title: 'Narrativa Visual — Carruseles Continuos',
    subtitle: 'Secuencias educativas donde la ilustración fluye de una tarjeta a otra',
    category: 'Redes Sociales',
    priceArs: 22900,
    priceUsd: 19,
    lemonSqueezyUrl: 'https://aricanvas.lemonsqueezy.com/buy/REEMPLAZAR-tpl-08',
    isFree: false,
    isBestseller: true,
    canvaVersion: 'Gratis',
    slidesCount: 15,
    format: '1080x1350px (4:5)',
    coverImage: withBase('/images/templates/narrativa-carruseles-cover.jpg'),
    hoverImage: withBase('/images/templates/narrativa-carruseles-hover.jpg'),
    tags: ['carrusel', 'instagram', 'educativo', 'storytelling', 'contenido', 'creadoras'],
    shortDescription:
      'Diseñado para aumentar guardados y tiempo de lectura en Instagram: 15 diapositivas verticales con ilustraciones botánicas continuas que conectan visualmente cada tarjeta del carrusel.',
    gallery: [
      {
        src: withBase('/images/templates/narrativa-carruseles-cover.jpg'),
        caption: 'Secuencia de 4 tarjetas conectadas por una guía botánica ilustrada de forma continua.',
      },
      {
        src: withBase('/images/templates/narrativa-carruseles-hover.jpg'),
        caption: 'Detalle de empalme perfecto entre diapositivas y paleta cromática editable en Canva Gratis.',
      },
      {
        src: withBase('/images/templates/narrativa-carruseles-detail.jpg'),
        caption: 'Acercamiento a la unión fluida de hojas en acuarela entre el paso 01 y el paso 02.',
      },
    ],
    whatsIncluded: [
      '2 secuencias completas de carrusel continuo (8 slides + 7 slides en 1080×1350 px)',
      'Portadas gancho, desarrollo paso a paso, listas prácticas, citas y cierre «Guardá este post»',
      'Ilustraciones botánicas perfectamente alineadas en los bordes para efecto panorámico al deslizar',
      'Mini guía con estructuras de textos educativos que generan guardados y comentarios',
    ],
    editableFeatures: [
      'Las uniones entre tarjetas ya vienen medidas: solo cambiás textos y descargás las páginas individuales',
      'No necesitás recortar imágenes afuera: cada slide ya es una página individual lista en Canva',
      '100% compatible con Canva Gratis desde celular o escritorio',
    ],
    idealFor: [
      'Psicólogas, coaches, docentes, marcas lentas y divulgadoras que comparten contenido de valor',
      'Cuentas de Instagram que buscan diferenciarse con carruseles editoriales que invitan a deslizar',
      'Creadoras cansadas de perder horas intentando alinear fondos continuos a mano',
    ],
    rating: 4.9,
    reviewsCount: 41,
    reviews: [
      {
        author: 'Daniela K.',
        role: 'Psicóloga clínica',
        rating: 5,
        date: 'Hace 2 semanas',
        comment:
          'Siempre veía esos carruseles que se conectan y pensaba que se hacían solo en Photoshop. Acá ya viene todo cortado página por página en Canva, una maravilla.',
      },
      {
        author: 'Abril M.',
        role: 'Copywriter creativa',
        rating: 5,
        date: 'Hace 1 mes',
        comment:
          'El primer carrusel que publiqué con esta plantilla triplicó mis guardados habituales. La guía de títulos además suma muchísimo.',
      },
    ],
    faqs: COMMON_CANVA_FAQS,
  },
];

/**
 * Returns related templates prioritizing same-category complements and high-value Bundles.
 */
export function getRelatedTemplates(current: Template, limit = 3): Template[] {
  return templates
    .filter((candidate) => candidate.id !== current.id)
    .sort((a, b) => {
      const sameCatA = a.category === current.category ? 2 : 0;
      const sameCatB = b.category === current.category ? 2 : 0;
      const bundleA = typeof a.originalPriceUsd === 'number' ? 1 : 0;
      const bundleB = typeof b.originalPriceUsd === 'number' ? 1 : 0;
      return sameCatB + bundleB - (sameCatA + bundleA);
    })
    .slice(0, limit);
}

export function getTemplateById(id: string): Template | undefined {
  return templates.find((template) => template.id === id);
}

export function isBundle(template: Template): boolean {
  return typeof template.originalPriceUsd === 'number' || typeof template.originalPriceArs === 'number';
}

export function isPlaceholderCheckoutUrl(url: string | undefined): boolean {
  return !url || url.includes('REEMPLAZAR');
}
