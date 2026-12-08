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
  demoLabel: string
  demoHref: string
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
    name: 'SaaS Starter · Plantilla multi-tenant',
    tagline: {
      es: 'Plantilla pública multi-stack para arrancar sistemas SaaS',
      en: 'Public multi-stack template to bootstrap SaaS systems',
    },
    description: {
      es: 'Monorepo base con un mismo dominio SaaS implementado en dos backends intercambiables (NestJS + Fastify + Prisma y Django + DRF) sobre PostgreSQL, y dos frontends (React y Angular). Incluye autenticación JWT con refresh y logout, roles por inquilino, CRUD con borrado lógico y restauración, paginación, filtros, contratos de API en Markdown y flujo guiado por skills de IA.',
      en: 'Base monorepo implementing one shared SaaS domain across two interchangeable backends (NestJS + Fastify + Prisma and Django + DRF) on PostgreSQL, and two frontends (React and Angular). Includes JWT auth with refresh and logout, tenant-scoped roles, CRUD with soft delete and restore, pagination, filters, Markdown API contracts, and an AI-agent skills workflow.',
    },
    visibility: 'public',
    status: { es: 'Activo · 4 demos en vivo', en: 'Active · 4 live demos' },
    stack: ['NestJS 12', 'Fastify', 'Prisma 7', 'Django', 'DRF', 'PostgreSQL', 'Swagger', 'React 19', 'Angular', 'Vite 8', 'TypeScript'],
    features: [
      { es: 'Módulos: tenant, suscripción, pago, usuario, persona y tarea', en: 'Modules: tenant, subscription, payment, user, person and task' },
      { es: 'Roles tenant, admin, member y viewer con políticas', en: 'Tenant, admin, member and viewer roles with policies' },
      { es: 'Soft delete, restore, paginación y filtros estándar', en: 'Soft delete, restore, pagination and standard filters' },
      { es: 'Contratos de API en Markdown compartidos entre stacks', en: 'Shared Markdown API contracts across stacks' },
    ],
    caseStudy: {
      challenge: {
        es: 'Evitar reconstruir desde cero autenticación, multi-tenancy, roles y patrones CRUD en cada nuevo proyecto SaaS.',
        en: 'Avoid rebuilding authentication, multi-tenancy, roles and CRUD patterns from scratch for every new SaaS project.',
      },
      architecture: {
        es: 'Monorepo con dos backends intercambiables (NestJS + Fastify + Prisma y Django + DRF) sobre PostgreSQL y dos frontends (React y Angular) guiados por contratos de API en Markdown.',
        en: 'Monorepo with two interchangeable backends (NestJS + Fastify + Prisma and Django + DRF) on PostgreSQL and two frontends (React and Angular) guided by Markdown API contracts.',
      },
      outcome: {
        es: 'Base reutilizable diseñada para evolucionar con agentes de IA mediante skills y verificable en 4 demos en vivo y 4 repositorios públicos.',
        en: 'Reusable foundation designed to evolve with AI agents via skills, verifiable across 4 live demos and 4 public repositories.',
      },
    },
    repoRoot: 'https://github.com/devsys-code/saas-starter',
    implementations: [
      { label: 'App React', kind: 'app', demoLabel: 'Demo', demoHref: 'https://saas-starter-web-zykt.onrender.com', repoHref: 'https://github.com/devsys-code/saas-starter/tree/main/frt-react' },
      { label: 'App Angular', kind: 'app', demoLabel: 'Demo', demoHref: 'https://saas-starter-angular-zykt.onrender.com', repoHref: 'https://github.com/devsys-code/saas-starter/tree/main/frt-angular' },
      { label: 'API NestJS', kind: 'api', demoLabel: 'Swagger', demoHref: 'https://saas-starter-api-zykt.onrender.com/api', repoHref: 'https://github.com/devsys-code/saas-starter/tree/main/bck-nestjs' },
      { label: 'API Django', kind: 'api', demoLabel: 'Swagger', demoHref: 'https://saas-starter-django-zykt.onrender.com/api', repoHref: 'https://github.com/devsys-code/saas-starter/tree/main/bck-django' },
    ],
    demoCredentials: {
      password: 'pass123*',
      accounts: [
        { role: 'tenant', email: 'user1@tenant1.com', scope: { es: 'Superadmin · todos los tenants, suscripciones y pagos', en: 'Superadmin · all tenants, subscriptions and payments' } },
        { role: 'admin', email: 'user1@tenant2.com', scope: { es: 'Usuarios, personas y tareas (Tenant 2)', en: 'Users, people and tasks (Tenant 2)' } },
        { role: 'member', email: 'user2@tenant2.com', scope: { es: 'Lectura y escritura (Tenant 2)', en: 'Read & write (Tenant 2)' } },
        { role: 'viewer', email: 'user81@tenant2.com', scope: { es: 'Solo lectura (Tenant 2)', en: 'Read-only (Tenant 2)' } },
      ],
    },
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
