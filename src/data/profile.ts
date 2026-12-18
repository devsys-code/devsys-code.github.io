import type { L } from '../i18n/I18nProvider'

export const profile = {
  brand: 'DevSys Code',
  name: 'Derlys Daniel Alvarado Mendoza',
  shortName: 'Daniel Alvarado',
  avatar: '/assets/foto-avatar.jpg',
  email: 'ddam.java@gmail.com',
  phone: '+58 422-3001681',
  phoneHref: 'tel:+584223001681',
  whatsapp: 'https://wa.me/584223001681',
  location: { es: 'Villa de Cura, Estado Aragua, Venezuela', en: 'Villa de Cura, Aragua State, Venezuela' } as L,
  web: 'https://devsys-code.github.io/',
  github: 'https://github.com/devsys-code',
  linkedin: 'https://www.linkedin.com/in/devsys-code/',
}

export type SkillGroup = { key: 'backend' | 'frontend' | 'ai' | 'tools'; items: { name: string; note?: L; core?: boolean }[] }

export const skillGroups: SkillGroup[] = [
  {
    key: 'backend',
    items: [
      { name: 'Django', note: { es: 'Django REST Framework', en: 'Django REST Framework' }, core: true },
      { name: 'NestJS', note: { es: 'Fastify + Prisma', en: 'Fastify + Prisma' }, core: true },
      { name: 'Python', core: true },
      { name: 'Node.js', core: true },
      { name: 'REST · JWT · OpenAPI/Swagger', core: true },
      { name: 'FastAPI' },
    ],
  },
  {
    key: 'frontend',
    items: [
      { name: 'React', core: true },
      { name: 'Angular', core: true },
      { name: 'TypeScript', core: true },
      { name: 'CSS · Tailwind CSS', core: true },
      { name: 'Vue' },
      { name: 'JavaScript' },
      { name: 'HTML5' },
    ],
  },
  {
    key: 'ai',
    items: [
      { name: 'Agent skills', note: { es: 'De repositorios y propias', en: 'From repositories and custom' }, core: true },
      { name: 'Prompt engineering', core: true },
      { name: 'n8n', note: { es: 'Automatización de flujos', en: 'Workflow automation' }, core: true },
    ],
  },
  {
    key: 'tools',
    items: [
      { name: 'PostgreSQL', core: true },
      { name: 'MySQL / MariaDB', core: true },
      { name: 'Prisma ORM', core: true },
      { name: 'Git · GitHub Actions', core: true },
      { name: 'VPS · Nginx', core: true },
    ],
  },
]

export type ProjectImplementation = {
  label: string
  kind: 'app' | 'api'
  demoLabel?: string
  demoHref?: string
  repoHref: string
}

export type ProjectCaseStudy = {
  challenge: L
  architecture: L
  outcome: L
}

export type DemoAccount = {
  role: string
  email: string
  scope: L
}

export type DemoCredentials = {
  password: string
  accounts: DemoAccount[]
}

export type DemoPair = {
  stack: L
  demoHref: string
  apiLabel: string
  apiHref: string
  frontendRepoHref: string
  backendRepoHref: string
}

export type Project = {
  id: string
  name: string
  tagline: L
  description: L
  visibility: 'private' | 'public'
  status: L
  stack: string[]
  features: L[]
  caseStudy?: ProjectCaseStudy
  deliverables?: L[]
  repoRoot?: string
  documentationHref?: string
  skillsHref?: string
  badges?: L[]
  demoPairs?: DemoPair[]
  implementations?: ProjectImplementation[]
  demoCredentials?: DemoCredentials
}

export const projects: Project[] = [
  {
    id: 'proj-fast',
    name: 'FAST · Plataforma logística courier',
    tagline: {
      es: 'Sistema web para empresas de carga courier y logística internacional',
      en: 'Web system for courier and international logistics companies',
    },
    description: {
      es: 'Plataforma completa para gestionar la operación de una empresa courier: casilleros, prealertas, paquetes, consolidados, almacén, entregas, facturación y compras, con tracking público para clientes. Multi-organización con marca blanca por empresa, apps nativas móvil y de escritorio, y despliegue en VPS de producción.',
      en: 'End-to-end platform to run a courier company: mailboxes, pre-alerts, packages, consolidations, warehouse, deliveries, invoicing and purchases, with public tracking for customers. Multi-organization with per-company white-label branding, native mobile and desktop apps, deployed on a production VPS.',
    },
    visibility: 'private',
    status: { es: 'En fase final · producción en VPS', en: 'Final stage · running on a VPS' },
    stack: ['Django 6', 'Django REST Framework', 'MySQL / MariaDB', 'JWT', 'OpenAPI', 'Angular 22', 'Tailwind CSS', 'PWA', 'Capacitor', 'Tauri', 'GitHub Actions'],
    features: [
      { es: 'Roles: administrador, empleado, agencia, agente, subagente, cliente y delivery', en: 'Roles: admin, employee, agency, agent, sub-agent, customer and delivery' },
      { es: 'Consolidados, warehouse, paquetes y fases de seguimiento', en: 'Consolidations, warehouse, packages and tracking phases' },
      { es: 'Facturación y compras con correlativos por organización', en: 'Invoicing and purchases with per-organization numbering' },
      { es: 'PDF, códigos de barras y QR, exportación a Excel', en: 'PDF, barcodes and QR codes, Excel export' },
      { es: 'Marca blanca SaaS y apps móvil (Capacitor) y escritorio (Tauri)', en: 'SaaS white-label plus mobile (Capacitor) and desktop (Tauri) apps' },
    ],
    caseStudy: {
      challenge: {
        es: 'Centralizar la operación courier multi-empresa con marca blanca, múltiples roles operativos y seguimiento público de envíos.',
        en: 'Centralize multi-company courier operations with white-label branding, multiple operational roles and public shipment tracking.',
      },
      architecture: {
        es: 'API REST en Django + DRF con autenticación JWT y OpenAPI sobre MySQL/MariaDB, consumida por un frontend en Angular + Tailwind CSS empaquetado como PWA, móvil (Capacitor) y escritorio (Tauri).',
        en: 'Django + DRF REST API with JWT auth and OpenAPI on MySQL/MariaDB, consumed by an Angular + Tailwind CSS frontend packaged as PWA, mobile (Capacitor) and desktop (Tauri).',
      },
      outcome: {
        es: 'Correlativos de facturación por organización, generación de PDF, códigos de barras/QR y exportación Excel, operando en VPS con despliegue mediante GitHub Actions.',
        en: 'Per-organization invoicing numbering, PDF generation, barcode/QR and Excel export, running on a VPS with GitHub Actions deployment.',
      },
    },
    deliverables: [
      { es: 'Web PWA', en: 'Web PWA' },
      { es: 'Móvil · Capacitor', en: 'Mobile · Capacitor' },
      { es: 'Escritorio · Tauri', en: 'Desktop · Tauri' },
      { es: 'VPS Producción', en: 'Production VPS' },
    ],
  },
  {
    id: 'test001',
    name: 'SaaS Starter · Monorepo Multi-Tenant 3x3',
    tagline: {
      es: 'Un mismo dominio SaaS multi-moneda en 3 stacks completos, guiado por contratos y skills de IA',
      en: 'One multi-currency SaaS domain across 3 complete stacks, guided by contracts and AI skills',
    },
    description: {
      es: 'Plataforma base multi-tenant y multi-moneda implementada con paridad funcional en Django + Angular, NestJS + React y FastAPI + Vue sobre PostgreSQL. Incluye autenticación JWT con refresh y logout, RBAC por inquilino, 9 módulos (uth, tnt, usr/usr, usr/per, sub/sub, sub/pay, fin/cur, fin/rat, tsk), exportación a PDF/Excel/XML/ZIP, pruebas automatizadas y flujo de ingeniería guiado por skills de IA en .agents/skills/.',
      en: 'A multi-tenant, multi-currency foundation with functional parity across Django + Angular, NestJS + React, and FastAPI + Vue on PostgreSQL. Includes JWT authentication with refresh and logout, tenant-scoped RBAC, 9 modules (uth, tnt, usr/usr, usr/per, sub/sub, sub/pay, fin/cur, fin/rat, tsk), PDF/Excel/XML/ZIP exports, automated tests, and an engineering workflow guided by AI skills in .agents/skills/.',
    },
    visibility: 'public',
    status: { es: 'Demos en vivo · Código público', en: 'Live demos · Public code' },
    badges: [
      { es: 'Plantilla pública', en: 'Public template' },
      { es: '3 Backends + 3 Frontends', en: '3 Backends + 3 Frontends' },
      { es: 'Demos en vivo', en: 'Live demos' },
    ],
    stack: ['Django 6', 'FastAPI', 'NestJS 12', 'Angular 22', 'React 19', 'Vue 3.5', 'PostgreSQL', 'Prisma 7', 'TypeScript', 'Skills IA'],
    features: [
      { es: 'Autenticación JWT con refresh/logout y RBAC por inquilino', en: 'JWT authentication with refresh/logout and tenant-scoped RBAC' },
      { es: 'Nueve módulos de identidad, usuarios, suscripciones, finanzas y tareas', en: 'Nine identity, user, subscription, finance, and task modules' },
      { es: 'Exportaciones PDF, Excel, XML y ZIP con pruebas automatizadas', en: 'PDF, Excel, XML, and ZIP exports with automated tests' },
      { es: 'Contratos compartidos y skills de IA en .agents/skills/', en: 'Shared contracts and AI skills in .agents/skills/' },
    ],
    caseStudy: {
      challenge: {
        es: 'Evitar reconstruir desde cero una base SaaS multi-tenant y multi-moneda, manteniendo el mismo dominio en stacks tecnológicos distintos.',
        en: 'Avoid rebuilding a multi-tenant, multi-currency SaaS foundation while keeping the same domain across different technology stacks.',
      },
      architecture: {
        es: 'Monorepo con Django + Angular, NestJS + React y FastAPI + Vue sobre PostgreSQL, guiado por contratos y skills de IA.',
        en: 'Monorepo with Django + Angular, NestJS + React, and FastAPI + Vue on PostgreSQL, guided by API contracts and AI skills.',
      },
      outcome: {
        es: 'Tres implementaciones con paridad funcional, seis servicios de demo/API publicados y una base reutilizable para nuevos productos SaaS.',
        en: 'Three functionally equivalent implementations, six published demo/API services, and a reusable foundation for new SaaS products.',
      },
    },
    repoRoot: 'https://github.com/devsys-code/saas-starter',
    documentationHref: 'https://github.com/devsys-code/saas-starter#documentacion',
    skillsHref: 'https://github.com/devsys-code/saas-starter/tree/main/.agents/skills',
    demoPairs: [
      {
        stack: { es: 'Django 6 + Angular 22', en: 'Django 6 + Angular 22' },
        demoHref: 'https://saas-starter-frt-ng.onrender.com',
        apiLabel: 'API',
        apiHref: 'https://saas-starter-bck-dj.onrender.com',
        frontendRepoHref: 'https://github.com/devsys-code/saas-starter/tree/main/frt-ng',
        backendRepoHref: 'https://github.com/devsys-code/saas-starter/tree/main/bck-dj',
      },
      {
        stack: { es: 'NestJS 12 + React 19', en: 'NestJS 12 + React 19' },
        demoHref: 'https://saas-starter-frt-rx.onrender.com',
        apiLabel: 'Swagger',
        apiHref: 'https://saas-starter-bck-ns.onrender.com/docs',
        frontendRepoHref: 'https://github.com/devsys-code/saas-starter/tree/main/frt-rx',
        backendRepoHref: 'https://github.com/devsys-code/saas-starter/tree/main/bck-ns',
      },
      {
        stack: { es: 'FastAPI + Vue 3.5', en: 'FastAPI + Vue 3.5' },
        demoHref: 'https://saas-starter-frt-vu.onrender.com',
        apiLabel: 'OpenAPI',
        apiHref: 'https://saas-starter-bck-fa.onrender.com/docs',
        frontendRepoHref: 'https://github.com/devsys-code/saas-starter/tree/main/frt-vu',
        backendRepoHref: 'https://github.com/devsys-code/saas-starter/tree/main/bck-fa',
      },
    ],
    demoCredentials: {
      password: 'Demo123!',
      accounts: [
        { role: 'Tenant', email: 'tenant@us.demo.local', scope: { es: 'Estados Unidos', en: 'United States' } },
        { role: 'Admin', email: 'admin@ve.demo.local', scope: { es: 'Venezuela', en: 'Venezuela' } },
        { role: 'Admin', email: 'admin@es.demo.local', scope: { es: 'España', en: 'Spain' } },
        { role: 'Viewer', email: 'viewer@us.demo.local', scope: { es: 'Estados Unidos', en: 'United States' } },
      ],
    },
    deliverables: [
      { es: 'Django 6 + Angular 22', en: 'Django 6 + Angular 22' },
      { es: 'NestJS 12 + React 19', en: 'NestJS 12 + React 19' },
      { es: 'FastAPI + Vue 3.5', en: 'FastAPI + Vue 3.5' },
    ],
  },
]


export const experience: { icon: 'fullstack' | 'ai' | 'automation'; title: L; description: L; tags: string[] }[] = [
  {
    icon: 'fullstack',
    title: { es: 'Arquitectura y desarrollo Full Stack', en: 'Full Stack Architecture & Development' },
    description: {
      es: 'Modelado relacional, APIs REST seguras con JWT y OpenAPI en Django y NestJS, e interfaces responsivas en React y Angular con despliegue en VPS y CI/CD.',
      en: 'Relational modeling, secure JWT/OpenAPI REST APIs with Django and NestJS, and responsive React and Angular interfaces deployed on VPS with CI/CD.',
    },
    tags: ['Django', 'NestJS', 'React', 'Angular', 'PostgreSQL'],
  },
  {
    icon: 'ai',
    title: { es: 'Ingeniería asistida por agentes de IA', en: 'AI Agent–Assisted Engineering' },
    description: {
      es: 'Creación y uso de skills propias y de la comunidad, ingeniería de prompts por fases y contratos en Markdown para entregar código consistente y revisable.',
      en: 'Building and using custom and community skills, phased prompt engineering and Markdown contracts to deliver consistent, reviewable code.',
    },
    tags: ['Agent skills', 'Prompt engineering', 'OpenAPI'],
  },
  {
    icon: 'automation',
    title: { es: 'Automatización e integraciones con n8n', en: 'Automation & Integrations with n8n' },
    description: {
      es: 'Orquestación de flujos que conectan webhooks, APIs REST y procesos operativos repetitivos para reducir trabajo manual.',
      en: 'Orchestrating workflows that connect webhooks, REST APIs and repetitive operational tasks to reduce manual work.',
    },
    tags: ['n8n', 'Webhooks', 'REST APIs'],
  },
]

export const education = {
  degree: { es: 'Analista de Sistemas', en: 'Systems Analyst' } as L,
  school: 'Universidad Centroccidental Lisandro Alvarado (UCLA)',
}
