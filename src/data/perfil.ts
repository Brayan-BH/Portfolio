export type Captura = { src: string; alt: string; ancho?: number; alto?: number };

export type Proyecto = {
  id: string;
  nombre: string;
  tipo: string;
  anio: string;
  resumen: string;
  puntos: string[];
  stack: string[];
  // "movil": capturas de celular; "web": captura de escritorio; "portada": sin capturas públicas.
  vista: "movil" | "web" | "portada";
  capturas?: Captura[];
  sigla?: string;
  nota?: string;
  enlace?: { texto: string; url: string };
  destacado?: boolean;
};

export const perfil = {
  nombre: "Brayan Basurto",
  rol: "Desarrollador Fullstack",
  resumen:
    "Construyo productos completos, desde la base de datos hasta la interfaz: APIs en Go sobre PostgreSQL, frontends en React y Next.js con TypeScript, y apps móviles en Flutter.",
  ubicacion: "Perú",
  correo: "brayangithub007@gmail.com",
  github: "https://github.com/Brayan-BH",
  linkedin: "https://www.linkedin.com/in/brayan-lei-basurto-huam%C3%A0n-270b87259/",
  cv: "/cv-brayan-basurto.pdf",
};

export const stack: { grupo: string; items: string[] }[] = [
  { grupo: "Backend", items: ["Go", "Gin", "GORM", "pgx", "APIs REST", "JWT", "WebSockets", "Node.js"] },
  { grupo: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Query"] },
  { grupo: "Datos", items: ["PostgreSQL", "Row Level Security", "MySQL", "SQL Server"] },
  { grupo: "Móvil", items: ["Flutter", "Dart", "Riverpod"] },
  { grupo: "Herramientas", items: ["Docker", "Linux", "Git", "Claude Code", "Ollama"] },
];

export const proyectos: Proyecto[] = [
  {
    id: "erp",
    nombre: "ERP inmobiliario y constructor",
    tipo: "Sistema web multiempresa",
    anio: "2026",
    resumen:
      "ERP tipo SaaS para un grupo inmobiliario y constructor. Empieza por las valorizaciones de subcontratistas y crece por etapas.",
    puntos: [
      "API en Go con Gin y Clean Architecture; PostgreSQL con Row Level Security para separar los datos de cada empresa.",
      "Valorizaciones, contratos, presupuestos, requerimientos y compras, con motor de aprobaciones y tableros kanban.",
      "Lectura de hojas Excel de obra con IA, siempre con vista previa y confirmación del usuario.",
    ],
    stack: ["Go", "Gin", "PostgreSQL", "Next.js", "TypeScript", "Docker"],
    vista: "portada",
    sigla: "ERP",
    nota: "Sistema interno: sin capturas públicas.",
    destacado: true,
  },
  {
    id: "hub",
    nombre: "Ancosur Hub",
    tipo: "Proyecto personal · app móvil",
    anio: "2026",
    resumen:
      "Prototipo propio de una app para asesores de ventas inmobiliarias: cotiza lotes, muestra planos y registra visitas sin señal, y sincroniza cuando vuelve la red.",
    puntos: [
      "Funciona sin conexión: todo se lee del almacén local y los cambios se suben en cola.",
      "Plano interactivo de lotes, cotizador, agenda y seguimiento de leads.",
      "Clean Architecture por módulo, Riverpod y go_router.",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Offline-first"],
    vista: "movil",
    capturas: [
      { src: "/proyectos/hub-02_inicio.webp", alt: "Pantalla de inicio de Ancosur Hub en modo demo" },
      { src: "/proyectos/hub-04_plano.webp", alt: "Plano interactivo de lotes con estados por color" },
      { src: "/proyectos/hub-10_leads.webp", alt: "Lista de leads con datos de ejemplo" },
    ],
    nota: "Proyecto personal, aún no publicado. Capturas del modo demo, con datos de ejemplo.",
    destacado: true,
  },
  {
    id: "crm",
    nombre: "CRM inmobiliario",
    tipo: "Sistema web",
    anio: "2026",
    resumen:
      "CRM del grupo para ventas: leads, embudo, agenda, proyectos, inmuebles y proformas, con permisos por módulo y área.",
    puntos: [
      "API en Go y frontend en Next.js.",
      "Módulo de RR. HH. con votación del colaborador del mes y dashboard.",
      "Roles y permisos administrables desde la interfaz.",
    ],
    stack: ["Go", "Gin", "GORM", "Next.js", "MySQL"],
    vista: "web",
    capturas: [{ src: "/proyectos/crm-acceso.webp", alt: "Pantalla de acceso del CRM de Ancosur", ancho: 1200, alto: 750 }],
    nota: "Pantalla de acceso; el resto del sistema es interno.",
    destacado: true,
  },
  {
    id: "iptv",
    nombre: "IPTV Lab",
    tipo: "Laboratorio de streaming",
    anio: "2026",
    resumen:
      "Laboratorio educativo que junta en un solo proceso las piezas de un servicio de streaming: codificador, servidor HLS, panel de usuarios y reproductor.",
    puntos: [
      "ffmpeg genera cada canal y lo corta en segmentos HLS que se sirven por HTTP.",
      "Panel con usuarios, vencimiento y límite de pantallas; lista M3U personal por usuario.",
      "Solo contenido propio o señal abierta. El reproductor web usa el proyecto de código abierto IPTVnator.",
    ],
    stack: ["Node.js", "ffmpeg", "HLS", "Flutter"],
    vista: "web",
    capturas: [{ src: "/proyectos/iptv-panel.webp", alt: "Panel de administración de IPTV Lab", ancho: 1200, alto: 433 }],
  },
  {
    id: "duni",
    nombre: "Web del Colegio D'UNI",
    tipo: "Sitio web institucional",
    anio: "2025",
    resumen: "Página web del Colegio D'UNI: inicio, quiénes somos, cursos y contacto.",
    puntos: ["Sitio de varias páginas, adaptado a celular.", "Publicado en Vercel."],
    stack: ["HTML", "CSS", "SCSS", "JavaScript"],
    vista: "web",
    capturas: [{ src: "/proyectos/duni-web.webp", alt: "Cabecera de la web del Colegio D'UNI", ancho: 1200, alto: 367 }],
    enlace: { texto: "Ver sitio", url: "https://d-uni.vercel.app" },
  },
  {
    id: "byd",
    nombre: "Producciones B&D",
    tipo: "Landing page",
    anio: "2026",
    resumen: "Landing de una productora audiovisual: servicios, planes, portafolio, preguntas frecuentes y contacto.",
    puntos: ["Tema claro, oscuro o según el sistema.", "Contacto directo por WhatsApp."],
    stack: ["HTML", "CSS", "JavaScript"],
    vista: "web",
    capturas: [{ src: "/proyectos/byd-web.webp", alt: "Portada de la landing de Producciones B&D", ancho: 1200, alto: 750 }],
    enlace: { texto: "Ver sitio", url: "https://bydproduccioneshuancayo.vercel.app" },
  },
  {
    id: "uncp",
    nombre: "Quiz UNCP",
    tipo: "App móvil",
    anio: "2026",
    resumen: "App para practicar con preguntas de exámenes de admisión pasados de la UNCP (2024–2026), con sus claves.",
    puntos: ["Banco de preguntas con imágenes empaquetado en la app.", "Práctica por carrera y revisión de respuestas al terminar."],
    stack: ["Flutter", "Dart"],
    vista: "portada",
    sigla: "QZ",
  },
  {
    id: "bosco",
    nombre: "Bosco APP",
    tipo: "App móvil escolar",
    anio: "2024 – 2025",
    resumen:
      "App móvil del Colegio San Juan Bosco y de la Academia San Fernando, junto con sus páginas web.",
    puntos: ["Apps móviles para el colegio y la academia.", "Páginas web institucionales."],
    stack: ["Flutter", "Dart", "HTML", "CSS"],
    vista: "web",
    capturas: [{ src: "/proyectos/sjb-web.webp", alt: "Web del Colegio San Juan Bosco con el banner de Bosco APP", ancho: 1200, alto: 538 }],
    enlace: { texto: "Ver sitio", url: "https://sanjuanbosco.edu.pe" },
  },
  {
    id: "capital",
    nombre: "Capital Tours",
    tipo: "Web, dashboard y app móvil",
    anio: "2022 – 2023",
    resumen: "Página web orientada al cliente, dashboard y app móvil para New Capital S.A.C.",
    puntos: ["API en Go.", "App móvil en Flutter y sitio web."],
    stack: ["Go", "Flutter", "JavaScript"],
    vista: "web",
    capturas: [{ src: "/proyectos/capital-web.webp", alt: "Portada de la web de Capital Tours", ancho: 1200, alto: 633 }],
    enlace: { texto: "Ver sitio", url: "https://capitaltoursweb.netlify.app" },
  },
  {
    id: "biblioteca",
    nombre: "Sistema de biblioteca",
    tipo: "Sistema web",
    anio: "2021 – 2022",
    resumen:
      "Sistema para el Colegio Santa Isabel: registro de libros y estudiantes, y préstamos a estudiantes, docentes y directivos.",
    puntos: ["Diseño de la base de datos.", "Módulos de registro y de préstamos."],
    stack: ["PHP", "SQL"],
    vista: "web",
    capturas: [{ src: "/proyectos/biblioteca.webp", alt: "Portada del sistema de biblioteca Juan Parra del Riego", ancho: 1200, alto: 634 }],
    enlace: { texto: "Código en GitHub", url: "https://github.com/Brayan-BH/sistema-biblioteca" },
  },
  {
    id: "consulta-ip",
    nombre: "Consulta de IP pública",
    tipo: "Práctica con APIs",
    anio: "2022",
    resumen: "App web que consulta una API y muestra la información de una dirección IP: tipo, proveedor y empresa.",
    puntos: ["Consumo de una API REST con JavaScript.", "Respuesta mostrada en formato JSON."],
    stack: ["JavaScript", "HTML", "CSS"],
    vista: "web",
    capturas: [{ src: "/proyectos/consulta-ip.webp", alt: "App de consulta de IP pública", ancho: 1200, alto: 690 }],
    enlace: { texto: "Código en GitHub", url: "https://github.com/Brayan-BH/consultaIP" },
  },
  {
    id: "gatitos",
    nombre: "Gatitos Random",
    tipo: "Práctica con APIs",
    anio: "2022",
    resumen: "Galería que pide imágenes aleatorias de gatos a una API y las renueva con un botón.",
    puntos: ["Peticiones asíncronas con JavaScript.", "Galería adaptable con CSS."],
    stack: ["JavaScript", "HTML", "CSS"],
    vista: "web",
    capturas: [{ src: "/proyectos/gatitos.webp", alt: "Galería de gatitos aleatorios", ancho: 1200, alto: 597 }],
    enlace: { texto: "Código en GitHub", url: "https://github.com/Brayan-BH/RandomGatitos" },
  },
];

export const experiencia: { empresa: string; cargo: string; periodo: string; detalle: string }[] = [
  {
    empresa: "Ancosur · Grupo MORO CAPITAL",
    cargo: "Desarrollador Fullstack",
    periodo: "Jun. 2026 – Actualidad",
    detalle:
      "ERP multiempresa y CRM del grupo con Go, PostgreSQL y Next.js, e integración de IA.",
  },
  {
    empresa: "Colegio San Juan Bosco",
    cargo: "Asistente de la Oficina de TIC",
    periodo: "2024 – 2025",
    detalle: "Apps móviles y páginas web del colegio y de la Academia San Fernando; soporte técnico.",
  },
  {
    empresa: "Universidad Franklin Roosevelt",
    cargo: "Soporte Técnico",
    periodo: "2024 – 2025",
    detalle: "Soporte técnico a estudiantes y docentes.",
  },
  {
    empresa: "EDteam",
    cargo: "Pasantía de programación en Go",
    periodo: "Jun. 2024 · 1 semana",
    detalle: "Pasantía enfocada en programación backend con Go.",
  },
  {
    empresa: "New Capital S.A.C.",
    cargo: "Desarrollador",
    periodo: "2022 – 2023",
    detalle: "Página web orientada al cliente, dashboard y app móvil.",
  },
  {
    empresa: "Colegio Santa Isabel",
    cargo: "Desarrollador",
    periodo: "2021 – 2022",
    detalle: "Sistema de biblioteca: base de datos, registros y préstamos.",
  },
];

export const formacion: { titulo: string; lugar: string }[] = [
  { titulo: "Bachiller Técnico en Desarrollo de Sistemas de Información", lugar: "Instituto Continental" },
  { titulo: "Inglés avanzado (C1)", lugar: "ICPNA" },
  { titulo: "Bootcamp de 0 a MVP en Diseño Web", lugar: "Universidad Continental · Wichay" },
  { titulo: "Scrum Fundamentals", lugar: "SCRUMstudy" },
];
