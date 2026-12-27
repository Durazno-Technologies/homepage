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
  | 'typescript'
  | 'postgresql'
  | 'sqlite'
  | 'astro'
  | 'tailwind'
  | 'aws'
  | 'aws-lambda'
  | 'aws-s3'
  | 'cloudfront'
  | 'aws-sqs'
  | 'aws-waf'
  | 'gcp'
  | 'cloud-run'
  | 'firestore'
  | 'terraform'
  | 'docker'
  | 'claude-code'
  | 'codex'
  | 'agy'
  | 'mcp'
  | 'openrouter'
  | 'python'
  | 'playwright'
  | 'websockets'
  | 'nodejs'
  | 'redis'
  | 'valkey'
  | 'grpc'
  | 'polling'
  | 'rust'
  | 'aes'
  | 'owasp'
  | 'burp'
  | 'jwt'
  | 'ssm'
  | 'ffmpeg'
  | 'gotenberg'
  | 'ghostscript'
  | 'latex'
  | 'sharp';

export type ProposalIcon = 'mvp' | 'ai' | 'cloud' | 'audit';

export const email = 'hola@durazno.org';

export const archivedReposUrl = 'https://github.com/socketsguru?tab=repositories&type=archived';

export const social: { key: SocialKey; name: string; url: string; color: string }[] = [
  { key: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/betelsecurity/', color: '#0A66C2' },
  { key: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/socketsguru/', color: '#E4405F' },
  { key: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/socketsguru/', color: '#1877F2' },
  { key: 'x', name: 'X', url: 'https://x.com/socketsguru', color: '#FFFFFF' },
  { key: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@SocketsGuru', color: '#FF0000' },
  { key: 'github', name: 'GitHub', url: 'https://github.com/socketsguru', color: '#F0F6FC' },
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
    stack: ['rust', 'aes', 'ffmpeg'],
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
    stack: ['go', 'svelte', 'websockets', 'cloud-run'],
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
    stack: ['astro', 'aws-lambda'],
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
    stack: ['python', 'sqlite', 'latex', 'claude-code'],
  },
];

export const capabilities: {
  name: Text;
  techs: TechKey[];
  proof: { name: string; href: string }[];
}[] = [
  {
    name: { es: 'Plataformas web', en: 'Web platforms' },
    techs: ['go', 'svelte', 'nextjs', 'typescript', 'astro', 'postgresql', 'sqlite'],
    proof: [
      { name: 'Rexo', href: '#rexo' },
      { name: 'GoS', href: '#gos' },
      { name: 'anti', href: '#anti' },
    ],
  },
  {
    name: { es: 'Cloud', en: 'Cloud' },
    techs: ['aws-lambda', 'aws-s3', 'cloudfront', 'aws-sqs', 'cloud-run', 'firestore', 'terraform'],
    proof: [
      { name: 'GoS', href: '#gos' },
      { name: 'Rexo', href: '#rexo' },
      { name: 'Mirna', href: '#mirna' },
    ],
  },
  {
    name: { es: 'IA aplicada', en: 'Applied AI' },
    techs: ['claude-code', 'codex', 'agy', 'mcp', 'openrouter', 'python', 'playwright'],
    proof: [
      { name: 'Cvelio', href: '#cvelio' },
      { name: 'Rexo', href: '#rexo' },
    ],
  },
  {
    name: { es: 'Tiempo real', en: 'Real-time' },
    techs: ['websockets', 'go', 'nodejs', 'redis', 'valkey', 'grpc', 'polling'],
    proof: [
      { name: 'Mirna', href: '#mirna' },
      { name: 'Mirna Sockets', href: '#mirna-sockets' },
      { name: 'Rexo', href: '#rexo' },
    ],
  },
  {
    name: { es: 'Seguridad', en: 'Security' },
    techs: ['rust', 'aes', 'owasp', 'burp', 'aws-waf', 'jwt', 'ssm'],
    proof: [
      { name: 'Stegi', href: '#stegi' },
      { name: 'Rexo', href: '#rexo' },
      { name: 'GoS', href: '#gos' },
    ],
  },
  {
    name: { es: 'Multimedia', en: 'Multimedia' },
    techs: ['ffmpeg', 'gotenberg', 'ghostscript', 'latex', 'sharp', 'aws-s3'],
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
    nav: { projects: 'Proyectos', services: 'Servicios', contact: 'Contacto' },
    langSwitch: {
      label: 'Cambiar idioma',
      esLabel: 'Español (México)',
      enLabel: 'English (US)',
    },
    hero: {
      title: 'Software a la medida, en línea y funcionando',
      text: 'Diseñamos, desarrollamos y operamos plataformas web, sistemas en la nube y productos con IA.',
      cta: 'Mándanos un mensaje',
    },
    clients: {
      title: 'Proyectos',
      rexo: {
        shipped: 'Lanzado en 3 meses',
        summary: 'Marketplace mexicano de refacciones automotrices que conecta talleres mecánicos con refaccionarias.',
        points: ['Búsqueda por vehículo, VIN, número de parte o descripción', 'Portales para talleres, refaccionarias y administración', 'Seguimiento de pedidos en un mismo lugar'],
        tabs: ['Portada', 'Portal taller', 'Panel admin'] as const,
        stack: ['go', 'svelte', 'python', 'postgresql', 'aws-lambda'] as TechKey[],
      },
      gos: {
        shipped: 'En producción en 1 mes',
        summary: 'Webapp mobile-first para levantar datos y fotos de cajeros automáticos en campo y entregarlos como reportes.',
        points: ['Captura desde el celular en una webapp mobile-first', 'Revisión y control por permisos', 'Reportes PDF automáticos con Gotenberg'],
        tabs: ['Dashboard', 'Webapp móvil'] as const,
        stack: ['nextjs', 'nodejs', 'go', 'gotenberg', 'terraform'] as TechKey[],
      },
    },
    products: { title: 'Productos', text: 'También construimos nuestras propias ideas. Están en línea y las puedes probar hoy.' },
    sockets: {
      title: 'Mirna Sockets',
      text: 'Plataforma para publicar servidores de WebSockets desde el navegador. Escribías tu código, lo publicabas con un botón y recibías una dirección lista para conectarte, con la consola en vivo.',
      note: 'Llegó a tener muchas visitas al mes. Hoy está archivada, pero su código sigue abierto.',
      action: 'Publicar',
      deploying: 'Publicando…',
      deployed: 'En línea',
      consoleLine: '> 3 devs online: [{"name":"ana","state":"🚀"},{"name":"luis","state":"😎"},{"name":"mia","state":"🥳"}]',
      archivedRepos: 'Ver repositorios archivados',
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
      title: 'Servicios',
      caption: 'Servicios, tecnologías y proyectos de Durazno',
      headers: {
        area: 'Área',
        tech: 'Tecnologías',
        proof: 'Proyectos',
      },
    },
    how: {
      title: 'Cómo trabajamos',
      subtitle: 'Ingeniería rápida, código seguro e integraciones listas para producción.',
      metrics: [
        { value: '3 meses', label: 'Rexo en producción (marketplace + 3 portales)' },
        { value: '1 mes', label: 'GoS en campo (webapp mobile-first + panel + reportes)' },
        { value: '100%', label: 'Pentesting propio antes de cada lanzamiento' },
      ],
      items: [
        { step: '01', name: 'Velocidad con arquitectura', text: 'Llevamos sistemas complejos a producción en semanas — Rexo en 3 meses y GoS en 1 mes.' },
        { step: '02', name: 'Integraciones reales', text: 'Conectamos pagos, facturación CFDI, logística, correos y APIs externas sin fricción.' },
        { step: '03', name: 'Código seguro y pentesting', text: 'Seguridad desde el diseño y pentesting propio a cada sitio que construimos.' },
        { step: '04', name: 'Avances en vivo y operación', text: 'Pruebas versiones reales cada semana; el mismo equipo despliega y monitorea.' },
      ],
    },
    contact: {
      badge: 'Respuesta rápida · < 1 hora',
      title: 'Hablemos',
      text: 'Cuéntanos qué tienes en mente. Te ayudamos a dar el primer paso.',
      cta: 'Mándanos un mensaje',
      selectedHint: 'Asunto listo:',
      subject: 'Hola Durazno — quiero platicar de un proyecto',
      defaultBody: 'Hola equipo de Durazno,\n\nQuiero contarles sobre un proyecto:\n',
      optionsHeading: 'Elige un punto de partida (opcional)',
      options: [
        {
          id: 'mvp',
          icon: 'mvp' as ProposalIcon,
          title: 'Producto / MVP desde cero',
          text: 'Plataformas web, marketplaces o SaaS con pagos, facturación y logística listos en semanas.',
          subject: 'Producto / MVP desde cero',
          body: 'Buscamos construir una plataforma web, marketplace o SaaS desde cero con integraciones listas.',
        },
        {
          id: 'ai',
          icon: 'ai' as ProposalIcon,
          title: 'IA aplicada a tu flujo',
          text: 'Automatización con LLMs, orquestación agéntica y flujos con herramientas (MCP) en producción.',
          subject: 'IA aplicada a nuestro flujo',
          body: 'Queremos integrar automatización con LLMs, orquestación agéntica y MCP en nuestro flujo.',
        },
        {
          id: 'cloud',
          icon: 'cloud' as ProposalIcon,
          title: 'Cloud & Escalamiento',
          text: 'AWS y GCP con DevSecOps, alertas automatizadas multicanal y optimización de costos.',
          subject: 'Cloud y escalamiento',
          body: 'Necesitamos arquitectura AWS/GCP con DevSecOps, alertas automatizadas y optimización de costos.',
        },
        {
          id: 'audit',
          icon: 'audit' as ProposalIcon,
          title: 'Seguridad, Pentest & Auditoría',
          text: 'Pentesting web y APIs, simulaciones automatizadas de phishing y hardening de infraestructura.',
          subject: 'Seguridad, Pentest y Auditoría',
          body: 'Queremos pentesting web/API, simulaciones de phishing automatizadas o hardening de seguridad.',
        },
      ],
    },
    status: { live: 'En línea', private: 'En producción, acceso privado', building: 'En desarrollo', offline: 'Archivado, código abierto' },
    visit: 'Visitar',
    screenshot: 'Pantalla de inicio de',
    rights: 'Todos los derechos reservados.',
  },
  en: {
    title: 'Durazno | Custom software',
    description: 'Durazno designs, builds and runs web platforms, cloud systems and AI products.',
    skip: 'Skip to content',
    nav: { projects: 'Projects', services: 'Services', contact: 'Contact' },
    langSwitch: {
      label: 'Switch language',
      esLabel: 'Español (México)',
      enLabel: 'English (US)',
    },
    hero: {
      title: 'Custom software, live and working',
      text: 'We design, build and run web platforms, cloud systems and AI products.',
      cta: 'Send us a message',
    },
    clients: {
      title: 'Client work',
      rexo: {
        shipped: 'Shipped in 3 months',
        summary: 'A Mexican auto parts marketplace that connects repair shops with parts stores.',
        points: ['Search by vehicle, VIN, part number or description', 'Portals for repair shops, parts stores and administrators', 'Order tracking in one place'],
        tabs: ['Landing', 'Shop portal', 'Admin portal'] as const,
        stack: ['go', 'svelte', 'python', 'postgresql', 'aws-lambda'] as TechKey[],
      },
      gos: {
        shipped: 'Live in 1 month',
        summary: 'A mobile-first webapp for collecting ATM data and photos in the field and delivering automated reports.',
        points: ['On-site capture in a mobile-first webapp', 'Review and permission-based access', 'Automated PDF reports powered by Gotenberg'],
        tabs: ['Dashboard', 'Mobile webapp'] as const,
        stack: ['nextjs', 'nodejs', 'go', 'gotenberg', 'terraform'] as TechKey[],
      },
    },
    products: { title: 'Products', text: 'We build our own ideas too. These are live, and you can try them today.' },
    sockets: {
      title: 'Mirna Sockets',
      text: 'A platform for publishing WebSocket servers from the browser. You wrote your code, deployed it with one button and got an address ready to connect to, with a live console.',
      note: 'It drew many visits every month. It is archived today, but its code is still open.',
      action: 'Deploy',
      deploying: 'Deploying…',
      deployed: 'Live',
      consoleLine: '> 3 devs online: [{"name":"ana","state":"🚀"},{"name":"luis","state":"😎"},{"name":"mia","state":"🥳"}]',
      archivedRepos: 'View archived repos',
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
      title: 'Services',
      caption: 'Durazno services, technologies and proof projects',
      headers: {
        area: 'Area',
        tech: 'Technologies',
        proof: 'Projects',
      },
    },
    how: {
      title: 'How we work',
      subtitle: 'Fast engineering, secure code and production-ready integrations.',
      metrics: [
        { value: '3 months', label: 'Rexo in production (marketplace + 3 portals)' },
        { value: '1 month', label: 'GoS in the field (mobile-first webapp + dashboard + reports)' },
        { value: '100%', label: 'In-house pentesting before every launch' },
      ],
      items: [
        { step: '01', name: 'Speed with architecture', text: 'We ship complex systems to production in weeks — Rexo in 3 months and GoS in 1 month.' },
        { step: '02', name: 'Real-world integrations', text: 'We wire up payments, electronic invoicing, logistics, email and external APIs seamlessly.' },
        { step: '03', name: 'Secure code & pentesting', text: 'Security by design: we audit and run in-house pentesting on every platform we build.' },
        { step: '04', name: 'Live builds & continuous ops', text: 'You test live versions every week; the same team ships and monitors.' },
      ],
    },
    contact: {
      badge: 'Fast reply · < 1 hour',
      title: "Let's talk",
      text: "Tell us what you have in mind. We'll help you figure out the next step.",
      cta: 'Send us a message',
      selectedHint: 'Ready subject:',
      subject: 'Hi Durazno — let’s talk about a project',
      defaultBody: 'Hi Durazno team,\n\nI want to tell you about a project:\n',
      optionsHeading: 'Pick a starting point (optional)',
      options: [
        {
          id: 'mvp',
          icon: 'mvp' as ProposalIcon,
          title: 'Product / MVP from scratch',
          text: 'Web platforms, marketplaces or SaaS with payments, billing & logistics shipped in weeks.',
          subject: 'Product / MVP from scratch',
          body: 'We are looking to build a web platform, marketplace or SaaS from scratch with real-world integrations.',
        },
        {
          id: 'ai',
          icon: 'ai' as ProposalIcon,
          title: 'Applied AI for your workflow',
          text: 'Production LLM automation, agentic orchestration and tool-use workflows (MCP).',
          subject: 'Applied AI for our workflow',
          body: 'We want to integrate production LLM automation, agentic orchestration and MCP into our workflow.',
        },
        {
          id: 'cloud',
          icon: 'cloud' as ProposalIcon,
          title: 'Cloud & Scaling',
          text: 'AWS & GCP with DevSecOps, automated multi-channel alerts and cost optimization.',
          subject: 'Cloud & Scaling',
          body: 'We need AWS/GCP architecture with DevSecOps, automated multi-channel alerts and cost optimization.',
        },
        {
          id: 'audit',
          icon: 'audit' as ProposalIcon,
          title: 'Security, Pentest & Audit',
          text: 'Web & API pentesting, automated phishing simulations and infrastructure hardening.',
          subject: 'Security, Pentest & Audit',
          body: 'We want web/API pentesting, automated phishing simulations or infrastructure hardening.',
        },
      ],
    },
    status: { live: 'Live', private: 'In production, private access', building: 'In development', offline: 'Archived, open source' },
    visit: 'Visit',
    screenshot: 'Home screen of',
    rights: 'All rights reserved.',
  },
} as const;
