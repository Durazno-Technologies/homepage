import type { ImageMetadata } from 'astro';
import anti from '../assets/proyectos/anti.webp';
import cvelio from '../assets/proyectos/cvelio.webp';
import mirna from '../assets/proyectos/mirna.webp';
import stegi from '../assets/proyectos/stegi.webp';
import yugi from '../assets/proyectos/yugi.webp';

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
  | 'firebase-auth'
  | 'cloudwatch'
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
export const whatsappNumber = '525951061576';
export const whatsappDisplay = '+52 595 106 1576';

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
    stack: ['rust', 'ffmpeg'],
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
  {
    id: 'yugi',
    name: 'Forbidden Memories Online',
    url: 'https://yugi.durazno.org',
    image: yugi,
    ground: '#F3E4C2',
    summary: {
      es: 'Duelos de cartas 1 contra 1 al estilo del clásico de PS1. Juegas contra la máquina, en línea o con un amigo por QR, sin registro.',
      en: 'One-on-one card duels in the style of the PS1 classic. Play the computer, someone online or a friend via QR, with no sign-up.',
    },
    stack: ['svelte', 'typescript', 'websockets'],
  },
];

export const capabilities: {
  name: Text;
  detail: Text;
  techs: TechKey[];
  proof: { name: string; href: string }[];
}[] = [
  {
    name: { es: 'Producto / MVP', en: 'Product / MVP' },
    detail: {
      es: 'Plataformas web, marketplaces y portales en producción.',
      en: 'Web platforms, marketplaces and portals shipped to production.',
    },
    techs: ['go', 'svelte', 'nextjs', 'typescript', 'astro', 'postgresql', 'sqlite'],
    proof: [
      { name: 'Rexo', href: '#rexo' },
      { name: 'GoS', href: '#gos' },
      { name: 'anti', href: '#anti' },
    ],
  },
  {
    name: { es: 'IA aplicada', en: 'Applied AI' },
    detail: {
      es: 'Automatización con LLMs, orquestación agéntica y flujos MCP.',
      en: 'Production LLM automation, agentic orchestration and MCP workflows.',
    },
    techs: ['claude-code', 'codex', 'agy', 'mcp', 'openrouter', 'python', 'playwright'],
    proof: [
      { name: 'Cvelio', href: '#cvelio' },
      { name: 'Rexo', href: '#rexo' },
    ],
  },
  {
    name: { es: 'Cloud y escalamiento', en: 'Cloud & scaling' },
    detail: {
      es: 'AWS y GCP con tiempo real (WebSockets, Valkey), colas y multimedia (FFmpeg, Gotenberg).',
      en: 'AWS & GCP with real-time (WebSockets, Valkey), queues and media (FFmpeg, Gotenberg).',
    },
    techs: ['aws-lambda', 'aws-s3', 'cloudfront', 'aws-sqs', 'cloud-run', 'firestore', 'terraform'],
    proof: [
      { name: 'GoS', href: '#gos' },
      { name: 'Rexo', href: '#rexo' },
      { name: 'Mirna', href: '#mirna' },
    ],
  },
  {
    name: { es: 'Seguridad · Betel Security', en: 'Security · Betel Security' },
    detail: {
      es: 'Pentesting OWASP, cifrado AES-256 / Ed25519, gestión SSM y hardening.',
      en: 'OWASP pentesting, AES-256 / Ed25519 encryption, SSM secrets and hardening.',
    },
    techs: ['rust', 'owasp', 'burp', 'aws-waf', 'firebase-auth', 'cloudwatch', 'docker'],
    proof: [
      { name: 'Stegi', href: '#stegi' },
      { name: 'Rexo', href: '#rexo' },
      { name: 'GoS', href: '#gos' },
    ],
  },
];

export const copy = {
  es: {
    title: 'Durazno | Tu plataforma, en producción en meses',
    description: 'Diseñamos, desarrollamos y aseguramos productos web con pagos, IA y nube. Después del lanzamiento, podemos operarla contigo mes a mes.',
    skip: 'Ir al contenido',
    nav: { projects: 'Proyectos', services: 'Servicios', contact: 'Contacto' },
    langSwitch: {
      label: 'Cambiar idioma',
      esLabel: 'Español (México)',
      enLabel: 'English (US)',
    },
    hero: {
      title: 'Tu plataforma, en producción en meses.',
      text: 'Diseñamos, desarrollamos y aseguramos productos web con pagos, IA y nube. Después del lanzamiento, podemos operarla contigo mes a mes.',
      cta: 'Hablemos de tu proyecto',
    },
    clients: {
      title: 'Proyectos para clientes',
      postCtaText: '¿Necesitas construir algo así?',
      postCtaButton: 'Hablemos de tu proyecto',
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
    services: {
      title: 'Servicios',
      caption: 'Servicios, tecnologías y proyectos de Durazno',
      headers: {
        area: 'Servicio',
        tech: 'Tecnologías',
        proof: 'Proyectos',
      },
      retainer: {
        badge: 'Opcional',
        title: 'Operación mensual continua',
        text: 'Después del lanzamiento podemos seguir operando tu plataforma: monitoreo automatizado 24/7, mantenimiento, parches de seguridad y mejoras mes a mes.',
        cta: 'Preguntar por operación mensual',
        waText: 'Hola Durazno, me interesa la operación mensual continua para una plataforma.',
      },
    },
    how: {
      title: 'Cómo trabajamos',
      subtitle: 'Un proceso claro de inicio a operación.',
      items: [
        { step: '01', name: 'Alcance y arquitectura', text: 'Definimos objetivos, stack y entregables concretos antes de escribir la primera línea.' },
        { step: '02', name: 'Integraciones y entregas semanales', text: 'Conectamos pagos, ERPs, facturación CFDI, logística y correo mientras pruebas avances reales cada semana.' },
        { step: '03', name: 'Seguridad con Betel Security', text: 'Nuestra filial de ciberseguridad valida código seguro, ejecuta pentesting OWASP y aplica retest antes de lanzar.' },
        { step: '04', name: 'Lanzamiento y operación opcional', text: 'Desplegamos en producción con monitoreo automatizado 24/7 y opción de operación mensual continua.' },
      ],
    },
    contact: {
      badge: 'Respondemos en < 1 h · L–V 9–18 h (CDMX)',
      title: 'Hablemos',
      text: 'Cuéntanos qué problema quieres resolver y en qué fecha te gustaría salir. Te respondemos directo por WhatsApp.',
      cta: 'Escribir por WhatsApp',
      emailFallback: '¿Prefieres correo?',
      trustLine: 'Ciudad de México (UTC−6) · NDA disponible',
      selectedHint: 'Mensaje listo para WhatsApp:',
      subject: 'Hola Durazno — quiero platicar de un proyecto',
      defaultMessage: 'Hola Durazno, quiero platicarles sobre un proyecto.',
      optionsHeading: 'Elige un punto de partida (opcional)',
      options: [
        {
          id: 'mvp',
          icon: 'mvp' as ProposalIcon,
          title: 'Producto / MVP',
          text: 'Plataformas web, marketplaces o portales listos para operar.',
          subject: 'Producto / MVP',
          prompt: 'construir un producto o plataforma web desde cero',
        },
        {
          id: 'ai',
          icon: 'ai' as ProposalIcon,
          title: 'IA aplicada',
          text: 'Automatiza procesos con LLMs, agentes y flujos reales.',
          subject: 'IA aplicada',
          prompt: 'automatizar un proceso con IA aplicada',
        },
        {
          id: 'cloud',
          icon: 'cloud' as ProposalIcon,
          title: 'Cloud y escalamiento',
          text: 'AWS y GCP con DevSecOps, alertas y optimización de costos.',
          subject: 'Cloud y escalamiento',
          prompt: 'mejorar o escalar nuestra infraestructura en AWS/GCP',
        },
        {
          id: 'audit',
          icon: 'audit' as ProposalIcon,
          title: 'Seguridad y pentesting',
          text: 'Auditoría OWASP, pentest web/API y hardening por Betel Security.',
          subject: 'Seguridad y pentesting',
          prompt: 'una auditoría o pentesting con Betel Security',
        },
      ],
    },
    status: { live: 'En línea', private: 'En producción, acceso privado' },
    visit: 'Visitar',
    screenshot: 'Pantalla de inicio de',
    footerNote: 'Ciberseguridad y pentesting por Betel Security (filial de Durazno) · Ingeniería y código abierto en SocketsGuru.',
    rights: 'Todos los derechos reservados.',
  },
  en: {
    title: 'Durazno | Your platform, live in months',
    description: 'We design, build and secure web products with payments, AI and cloud infrastructure. After launch, we can run it with you month to month.',
    skip: 'Skip to content',
    nav: { projects: 'Projects', services: 'Services', contact: 'Contact' },
    langSwitch: {
      label: 'Switch language',
      esLabel: 'Español (México)',
      enLabel: 'English (US)',
    },
    hero: {
      title: 'Your platform, live in months.',
      text: 'We design, build and secure web products with payments, AI and cloud infrastructure. After launch, we can run it with you month to month.',
      cta: "Let's talk about your project",
    },
    clients: {
      title: 'Client work',
      postCtaText: 'Need to build something like this?',
      postCtaButton: "Let's talk about your project",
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
    services: {
      title: 'Services',
      caption: 'Durazno services, technologies and proof projects',
      headers: {
        area: 'Service',
        tech: 'Technologies',
        proof: 'Projects',
      },
      retainer: {
        badge: 'Optional',
        title: 'Optional monthly operations',
        text: 'After launch we can keep running your platform with you: 24/7 automated monitoring, maintenance, security patches and ongoing improvements.',
        cta: 'Ask about monthly operations',
        waText: 'Hi Durazno, I am interested in optional monthly operations for a platform.',
      },
    },
    how: {
      title: 'How we work',
      subtitle: 'A clear path from kickoff to live operations.',
      items: [
        { step: '01', name: 'Scope & architecture', text: 'We define goals, stack and concrete deliverables before writing the first line of code.' },
        { step: '02', name: 'Integrations & weekly demos', text: 'We wire up payments, ERPs, logistics, email and APIs while you test live builds every week.' },
        { step: '03', name: 'Security by Betel Security', text: 'Our cybersecurity arm reviews code, runs OWASP pentesting and retests before launch.' },
        { step: '04', name: 'Launch & optional monthly ops', text: 'We ship to production with 24/7 automated monitoring and optional month-to-month operation.' },
      ],
    },
    contact: {
      badge: 'Reply within 1 business hour · Mon–Fri 9–6 (UTC−6)',
      title: "Let's talk",
      text: 'Tell us the problem you want to solve and your target timeline. Message us directly on WhatsApp.',
      cta: 'Message us on WhatsApp',
      emailFallback: 'Prefer email?',
      trustLine: 'Mexico-based nearshore team · US-friendly hours (UTC−6) · NDA available',
      selectedHint: 'WhatsApp message ready:',
      subject: 'Hi Durazno — let’s talk about a project',
      defaultMessage: 'Hi Durazno, I want to talk about a project.',
      optionsHeading: 'Pick a starting point (optional)',
      options: [
        {
          id: 'mvp',
          icon: 'mvp' as ProposalIcon,
          title: 'Product / MVP',
          text: 'Web platforms, marketplaces or portals shipped to production.',
          subject: 'Product / MVP',
          prompt: 'building a web product or platform from scratch',
        },
        {
          id: 'ai',
          icon: 'ai' as ProposalIcon,
          title: 'Applied AI',
          text: 'Automate workflows with LLMs, agents and real tools.',
          subject: 'Applied AI',
          prompt: 'automating a workflow with applied AI',
        },
        {
          id: 'cloud',
          icon: 'cloud' as ProposalIcon,
          title: 'Cloud & scaling',
          text: 'AWS & GCP with DevSecOps, alerts and cost optimization.',
          subject: 'Cloud & scaling',
          prompt: 'scaling or improving our AWS/GCP infrastructure',
        },
        {
          id: 'audit',
          icon: 'audit' as ProposalIcon,
          title: 'Security & pentesting',
          text: 'OWASP audits, web/API pentesting and hardening by Betel Security.',
          subject: 'Security & pentesting',
          prompt: 'a security audit or pentest with Betel Security',
        },
      ],
    },
    status: { live: 'Live', private: 'In production, private access' },
    visit: 'Visit',
    screenshot: 'Home screen of',
    footerNote: 'Cybersecurity & pentesting by Betel Security (a Durazno subsidiary) · Engineering & open source at SocketsGuru.',
    rights: 'All rights reserved.',
  },
} as const;
