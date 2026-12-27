import type { ImageMetadata } from 'astro';
import anti from '../assets/proyectos/anti.webp';
import cvelio from '../assets/proyectos/cvelio.webp';
import mirna from '../assets/proyectos/mirna.webp';
import stegi from '../assets/proyectos/stegi.webp';

export type Lang = 'es' | 'en';
type Text = Record<Lang, string>;

export type SocialKey = 'linkedin' | 'instagram' | 'facebook' | 'x' | 'youtube' | 'github';

export type TechKey =
  | 'go'
  | 'svelte'
  | 'nextjs'
  | 'postgresql'
  | 'astro'
  | 'aws'
  | 'gcp'
  | 'terraform'
  | 'claude'
  | 'gemini'
  | 'python'
  | 'nodejs'
  | 'redis'
  | 'websockets'
  | 'grpc'
  | 'rust'
  | 'aes'
  | 'h264'
  | 'latex'
  | 'pdf';

export type ProposalIcon = 'mvp' | 'ai' | 'cloud' | 'audit';

export const email = 'hola@durazno.org';

export const social: { key: SocialKey; name: string; url: string }[] = [
  { key: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/betelsecurity/' },
  { key: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/socketsguru/' },
  { key: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/socketsguru/' },
  { key: 'x', name: 'X', url: 'https://x.com/socketsguru' },
  { key: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@SocketsGuru' },
  { key: 'github', name: 'GitHub', url: 'https://github.com/socketsguru' },
];

interface Product {
  id: string;
  name: string;
  url: string;
  image: ImageMetadata;
  /** Fondo de la ficha: un tono suave del color de cada producto. */
  ground: string;
  summary: Text;
  stack: TechKey[];
}

/** Para sumar un producto propio: guarda su captura en assets/proyectos y agrega un objeto aquí. */
export const products: Product[] = [
  {
    id: 'stegi',
    name: 'Stegi',
    url: 'https://stegi.durazno.org',
    image: stegi,
    ground: '#FBE3D4',
    summary: {
      es: 'Cifra un archivo, lo parte en tres piezas y esconde cada una dentro de un video que se sigue viendo normal.',
      en: 'Encrypts a file, splits it into three pieces and hides each one inside a video that still plays normally.',
    },
    stack: ['rust', 'aes', 'h264'],
  },
  {
    id: 'mirna',
    name: 'Mirna',
    url: 'https://mirna.durazno.org',
    image: mirna,
    ground: '#E4DEFF',
    summary: {
      es: 'Chat en vivo sobre cualquier página. Pegas un enlace y entras a la sala de quienes están viendo lo mismo.',
      en: 'Live chat about any web page. Paste a link and join the room of people looking at the same thing.',
    },
    stack: ['go', 'svelte', 'websockets', 'gcp'],
  },
  {
    id: 'anti',
    name: 'anti',
    url: 'https://anti.durazno.org',
    image: anti,
    ground: '#EAF3C6',
    summary: {
      es: 'Red social efímera y sin registro. Cada publicación nace con los minutos contados y los votos le dan más vida.',
      en: 'An ephemeral social network with no sign-up. Every post starts on a countdown, and votes buy it more time.',
    },
    stack: ['astro', 'aws'],
  },
  {
    id: 'cvelio',
    name: 'Cvelio',
    url: 'https://cvelio.durazno.org',
    image: cvelio,
    ground: '#F0DFE1',
    summary: {
      es: 'Convierte un perfil profesional en un currículum a la medida de cada vacante. Es de código abierto.',
      en: 'Turns one career profile into a resume tailored to each job posting. It is open source.',
    },
    stack: ['python', 'latex', 'claude', 'gemini'],
  },
];

export const capabilities: {
  name: Text;
  techs: TechKey[];
  proof: { name: string; href: string }[];
}[] = [
  {
    name: { es: 'Plataformas web a la medida', en: 'Custom web platforms' },
    techs: ['go', 'svelte', 'nextjs', 'postgresql', 'astro'],
    proof: [
      { name: 'Rexo', href: '#rexo' },
      { name: 'GoS', href: '#gos' },
      { name: 'anti', href: '#anti' },
    ],
  },
  {
    name: { es: 'Cloud', en: 'Cloud' },
    techs: ['aws', 'gcp', 'terraform'],
    proof: [
      { name: 'GoS', href: '#gos' },
      { name: 'Rexo', href: '#rexo' },
      { name: 'Mirna', href: '#mirna' },
    ],
  },
  {
    name: { es: 'IA aplicada', en: 'Applied AI' },
    techs: ['claude', 'gemini', 'python'],
    proof: [{ name: 'Cvelio', href: '#cvelio' }],
  },
  {
    name: { es: 'Tiempo real', en: 'Real time' },
    techs: ['websockets', 'nodejs', 'redis', 'go', 'grpc'],
    proof: [
      { name: 'Mirna', href: '#mirna' },
      { name: 'Mirna Sockets', href: '#mirna-sockets' },
      { name: 'anti', href: '#anti' },
    ],
  },
  {
    name: { es: 'Seguridad y privacidad', en: 'Security & privacy' },
    techs: ['rust', 'aes', 'python'],
    proof: [
      { name: 'Stegi', href: '#stegi' },
      { name: 'Cvelio', href: '#cvelio' },
    ],
  },
  {
    name: { es: 'Multimedia', en: 'Multimedia' },
    techs: ['rust', 'h264', 'latex', 'pdf'],
    proof: [
      { name: 'GoS', href: '#gos' },
      { name: 'Stegi', href: '#stegi' },
      { name: 'Cvelio', href: '#cvelio' },
    ],
  },
];

export const copy = {
  es: {
    title: 'Durazno | Software a la medida',
    description: 'Durazno diseña, desarrolla y opera plataformas web, sistemas en la nube y productos con inteligencia artificial.',
    skip: 'Ir al contenido',
    nav: { projects: 'Proyectos', services: 'Qué hacemos', contact: 'Contacto' },
    langSwitch: {
      label: 'Cambiar idioma',
      esLabel: 'Español (México)',
      enLabel: 'English (US)',
    },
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
        stack: ['go', 'svelte', 'python', 'postgresql', 'aws'] as TechKey[],
      },
      gos: {
        summary: 'Sistema para levantar información y fotos de cajeros automáticos en campo y entregarlas como reportes.',
        points: ['Captura desde el celular, en el sitio', 'Revisión y control por permisos', 'Reportes PDF que se generan solos'],
        steps: ['Foto en campo', 'Revisión', 'Reporte PDF'],
        stack: ['nextjs', 'nodejs', 'go', 'terraform', 'aws'] as TechKey[],
      },
    },
    products: { title: 'Productos propios', text: 'También construimos nuestras propias ideas. Estas están en línea y las puedes probar hoy.' },
    sockets: {
      title: 'Mirna Sockets',
      text: 'Plataforma para publicar servidores de WebSockets desde el navegador. Escribías tu código, lo publicabas con un botón y recibías una dirección lista para conectarte, con la consola en vivo.',
      note: 'Llegó a tener muchas visitas al mes. Hoy está apagada, pero su código sigue abierto.',
      action: 'Publicar',
      deploying: 'Publicando…',
      deployed: 'En línea',
      consoleLine: '> 3 clientes conectados en vivo',
      server: 'Código del servidor',
      client: 'Código de la interfaz',
      stack: ['nodejs', 'redis', 'nextjs', 'aws'] as TechKey[],
    },
    building: {
      title: 'Forbidden Memories Online',
      text: 'Duelos de cartas en línea entre dos jugadores, inspirados en el clásico de PlayStation.',
      note: 'Proyecto de fans, sin afiliación con Konami.',
      link: 'Ver el código',
      stack: ['go', 'rust', 'grpc'] as TechKey[],
    },
    services: {
      title: 'Qué hacemos y dónde comprobarlo',
      caption: 'Especialidades, tecnologías y proyectos comprobables de Durazno',
      headers: {
        area: 'Especialidad',
        tech: 'Tecnologías',
        proof: 'Proyectos',
      },
    },
    how: {
      title: 'Cómo trabajamos',
      subtitle: 'Del problema a producción, sin intermediarios.',
      loop: 'Iteración continua',
      items: [
        { step: '01', name: 'Arquitectura clara', text: 'Definimos alcance, stack y costos reales desde el primer día.' },
        { step: '02', name: 'Avances en vivo', text: 'Cada entrega corre en una URL real para probarla con tus casos.' },
        { step: '03', name: 'Hecho para durar', text: 'Infraestructura como código, pruebas automáticas y observabilidad.' },
        { step: '04', name: 'Operación continua', text: 'El mismo equipo que diseña y programa tu sistema lo mantiene en línea.' },
      ],
    },
    contact: {
      badge: 'Respuesta en < 24 h',
      title: '¿Qué necesitas construir?',
      text: 'Escríbenos qué problema quieres resolver y te decimos cómo lo haríamos.',
      cta: 'Escribir un correo',
      copyEmail: 'Copiar correo',
      copied: '¡Copiado!',
      selectedHint: 'Asunto listo:',
      subject: 'Quiero hablar de un proyecto',
      defaultBody: 'Hola equipo de Durazno,\n\nQuiero contarles sobre un proyecto:\n',
      optionsHeading: 'Elige un punto de partida (opcional)',
      options: [
        {
          id: 'mvp',
          icon: 'mvp' as ProposalIcon,
          title: 'Producto / MVP desde cero',
          text: 'Plataforma web, marketplace o SaaS listo para producción.',
          subject: 'Producto / MVP desde cero',
          body: 'Buscamos construir una plataforma web, marketplace o SaaS desde cero.',
        },
        {
          id: 'ai',
          icon: 'ai' as ProposalIcon,
          title: 'IA aplicada a tu flujo',
          text: 'Automatización con LLMs, agentes y resultados medibles.',
          subject: 'IA aplicada a nuestro flujo',
          body: 'Queremos integrar modelos de lenguaje o automatización con IA en nuestro proceso.',
        },
        {
          id: 'cloud',
          icon: 'cloud' as ProposalIcon,
          title: 'Cloud & Escalamiento',
          text: 'AWS o Google Cloud, Terraform, alertas y control de costos.',
          subject: 'Cloud y escalamiento',
          body: 'Necesitamos arquitectura, migración o control de costos en AWS / Google Cloud.',
        },
        {
          id: 'audit',
          icon: 'audit' as ProposalIcon,
          title: 'Auditoría o rescate técnico',
          text: 'Rendimiento, seguridad, tiempo real o deuda técnica.',
          subject: 'Auditoría o rescate técnico',
          body: 'Queremos revisar rendimiento, seguridad, tiempo real o deuda técnica de un sistema actual.',
        },
      ],
    },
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
    langSwitch: {
      label: 'Switch language',
      esLabel: 'Español (México)',
      enLabel: 'English (US)',
    },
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
        stack: ['go', 'svelte', 'python', 'postgresql', 'aws'] as TechKey[],
      },
      gos: {
        summary: 'A system for collecting ATM data and photos in the field and delivering them as reports.',
        points: ['On-site capture from a phone', 'Review and permission-based access', 'PDF reports that generate themselves'],
        steps: ['Field photo', 'Review', 'PDF report'],
        stack: ['nextjs', 'nodejs', 'go', 'terraform', 'aws'] as TechKey[],
      },
    },
    products: { title: 'Our own products', text: 'We build our own ideas too. These are live, and you can try them today.' },
    sockets: {
      title: 'Mirna Sockets',
      text: 'A platform for publishing WebSocket servers from the browser. You wrote your code, deployed it with one button and got an address ready to connect to, with a live console.',
      note: 'It drew many visits every month. It is offline today, but its code is still open.',
      action: 'Deploy',
      deploying: 'Deploying…',
      deployed: 'Live',
      consoleLine: '> 3 clients connected live',
      server: 'Server code',
      client: 'Interface code',
      stack: ['nodejs', 'redis', 'nextjs', 'aws'] as TechKey[],
    },
    building: {
      title: 'Forbidden Memories Online',
      text: 'Online card duels for two players, inspired by the PlayStation classic.',
      note: 'A fan project, not affiliated with Konami.',
      link: 'See the code',
      stack: ['go', 'rust', 'grpc'] as TechKey[],
    },
    services: {
      title: 'What we do, and where to check it',
      caption: 'Durazno capabilities, technologies and live proof projects',
      headers: {
        area: 'Capability',
        tech: 'Technologies',
        proof: 'Projects',
      },
    },
    how: {
      title: 'How we work',
      subtitle: 'From problem to production, with zero handoffs.',
      loop: 'Continuous iteration',
      items: [
        { step: '01', name: 'Clear architecture', text: 'We define scope, stack and real costs from day one.' },
        { step: '02', name: 'Live builds', text: 'Every milestone runs on a real URL so you test it with your own cases.' },
        { step: '03', name: 'Built to last', text: 'Infrastructure as code, automated tests and observability.' },
        { step: '04', name: 'Continuous operation', text: 'The same team that designs and codes your system keeps it running.' },
      ],
    },
    contact: {
      badge: 'Reply within 24 h',
      title: 'What do you need to build?',
      text: 'Tell us the problem you want to solve and we will tell you how we would do it.',
      cta: 'Send an email',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      selectedHint: 'Ready subject:',
      subject: 'I want to talk about a project',
      defaultBody: 'Hi Durazno team,\n\nI want to tell you about a project:\n',
      optionsHeading: 'Pick a starting point (optional)',
      options: [
        {
          id: 'mvp',
          icon: 'mvp' as ProposalIcon,
          title: 'Product / MVP from scratch',
          text: 'Web platform, marketplace or SaaS ready for production.',
          subject: 'Product / MVP from scratch',
          body: 'We are looking to build a web platform, marketplace or SaaS from scratch.',
        },
        {
          id: 'ai',
          icon: 'ai' as ProposalIcon,
          title: 'Applied AI for your workflow',
          text: 'LLM automation, agents and measurable results.',
          subject: 'Applied AI for our workflow',
          body: 'We want to integrate language models or AI automation into our process.',
        },
        {
          id: 'cloud',
          icon: 'cloud' as ProposalIcon,
          title: 'Cloud & Scaling',
          text: 'AWS or Google Cloud, Terraform, alerts and cost control.',
          subject: 'Cloud & Scaling',
          body: 'We need architecture, migration or cost control on AWS / Google Cloud.',
        },
        {
          id: 'audit',
          icon: 'audit' as ProposalIcon,
          title: 'Technical audit or rescue',
          text: 'Performance, security, real-time systems or tech debt.',
          subject: 'Technical audit or rescue',
          body: 'We want to review performance, security, real-time systems or tech debt in an existing product.',
        },
      ],
    },
    status: { live: 'Live', private: 'In production, private access', building: 'In development', offline: 'Offline, open source' },
    visit: 'Visit',
    screenshot: 'Home screen of',
    rights: 'All rights reserved.',
  },
} as const;
