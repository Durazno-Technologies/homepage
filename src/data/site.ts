import type { ImageMetadata } from 'astro';
import anti from '../assets/proyectos/anti.webp';
import cvelio from '../assets/proyectos/cvelio.webp';
import mirna from '../assets/proyectos/mirna.webp';
import stegi from '../assets/proyectos/stegi.webp';

export type Lang = 'es' | 'en';
type Text = Record<Lang, string>;

export const email = 'hola@durazno.org';

export const social = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/71863972' },
  { name: 'GitHub', url: 'https://github.com/Durazno-Technologies' },
  { name: 'Instagram', url: 'https://www.instagram.com/duraznoinc/' },
  { name: 'YouTube', url: 'https://www.youtube.com/@SocketsGuru' },
  { name: 'X', url: 'https://x.com/SocketsGuru' },
];

interface Product {
  name: string;
  url: string;
  image: ImageMetadata;
  /** Fondo de la ficha: un tono suave del color de cada producto. */
  ground: string;
  summary: Text;
  stack: string;
}

/** Para sumar un producto propio: guarda su captura en assets/proyectos y agrega un objeto aquí. */
export const products: Product[] = [
  {
    name: 'Stegi',
    url: 'https://stegi.durazno.org',
    image: stegi,
    ground: '#FBE3D4',
    summary: {
      es: 'Cifra un archivo, lo parte en tres piezas y esconde cada una dentro de un video que se sigue viendo normal.',
      en: 'Encrypts a file, splits it into three pieces and hides each one inside a video that still plays normally.',
    },
    stack: 'Rust, AES-256-GCM, H.264',
  },
  {
    name: 'Mirna',
    url: 'https://mirna.durazno.org',
    image: mirna,
    ground: '#E4DEFF',
    summary: {
      es: 'Chat en vivo sobre cualquier página. Pegas un enlace y entras a la sala de quienes están viendo lo mismo.',
      en: 'Live chat about any web page. Paste a link and join the room of people looking at the same thing.',
    },
    stack: 'Go, SvelteKit, WebSockets, Google Cloud',
  },
  {
    name: 'anti',
    url: 'https://anti.durazno.org',
    image: anti,
    ground: '#EAF3C6',
    summary: {
      es: 'Red social efímera y sin registro. Cada publicación nace con los minutos contados y los votos le dan más vida.',
      en: 'An ephemeral social network with no sign-up. Every post starts on a countdown, and votes buy it more time.',
    },
    stack: 'Astro, AWS Lambda',
  },
  {
    name: 'Cvelio',
    url: 'https://cvelio.durazno.org',
    image: cvelio,
    ground: '#F0DFE1',
    summary: {
      es: 'Convierte un perfil profesional en un currículum a la medida de cada vacante. Es de código abierto.',
      en: 'Turns one career profile into a resume tailored to each job posting. It is open source.',
    },
    stack: 'Python, LaTeX, Claude, Gemini',
  },
];

export const capabilities: { name: Text; detail: Text; proof: string[] }[] = [
  {
    name: { es: 'Plataformas web a la medida', en: 'Custom web platforms' },
    detail: { es: 'Portales, paneles de administración y marketplaces.', en: 'Portals, admin panels and marketplaces.' },
    proof: ['Rexo', 'GoS'],
  },
  {
    name: { es: 'Nube y operación', en: 'Cloud and operations' },
    detail: { es: 'Infraestructura en AWS y Google Cloud, despliegues, alarmas y control de costos.', en: 'Infrastructure on AWS and Google Cloud, deployments, alerts and cost control.' },
    proof: ['GoS', 'Rexo', 'Mirna'],
  },
  {
    name: { es: 'Inteligencia artificial aplicada', en: 'Applied AI' },
    detail: { es: 'Modelos de lenguaje dentro de un flujo de trabajo real, con resultados que se pueden medir.', en: 'Language models inside a real workflow, with results you can measure.' },
    proof: ['Cvelio'],
  },
  {
    name: { es: 'Tiempo real', en: 'Real time' },
    detail: { es: 'Chat, presencia y servidores de WebSockets.', en: 'Chat, presence and WebSocket servers.' },
    proof: ['Mirna', 'Mirna Sockets', 'anti'],
  },
  {
    name: { es: 'Seguridad y privacidad', en: 'Security and privacy' },
    detail: { es: 'Cifrado y protección de datos personales desde el diseño.', en: 'Encryption and personal data protection by design.' },
    proof: ['Stegi', 'Cvelio'],
  },
  {
    name: { es: 'Documentos, fotos y video', en: 'Documents, photos and video' },
    detail: { es: 'Reportes PDF automáticos y procesamiento de imagen y video.', en: 'Automated PDF reports, plus image and video processing.' },
    proof: ['GoS', 'Stegi', 'Cvelio'],
  },
];

export const copy = {
  es: {
    title: 'Durazno | Software a la medida',
    description: 'Durazno diseña, desarrolla y opera plataformas web, sistemas en la nube y productos con inteligencia artificial.',
    skip: 'Ir al contenido',
    nav: { projects: 'Proyectos', services: 'Qué hacemos', contact: 'Contacto' },
    otherLang: { label: 'English', short: 'EN', href: '/en/' },
    hero: {
      title: 'Software a la medida, en línea y funcionando',
      text: 'Diseñamos, desarrollamos y operamos plataformas web, sistemas en la nube y productos con inteligencia artificial.',
      cta: 'Cuéntanos tu proyecto',
      secondary: 'Ver proyectos',
    },
    clients: {
      title: 'Proyectos para clientes',
      rexo: {
        summary: 'Marketplace mexicano de refacciones automotrices que conecta talleres mecánicos con refaccionarias.',
        points: ['Búsqueda por vehículo, VIN, número de parte o descripción', 'Portales para talleres, refaccionarias y administración', 'Seguimiento de pedidos en un mismo lugar'],
      },
      gos: {
        summary: 'Sistema para levantar información y fotos de cajeros automáticos en campo y entregarlas como reportes.',
        points: ['Captura desde el celular, en el sitio', 'Revisión y control por permisos', 'Reportes PDF que se generan solos'],
        steps: ['Foto en campo', 'Revisión', 'Reporte PDF'],
      },
    },
    products: { title: 'Productos propios', text: 'También construimos nuestras propias ideas. Estas están en línea y las puedes probar hoy.' },
    sockets: {
      title: 'Mirna Sockets',
      text: 'Plataforma para publicar servidores de WebSockets desde el navegador. Escribías tu código, lo publicabas con un botón y recibías una dirección lista para conectarte, con la consola en vivo.',
      note: 'Llegó a tener muchas visitas al mes. Hoy está apagada, pero su código sigue abierto.',
      action: 'Publicar',
      server: 'Código del servidor',
      client: 'Código de la interfaz',
    },
    building: {
      title: 'Forbidden Memories Online',
      text: 'Duelos de cartas en línea entre dos jugadores, inspirados en el clásico de PlayStation.',
      note: 'Proyecto de fans, sin afiliación con Konami.',
      link: 'Ver el código',
    },
    services: { title: 'Qué hacemos y dónde comprobarlo', proof: 'Compruébalo en' },
    how: {
      title: 'Cómo trabajamos',
      items: [
        { name: 'Un solo equipo', text: 'Quien diseña y programa tu sistema también lo publica y lo opera.' },
        { name: 'Avances que puedes abrir', text: 'Revisas versiones en línea, con tus propios casos, desde las primeras etapas.' },
        { name: 'Hecho para durar', text: 'Infraestructura descrita en código, pruebas automáticas y documentación.' },
      ],
    },
    contact: { title: '¿Qué necesitas construir?', text: 'Escríbenos qué problema quieres resolver y te decimos cómo lo haríamos.', cta: 'Escribir un correo', subject: 'Quiero hablar de un proyecto' },
    status: { live: 'En línea', private: 'En producción, acceso privado', building: 'En desarrollo', offline: 'Fuera de línea, código abierto' },
    visit: 'Visitar',
    screenshot: 'Pantalla de inicio de',
    rights: 'Todos los derechos reservados.',
  },
  en: {
    title: 'Durazno | Custom software',
    description: 'Durazno designs, builds and runs web platforms, cloud systems and AI products.',
    skip: 'Skip to content',
    nav: { projects: 'Projects', services: 'What we do', contact: 'Contact' },
    otherLang: { label: 'Español', short: 'ES', href: '/' },
    hero: {
      title: 'Custom software, live and working',
      text: 'We design, build and run web platforms, cloud systems and AI products.',
      cta: 'Tell us about your project',
      secondary: 'See projects',
    },
    clients: {
      title: 'Client projects',
      rexo: {
        summary: 'A Mexican auto parts marketplace that connects repair shops with parts stores.',
        points: ['Search by vehicle, VIN, part number or description', 'Portals for repair shops, parts stores and administrators', 'Order tracking in one place'],
      },
      gos: {
        summary: 'A system for collecting ATM data and photos in the field and delivering them as reports.',
        points: ['On-site capture from a phone', 'Review and permission-based access', 'PDF reports that generate themselves'],
        steps: ['Field photo', 'Review', 'PDF report'],
      },
    },
    products: { title: 'Our own products', text: 'We build our own ideas too. These are live, and you can try them today.' },
    sockets: {
      title: 'Mirna Sockets',
      text: 'A platform for publishing WebSocket servers from the browser. You wrote your code, deployed it with one button and got an address ready to connect to, with a live console.',
      note: 'It drew many visits every month. It is offline today, but its code is still open.',
      action: 'Deploy',
      server: 'Server code',
      client: 'Interface code',
    },
    building: {
      title: 'Forbidden Memories Online',
      text: 'Online card duels for two players, inspired by the PlayStation classic.',
      note: 'A fan project, not affiliated with Konami.',
      link: 'See the code',
    },
    services: { title: 'What we do, and where to check it', proof: 'See it in' },
    how: {
      title: 'How we work',
      items: [
        { name: 'One team', text: 'The people who design and code your system also ship it and run it.' },
        { name: 'Progress you can open', text: 'You review live versions, with your own cases, from the early stages.' },
        { name: 'Built to last', text: 'Infrastructure as code, automated tests and documentation.' },
      ],
    },
    contact: { title: 'What do you need to build?', text: 'Tell us the problem you want to solve and we will tell you how we would do it.', cta: 'Send an email', subject: 'I want to talk about a project' },
    status: { live: 'Live', private: 'In production, private access', building: 'In development', offline: 'Offline, open source' },
    visit: 'Visit',
    screenshot: 'Home screen of',
    rights: 'All rights reserved.',
  },
} as const;
