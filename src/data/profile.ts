import type { L } from '../i18n/I18nProvider'

export const profile = {
  brand: 'DevSys Code',
  name: 'Derlys Daniel Alvarado Mendoza',
  shortName: 'Derlys Alvarado',
  photo: '/assets/foto.jpg',
  avatar: '/assets/foto-avatar.jpg',
  email: 'ddam.java@gmail.com',
  phone: '+58 0422-3001681',
  phoneHref: 'tel:+584223001681',
  whatsapp: 'https://wa.me/584223001681',
  location: { es: 'Villa de Cura, Estado Aragua, Venezuela', en: 'Villa de Cura, Aragua State, Venezuela' } as L,
  web: 'https://devsys-code.github.io/',
  github: 'https://github.com/devsys-code',
  linkedin: 'https://www.linkedin.com/in/devsys-code/',
}

export type SkillGroup = { key: 'backend' | 'frontend' | 'ai' | 'tools'; items: { name: string; note?: L }[] }

export const skillGroups: SkillGroup[] = [
  {
    key: 'backend',
    items: [
      { name: 'Django', note: { es: 'Django REST Framework', en: 'Django REST Framework' } },
      { name: 'NestJS', note: { es: 'Fastify + Prisma', en: 'Fastify + Prisma' } },
      { name: 'FastAPI' },
      { name: 'Python' },
      { name: 'Node.js' },
      { name: 'REST · JWT · OpenAPI/Swagger' },
    ],
  },
  {
    key: 'frontend',
    items: [
      { name: 'React' },
      { name: 'Vue' },
      { name: 'Angular' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML5' },
      { name: 'CSS · Tailwind CSS' },
    ],
  },
  {
    key: 'ai',
    items: [
      { name: 'Agent skills', note: { es: 'De repositorios y propias', en: 'From repositories and custom' } },
      { name: 'Prompt engineering' },
      { name: 'n8n', note: { es: 'Automatización de flujos', en: 'Workflow automation' } },
    ],
  },
  {
    key: 'tools',
    items: [{ name: 'PostgreSQL' }, { name: 'MySQL / MariaDB' }, { name: 'Prisma ORM' }, { name: 'Git · GitHub Actions' }, { name: 'VPS · Nginx' }],
  },
]

export type Project = {
  id: string
  name: string
  tagline: L
  description: L
  visibility: 'private' | 'public'
  status: L
  stack: string[]
  features: L[]
  repo?: string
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
  },
  {
    id: 'test001',
    name: 'SaaS Starter · Plantilla multi-tenant',
    tagline: {
      es: 'Plantilla pública para arrancar sistemas SaaS',
      en: 'Public template to bootstrap SaaS systems',
    },
    description: {
      es: 'Monorepo base para sistemas SaaS: backend NestJS con Fastify, Prisma y PostgreSQL, y frontend React. Incluye autenticación JWT con refresh y logout, roles por inquilino, CRUD con borrado lógico y restauración, paginación, filtros y búsqueda, y contratos de API documentados para el frontend. Pensada para generarse y crecer con agentes de IA mediante mis skills.',
      en: 'Base monorepo for SaaS systems: NestJS backend with Fastify, Prisma and PostgreSQL, plus a React frontend. Includes JWT auth with refresh and logout, tenant-scoped roles, CRUD with soft delete and restore, pagination, filters and search, and documented API contracts for the frontend. Designed to be generated and grown with AI agents through my skills.',
    },
    visibility: 'public',
    status: { es: 'En desarrollo', en: 'In development' },
    stack: ['NestJS 12', 'Fastify', 'Prisma 7', 'PostgreSQL', 'Swagger', 'React 19', 'Vite 8', 'Axios', 'TypeScript'],
    features: [
      { es: 'Módulos: tenant, suscripción, pago, usuario, persona y tarea', en: 'Modules: tenant, subscription, payment, user, person and task' },
      { es: 'Roles tenant, admin, member y viewer con políticas', en: 'Tenant, admin, member and viewer roles with policies' },
      { es: 'Soft delete, restore, paginación y filtros estándar', en: 'Soft delete, restore, pagination and standard filters' },
      { es: 'Contratos de API en Markdown para el frontend', en: 'Markdown API contracts for the frontend' },
    ],
  },
]

export type RepoSkill = { name: string; source: string; area: 'react' | 'tailwind' | 'nestjs' | 'django' | 'prompt' }

// Fuente: skills-lock.json del portafolio y de los proyectos (PROJ_FAST, TEST001)
export const repoSkills: RepoSkill[] = [
  { name: 'vercel-react-best-practices', source: 'vercel-labs/agent-skills', area: 'react' },
  { name: 'react-doctor', source: 'millionco/react-doctor', area: 'react' },
  { name: 'tailwind-design-system', source: 'wshobson/agents', area: 'tailwind' },
  { name: 'tailwindcss-advanced-layouts', source: 'josiahsiegel/claude-plugin-marketplace', area: 'tailwind' },
  { name: 'tailwindcss-animations', source: 'josiahsiegel/claude-plugin-marketplace', area: 'tailwind' },
  { name: 'tailwindcss-mobile-first', source: 'josiahsiegel/claude-plugin-marketplace', area: 'tailwind' },
  { name: 'nestjs-best-practices', source: 'kadajett/agent-nestjs-skills', area: 'nestjs' },
  { name: 'django-clean-drf', source: 'agusabas/django-skills', area: 'django' },
  { name: 'django-celery-expert', source: 'agusabas/django-skills', area: 'django' },
  { name: 'refactordjango', source: 'agusabas/django-skills', area: 'django' },
  { name: 'prompt-engineering-patterns', source: 'wshobson/agents', area: 'prompt' },
]

export const customSkills: { name: string; description: L }[] = [
  {
    name: 'nestjs-crud',
    description: {
      es: 'Genera un CRUD modular NestJS 12 + Fastify + Prisma 7 (relaciones 1:1, 1:N y N:N, borrado lógico, aislamiento multi-tenant y políticas por rol) y su contrato de API en Markdown.',
      en: 'Generates a modular NestJS 12 + Fastify + Prisma 7 CRUD (1:1, 1:N and N:N relations, soft delete, multi-tenant isolation and role policies) plus its Markdown API contract.',
    },
  },
  {
    name: 'react-crud',
    description: {
      es: 'Genera módulos CRUD en React 19 + TypeScript + Tailwind CSS v4: servicio, store, modales, botones por rol, exportación y registro en rutas y navegación.',
      en: 'Generates React 19 + TypeScript + Tailwind CSS v4 CRUD modules: service, store, modals, role-aware buttons, export and route/navigation registration.',
    },
  },
]

export const experience: { title: L; description: L; tags: string[] }[] = [
  {
    title: { es: 'Desarrollador Web Full Stack + IA', en: 'Full Stack Web Developer + AI' },
    description: {
      es: 'Desarrollo de APIs y aplicaciones web completas. Backend con Django, NestJS y FastAPI (Python y Node.js); frontend con React, Vue y Angular (HTML5, CSS, JavaScript y TypeScript).',
      en: 'Building APIs and complete web applications. Backend with Django, NestJS and FastAPI (Python and Node.js); frontend with React, Vue and Angular (HTML5, CSS, JavaScript and TypeScript).',
    },
    tags: ['Django', 'NestJS', 'FastAPI', 'React', 'Vue', 'Angular'],
  },
  {
    title: { es: 'Proyectos basados en IA', en: 'AI-based projects' },
    description: {
      es: 'Desarrollo asistido por agentes de IA usando skills de repositorios, skills personalizadas (nestjs-crud, react-crud) e ingeniería de prompts.',
      en: 'AI agent–assisted development using repository skills, custom skills (nestjs-crud, react-crud) and prompt engineering.',
    },
    tags: ['Agent skills', 'Prompts'],
  },
  {
    title: { es: 'Automatización con n8n', en: 'Automation with n8n' },
    description: {
      es: 'Diseño de flujos de automatización que integran servicios, APIs y procesos de negocio.',
      en: 'Designing automation workflows that integrate services, APIs and business processes.',
    },
    tags: ['n8n', 'APIs'],
  },
]

export const education = {
  degree: { es: 'Analista de Sistemas', en: 'Systems Analyst' } as L,
  school: 'Universidad Centroccidental Lisandro Alvarado (UCLA)',
}
