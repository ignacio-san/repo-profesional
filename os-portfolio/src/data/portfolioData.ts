/**
 * Fuente única del portafolio.
 * Las métricas salen del trabajo real. Si no hay demo o repositorio público, la URL queda vacía.
 */

export type Personal = {
  name: string;
  role: string;
  headline: string;
  subhead: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  websiteUrl: string;
  whatsappUrl: string;
  cvUrl: string;
  availability: string;
};

export type ProjectFeature = {
  id: string;
  label: string;
  detail: string;
  shot: string;
};

export type Hotspot = {
  id: string;
  title: string;
  detail: string;
  top: string;
  left: string;
};

export type Benchmark = {
  label: string;
  caption: string;
  beforeLabel: string;
  afterLabel: string;
  before: number;
  after: number;
  beforeNote: string;
  afterNote: string;
};

export type FeaturedProject = {
  id: string;
  name: string;
  /** Nombre corto para la barra inferior y el resumen. */
  shortName: string;
  /** Oculto del sitio sin borrar su contenido. */
  hidden?: boolean;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  metrics: { value: string; detail: string }[];
  techStack: string[];
  mockupUrl: string;
  shots: string[];
  demoUrl: string;
  demoLabel: string;
  repoUrl: string;
  frame: "phone" | "wide";
  deviceType: "macbook" | "iphone";
  videoUrl?: string;
  features?: ProjectFeature[];
  hotspots?: Hotspot[];
  benchmark?: Benchmark;
};

export type RoleItem = {
  title: string;
  detail: string;
};

export type ImpactItem = RoleItem & {
  /** Miniatura que ilustra la tarjeta en la sección de impacto. */
  visual: "canal" | "datos" | "patrocinio";
  /** Versión corta para la ficha del rol. */
  summary: string;
};

export type Role = {
  title: string;
  focus: string;
  scope: string;
  stats: { value: string; label: string }[];
  responsibilities: RoleItem[];
  impact: ImpactItem[];
};

export type SkillGroup = {
  id: string;
  title: string;
  detail: string;
  items: string[];
  span: 1 | 2;
};

export const personal: Personal = {
  name: "Ignacio Sánchez Sánchez",
  role: "Full-Stack Lead – Mobile & Fan Engagement",
  headline: "Del código al aficionado.",
  subhead:
    "App oficial del club (iOS/Android), notificaciones en tiempo real y experiencia del aficionado.",
  bio: "Disponible para desarrollo de aplicaciones móviles, proyectos de software y plataformas web de alto impacto.",
  location: "León, Guanajuato, México",
  email: "is083328@gmail.com",
  phone: "+52 477 573 0149",
  phoneHref: "tel:+524775730149",
  githubUrl: "https://github.com/ignacio-san",
  linkedinUrl: "https://www.linkedin.com/in/ignacio-sanchez-9a088330a",
  instagramUrl: "https://www.instagram.com/igna.0027",
  websiteUrl: "https://orangesoftware.com.mx",
  whatsappUrl: "https://wa.me/524775730149",
  cvUrl: "/cv/Ignacio_Sanchez_CV.pdf",
  availability:
    "Disponible para liderar la app oficial y el canal digital del club: nuevas funciones para la afición, datos útiles para el negocio y activaciones para patrocinadores.",
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "club-leon",
    name: "App Oficial Club León",
    shortName: "App oficial",
    category: "App móvil · iOS y Android",
    tagline:
      "El canal digital oficial del club: partidos en vivo, notificaciones, noticias y beneficios para la afición.",
    description:
      "La app se desarrolló en Flutter para iOS y Android, con un backend de eventos en vivo para goles y partidos de Liga MX y Liga MX Femenil. Una caché local mantiene la app funcionando aunque la red del estadio se sature.",
    problem:
      "En días de partido, la saturación de la red en el estadio dejaba a la afición sin acceso a noticias, avisos, boletos y beneficios, justo en el momento de mayor interés.",
    metrics: [
      { value: "5.0 ★", detail: "Calificación en App Store." },
      { value: "−40%", detail: "Tiempo de apertura de la app, con el primer render optimizado." },
      { value: "iOS y Android", detail: "Publicada y actualizada en App Store y Google Play." },
      { value: "Offline-first", detail: "Contenido disponible aunque la red del estadio se sature." },
    ],
    techStack: ["Flutter", "Dart", "Provider", "Dio", "Firebase"],
    mockupUrl: "/media/club/inicio.jpg",
    shots: [
      "/media/club/inicio.jpg",
      "/media/club/calendario.jpg",
      "/media/club/clasificacion.jpg",
      "/media/club/calendario-femenino.jpg",
      "/media/club/clasificacion-femenino.jpg",
      "/media/club/plantilla.jpg",
      "/media/club/plantilla-femenino.jpg",
      "/media/club/notificaciones.jpg",
      "/media/club/cuenta.jpg",
      "/media/club/rewards.jpg",
      "/media/club/tienda.jpg",
      "/media/club/carrito.jpg",
      "/media/club/app-store.jpg",
      "/media/club/splash.jpg",
      "/media/club/bienvenida.jpg",
      "/media/club/recorrido.jpg",
      "/media/club/privacidad.jpg",
    ],
    demoUrl: "https://play.google.com/store/apps/details?id=mx.clubleon.oficial",
    demoLabel: "Ver en Google Play",
    repoUrl: "",
    frame: "phone",
    deviceType: "iphone",
    features: [
      {
        id: "mobile",
        label: "Desarrollo móvil",
        detail:
          "Una sola base en Flutter para iOS y Android: próximo partido, boletos, abono, credencial y noticias en la misma pantalla, más la Fiera Racha que invita a volver cada día.",
        shot: "/media/club/inicio.jpg",
      },
      {
        id: "eventos",
        label: "Eventos en vivo",
        detail:
          "Goles, partidos, estadísticas y clasificación de Liga MX y Liga MX Femenil, servidos por un backend de eventos en vivo.",
        shot: "/media/club/clasificacion-femenino.jpg",
      },
      {
        id: "push",
        label: "Notificaciones push",
        detail:
          "Avisos de partido, de la racha diaria y de la tienda en tiempo real. Cada aficionado elige qué alertas recibe.",
        shot: "/media/club/notificaciones.jpg",
      },
      {
        id: "rendimiento",
        label: "Rendimiento",
        detail:
          "La app abre 40% más rápido y, si se cae la señal en el estadio, muestra el último contenido guardado en el teléfono.",
        shot: "/media/club/calendario.jpg",
      },
      {
        id: "tiendas",
        label: "App Store y Google Play",
        detail:
          "Publicación, versiones y fichas de la app en ambas tiendas, con calificación de 5.0 en App Store.",
        shot: "/media/club/app-store.jpg",
      },
    ],
    hotspots: [
      {
        id: "racha",
        title: "Racha",
        detail: "La Fiera Racha premia la visita diaria y hace que el aficionado vuelva a la app todos los días.",
        top: "25%",
        left: "22%",
      },
      {
        id: "partido",
        title: "Partido",
        detail: "El próximo partido llega del backend de eventos en vivo, con avisos push en cuanto hay novedades.",
        top: "47%",
        left: "68%",
      },
      {
        id: "accesos",
        title: "Accesos",
        detail: "Boletos, abono y credencial a un toque. La caché local mantiene la app abierta aunque falle la señal.",
        top: "72%",
        left: "30%",
      },
      {
        id: "patrocinio",
        title: "Patrocinio",
        detail: "Espacios de marca con cupones exclusivos para la afición, dentro de la pantalla más visitada.",
        top: "84%",
        left: "62%",
      },
    ],
  },
  {
    id: "tienda",
    name: "Tienda Oficial Club León",
    shortName: "Tienda",
    category: "Full-stack · E-commerce",
    tagline: "Catálogo en línea, personalización de camisetas y pagos en línea blindados.",
    description:
      "La tienda se reconstruyó con Next.js y TypeScript. El carrito se conserva aunque el aficionado entre como invitado o con su cuenta de Google o Apple, y cada pago con Stripe se procesa una sola vez, aunque la conexión falle a mitad de la compra.",
    problem:
      "Comprar en línea solía ser frustrante: la sesión se perdía entre páginas, el carrito se desarmaba y las caídas de internet causaban el riesgo de cobrar dos veces la misma compra.",
    metrics: [
      { value: "0 cobros duplicados", detail: "Cada pago se registra una sola vez, incluso si se reintenta." },
      { value: "En producción", detail: "Tienda oficial en vivo procesando compras reales." },
      { value: "Catálogo instantáneo", detail: "Búsqueda y personalización en tiempo real." },
    ],
    techStack: ["Next.js", "TypeScript", "Stripe", "Firebase", "Tailwind CSS"],
    mockupUrl: "/media/tienda/hero.jpg",
    shots: [
      "/media/tienda/hero.jpg",
      "/media/tienda/lineas.jpg",
      "/media/tienda/categorias.jpg",
      "/media/tienda/vitrina.jpg",
      "/media/tienda/catalogo.jpg",
      "/media/tienda/busqueda.jpg",
      "/media/tienda/producto.jpg",
      "/media/tienda/personalizacion.jpg",
      "/media/tienda/carrito.jpg",
      "/media/tienda/checkout.jpg",
      "/media/tienda/acceso.jpg",
      "/media/tienda/perfil.jpg",
      "/media/tienda/recomendaciones.jpg",
      "/media/tienda/pedidos.jpg",
      "/media/tienda/probador.jpg",
      "/media/tienda/probador-resultado.jpg",
      "/media/tienda/terminos.jpg",
    ],
    demoUrl: "https://tiendalaguarida.com/",
    demoLabel: "Visitar Tienda en Vivo",
    repoUrl: "",
    frame: "wide",
    deviceType: "macbook",
    features: [
      {
        id: "ux",
        label: "Experiencia de compra",
        detail: "Personalizador de camisetas en pantalla y probador visual interactivo de prendas.",
        shot: "/media/tienda/personalizacion.jpg",
      },
      {
        id: "cloud",
        label: "Pagos e inventario",
        detail: "Conexión segura con pasarelas de pago y sincronización de stock de productos.",
        shot: "/media/tienda/checkout.jpg",
      },
      {
        id: "metrics",
        label: "Lanzamientos sin caídas",
        detail: "Carga instantánea de páginas para que la tienda soporte picos de tráfico en lanzamientos de camisetas.",
        shot: "/media/tienda/catalogo.jpg",
      },
    ],
  },
  {
    id: "memobit",
    name: "MEMOBIT",
    shortName: "MEMOBIT",
    hidden: true,
    category: "Producto propio · Juego móvil",
    tagline: "Un videojuego móvil completado y publicado de punta a punta: del diseño a las tiendas.",
    description:
      "Juego de agilidad mental desarrollado en Flutter. El motor del juego corre de forma independiente a la publicidad y compras para garantizar que las partidas nunca tengan pausas ni retrasos.",
    problem:
      "El objetivo fue crear un producto de software propio sin intermediarios: no solo escribir el código, sino resolver la publicación en tiendas, telemetría de jugadores y compras integradas.",
    metrics: [
      { value: "5.0 ★", detail: "Calificación en App Store." },
      { value: "iOS y Android", detail: "Disponible en ambas tiendas oficiales." },
      { value: "Ciclo completo", detail: "Diseño, desarrollo, publicación y analítica en vivo." },
    ],
    techStack: ["Flutter", "Dart", "Firebase Analytics", "AdMob"],
    mockupUrl: "/media/memobit/inicio.jpg",
    shots: [
      "/media/memobit/inicio.jpg",
      "/media/memobit/acerca.jpg",
      "/media/memobit/opciones.jpg",
      "/media/memobit/categorias-emojis.png",
      "/media/memobit/categorias-animales.png",
      "/media/memobit/categorias-niveles.png",
      "/media/memobit/fantasias-nivel.jpg",
      "/media/memobit/emojis-tiempo.png",
      "/media/memobit/emojis-revelado.jpg",
      "/media/memobit/emojis-pareja.jpg",
      "/media/memobit/emojis-pausa.png",
      "/media/memobit/emojis-estrellas.png",
      "/media/memobit/animales-partida.jpg",
      "/media/memobit/animales-pareja.jpg",
      "/media/memobit/animales-revelado.jpg",
      "/media/memobit/animales-estrellas.png",
      "/media/memobit/app-store.jpg",
    ],
    demoUrl: "https://play.google.com/store/apps/details?id=com.memobit.super_memorama&hl=es_MX",
    demoLabel: "Ver en Google Play",
    repoUrl: "",
    frame: "phone",
    deviceType: "iphone",
    features: [
      {
        id: "ux",
        label: "Experiencia Mobile & UX",
        detail: "Niveles con dificultad progresiva, mecánicas táctiles fluidas a 60 FPS y control de tiempo por estrellas.",
        shot: "/media/memobit/emojis-estrellas.png",
      },
      {
        id: "cloud",
        label: "Arquitectura Cloud & Backend",
        detail: "Firebase Analytics para medir qué niveles son los más jugados y dónde abandonan los usuarios.",
        shot: "/media/memobit/categorias-emojis.png",
      },
      {
        id: "metrics",
        label: "Rendimiento",
        detail: "Carga en segundo plano de compras y anuncios para no interrumpir el flujo del juego.",
        shot: "/media/memobit/inicio.jpg",
      },
    ],
  },
  {
    id: "concesiones",
    name: "Servicio a Palcos y Concesiones",
    shortName: "Palcos",
    category: "Full-stack · Operación del estadio",
    tagline: "Puntos de venta rápidos, sincronización en tiempo real y cobros sin interrupciones en días de partido.",
    description:
      "Plataforma de pedidos y punto de venta para el estadio. El palco pide y paga en línea con Stripe, la concesión recibe la comanda al momento y el personal valida la entrega con una PDA Android que lee el código QR del pedido. Caja, inventario y cortes viven en el mismo panel. Si la red se corta a mitad del pedido, el carrito queda guardado en el dispositivo.",
    problem:
      "En eventos masivos con picos de venta simultáneos y caídas repentinas de red, los puntos de venta tradicionales se congelaban, generando filas lentas y pérdidas de inventario o descuadres de caja.",
    metrics: [
      { value: "Puntos de venta", detail: "Operando en vivo durante eventos y partidos." },
      { value: "Tiempo real", detail: "Inventario y pedidos de palco en el mismo panel." },
      { value: "Resiliente", detail: "El carrito del invitado se conserva en el dispositivo si se corta la red." },
    ],
    techStack: ["Next.js", "TypeScript", "Firestore", "Stripe", "Kotlin"],
    mockupUrl: "/media/concesiones/inicio.jpg",
    shots: [
      "/media/concesiones/inicio.jpg",
      "/media/concesiones/restaurantes.jpg",
      "/media/concesiones/concesiones.jpg",
      "/media/concesiones/cinepolis.jpg",
      "/media/concesiones/agregado.jpg",
      "/media/concesiones/contacto.png",
      "/media/concesiones/horario.png",
      "/media/concesiones/orden.png",
      "/media/concesiones/comentario.png",
      "/media/concesiones/stripe.png",
      "/media/concesiones/validando.png",
      "/media/concesiones/confirmado.jpg",
      "/media/concesiones/guia.png",
      "/media/concesiones/estatus.jpg",
      "/media/concesiones/resumen.png",
      "/media/concesiones/correo.png",
      "/media/concesiones/correo-guia.png",
    ],
    demoUrl: "https://foodmarket.clubleon.mx/servicio-palcos",
    demoLabel: "Ver servicio en vivo",
    repoUrl: "",
    frame: "wide",
    deviceType: "macbook",
    features: [
      {
        id: "ux",
        label: "Pedido desde el palco",
        detail:
          "Carta de las concesiones del estadio y preventa al palco, pensada para pedir y cobrar sin formar fila en el mostrador.",
        shot: "/media/concesiones/cinepolis.jpg",
      },
      {
        id: "cloud",
        label: "Cobro y seguimiento",
        detail:
          "Checkout con Stripe, guía de pedido y central para el personal. Las jornadas activas se leen de Realtime Database y el historial queda en Firestore.",
        shot: "/media/concesiones/estatus.jpg",
      },
      {
        id: "metrics",
        label: "Preventa programada",
        detail:
          "La preventa se arma antes del partido para despachar varios establecimientos en la misma ventana, sin esperar al pico del medio tiempo.",
        shot: "/media/concesiones/horario.png",
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    id: "mobile",
    title: "Ingeniería mobile",
    detail:
      "Flutter para la app oficial en iOS y Android, publicada y versionada en ambas tiendas. Kotlin en la PDA que lee códigos QR del servicio a palcos.",
    items: ["Flutter", "Dart", "Provider", "Notificaciones push", "App Store Connect", "Google Play Console", "Kotlin"],
    span: 2,
  },
  {
    id: "backend",
    title: "Backend y tiempo real",
    detail: "Eventos en vivo de partido, Cloud Functions con Node.js y Express, y datos en Firestore y Realtime Database.",
    items: ["Node.js", "Express", "Firebase", "Firestore", "Realtime Database", "Zod"],
    span: 1,
  },
  {
    id: "frontend",
    title: "Frontend y web",
    detail: "Next.js y React en la tienda oficial y el servicio a palcos. Angular en los portales internos del club.",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Angular"],
    span: 1,
  },
  {
    id: "operacion",
    title: "Operación en producción",
    detail: "Cobros con Stripe y Aplazo, cortes de caja en PDF, accesos NFC por WebSocket y validación de facturas CFDI.",
    items: ["Stripe", "Aplazo", "WebSockets", "NFC", "CFDI"],
    span: 2,
  },
  {
    id: "formacion",
    title: "Certificaciones y formación",
    detail:
      "Licenciatura en Desarrollo de Software en la Universidad Virtual del Estado de Guanajuato. TSU en la Universidad Tecnológica de León.",
    items: [
      "Licenciatura · UVEG",
      "TSU · UTL",
      "COBOL / Java · NTT DATA",
      "CCNA · Cisco",
      "Scrum Developer",
      "Odoo",
    ],
    span: 2,
  },
];

/** El rol que presenta el portafolio. Todo el sitio gira en torno a esta ficha. */
export const role: Role = {
  title: "Full-Stack Lead",
  focus: "Mobile & Fan Engagement",
  scope: "App oficial del club (iOS/Android), notificaciones en tiempo real y experiencia del aficionado.",
  stats: [
    { value: "5.0 ★", label: "Calificación en App Store" },
    { value: "iOS + Android", label: "Una sola base en Flutter" },
    { value: "Liga MX + Femenil", label: "Eventos en vivo de ambas ramas" },
    { value: "−40%", label: "Tiempo de apertura de la app" },
  ],
  responsibilities: [
    { title: "Desarrollo móvil", detail: "iOS y Android desde una sola base en Flutter." },
    { title: "Backend de eventos en vivo", detail: "Goles y partidos de Liga MX y Liga MX Femenil." },
    { title: "Notificaciones push", detail: "Avisos de partido, racha y tienda en tiempo real." },
    { title: "Rendimiento", detail: "Apertura más rápida y contenido disponible sin señal." },
    { title: "App Store y Google Play", detail: "Publicación, versiones y fichas en ambas tiendas." },
  ],
  impact: [
    {
      title: "Canal propio de comunicación",
      summary: "El principal canal directo entre el club y su afición.",
      detail:
        "Avisos de partidos, beneficios y ofertas de la tienda llegan directo al teléfono del aficionado, sin depender de redes sociales.",
      visual: "canal",
    },
    {
      title: "Datos de afición",
      summary: "Información propia para conocer mejor a la afición.",
      detail:
        "Cada cuenta registrada guarda progreso, preferencias de avisos y acceso a beneficios: información propia del club sobre su afición.",
      visual: "datos",
    },
    {
      title: "Activaciones para patrocinadores",
      summary: "Espacios de marca y cupones exclusivos dentro de la app.",
      detail:
        "Espacios de marca y cupones exclusivos dentro de la pantalla de inicio, frente al aficionado en cada visita.",
      visual: "patrocinio",
    },
  ],
};

/** Proyectos que se muestran en el sitio. */
export const visibleProjects = featuredProjects.filter((project) => !project.hidden);
