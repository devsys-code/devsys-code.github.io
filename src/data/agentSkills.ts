import type { L } from '../i18n/I18nProvider'

export type SkillCategory = 'backend' | 'frontend' | 'fullstack' | 'ai' | 'devops' | 'data'

export type CustomSkill = {
  name: string
  category: SkillCategory
  status: 'in-dev' | 'personal'
  description: L
}

export type RepoSkill = {
  name: string
  category: SkillCategory
  source: string
  description: L
}

export type UnknownSkill = {
  name: string
  category: SkillCategory
  description: L
}

export const customSkills: CustomSkill[] = [
  { name: 'nestjs-crud', category: 'backend', status: 'in-dev', description: { es: 'Genera un CRUD modular NestJS + Fastify + Prisma (relaciones, borrado lógico, multi-tenant y políticas por rol) y su contrato de API en Markdown.', en: 'Generates a modular NestJS + Fastify + Prisma CRUD (relations, soft delete, multi-tenant isolation and role policies) plus its Markdown API contract.' } },
  { name: 'react-crud', category: 'frontend', status: 'in-dev', description: { es: 'Genera módulos CRUD en React 19 + TypeScript + Tailwind CSS v4: servicio, store, modales, botones por rol, exportación y registro en rutas.', en: 'Generates React 19 + TypeScript + Tailwind CSS v4 CRUD modules: service, store, modals, role-aware buttons, export and route registration.' } },
  { name: 'nestjs-core', category: 'backend', status: 'personal', description: { es: 'Arquitectura base de un backend SaaS en NestJS con Prisma: multi-tenant, autenticación JWT, roles y respuesta API estandarizada.', en: 'Base architecture for a NestJS + Prisma SaaS backend: multi-tenant core, JWT auth, roles and a standard API response.' } },
  { name: 'react-core', category: 'frontend', status: 'personal', description: { es: 'Infraestructura base de un frontend SaaS en React: autenticación, rutas, layout, cliente HTTP y convenciones del proyecto.', en: 'Base infrastructure for a React SaaS frontend: auth, routing, layout, HTTP client and project conventions.' } },
  { name: 'angular-core', category: 'frontend', status: 'personal', description: { es: 'Arquitectura base en Angular Standalone con Signals y Tailwind CSS v4: servicios CRUD, autenticación y convenciones de frontend.', en: 'Base Angular standalone + Signals + Tailwind CSS v4 architecture: CRUD services, auth and frontend conventions.' } },
  { name: 'angular-crud', category: 'frontend', status: 'personal', description: { es: 'Genera módulos CRUD completos en Angular Standalone con Signals a partir de contratos o APIs, con validación y formularios.', en: 'Generates complete Angular standalone + Signals CRUD modules from contracts or APIs, with validation and forms.' } },
  { name: 'django-core', category: 'backend', status: 'personal', description: { es: 'Infraestructura base de Django + DRF: middleware, JWT, OpenAPI, permisos, paginación y enrutado multi-base de datos.', en: 'Base Django + DRF infrastructure: middleware, JWT, OpenAPI, permissions, pagination and multi-database routing.' } },
  { name: 'django-crud', category: 'backend', status: 'personal', description: { es: 'Genera módulos CRUD de negocio en Django + DRF a partir de modelos, diagramas, SQL o especificaciones Markdown.', en: 'Generates Django + DRF business CRUD modules from models, diagrams, SQL or Markdown specs.' } },
  { name: 'angular-auditoria', category: 'frontend', status: 'personal', description: { es: 'Audita proyectos Angular (Signals, OnPush) en busca de código muerto, fallas de reactividad y calidad de compilación.', en: 'Audits Angular projects (Signals, OnPush) for dead code, reactivity issues and production-build quality.' } },
  { name: 'django-auditoria', category: 'backend', status: 'personal', description: { es: 'Audita proyectos Django + DRF: código muerto, migraciones, seguridad JWT, endpoints huérfanos y pruebas automatizadas.', en: 'Audits Django + DRF projects: dead code, migrations, JWT security, orphan endpoints and automated tests.' } },
  { name: 'angular-build', category: 'devops', status: 'personal', description: { es: 'Compila el frontend Angular para producción (mínificación, tree-shaking, hashing y validación del artefacto).', en: 'Builds the Angular frontend for production (minification, tree-shaking, hashing and artifact checks).' } },
  { name: 'api-tester', category: 'fullstack', status: 'personal', description: { es: 'Prueba APIs (paginación, filtros, autenticación) y pantallas del frontend en segundo plano a partir de un enlace.', en: 'Background-tests APIs (pagination, filters, auth) and frontend screens from a given URL.' } },
  { name: 'code-optimizer', category: 'fullstack', status: 'personal', description: { es: 'Exige código mínimo y arquitectura limpia en Angular y Django, y orquesta el resto de mis skills del ecosistema.', en: 'Enforces minimal code and clean architecture in Angular and Django, and orchestrates the rest of my skill ecosystem.' } },
  { name: 'backend-audit', category: 'backend', status: 'personal', description: { es: 'Audita un backend completo: discrepancias, código muerto y deriva respecto a lo documentado.', en: 'Audits a full backend for discrepancies, dead code and drift from the documented contract.' } },
  { name: 'frontend-audit', category: 'frontend', status: 'personal', description: { es: 'Audita un frontend React: código muerto y coherencia interna y frente al contrato del backend.', en: 'Audits a React frontend for dead code and consistency with itself and the backend contract.' } },
  { name: 'react-components', category: 'frontend', status: 'personal', description: { es: 'Extrae y genera componentes React reutilizables, con TypeScript estricto y Tailwind CSS v4, a partir del código existente.', en: 'Extracts and generates reusable React components from existing code, with strict TypeScript and Tailwind CSS v4.' } },
  { name: 'django-maestro', category: 'backend', status: 'personal', description: { es: 'Genera guías y lecciones sobre el backend Django + DRF: arquitectura limpia, APIs REST y buenas prácticas.', en: 'Produces guides and lessons on the Django + DRF backend: clean architecture, REST APIs and good practices.' } },
  { name: 'nestjs-course-master', category: 'backend', status: 'personal', description: { es: 'Explica NestJS paso a paso en español, documenta el qué y el porqué, y luego genera código profesional.', en: 'Teaches NestJS step by step in Spanish, documents the what and why, then generates professional code.' } },
  { name: 'migracion-fullstack', category: 'fullstack', status: 'personal', description: { es: 'Orquesta migraciones hacia Django + DRF y Angular por fases, con inventario de entidades y contratos de API.', en: 'Orchestrates phased migrations to Django + DRF and Angular, with an entity inventory and API contracts.' } },
  { name: 'deploy-django-hetzner', category: 'devops', status: 'personal', description: { es: 'Despliega un backend Django + DRF en un VPS (Gunicorn, Nginx, MySQL y certificados) sin Docker.', en: 'Deploys a Django + DRF backend on a VPS (Gunicorn, Nginx, MySQL and certificates) without Docker.' } },
  { name: 'deploy-angular-hetzner', category: 'devops', status: 'personal', description: { es: 'Publica un frontend Angular en uno o varios sitios de un VPS con Nginx, releases atómicas y rollback.', en: 'Publishes an Angular frontend to one or more VPS sites with Nginx, atomic releases and rollback.' } },
  { name: 'deploy-apps-hetzner', category: 'devops', status: 'personal', description: { es: 'Compila y publica apps móvil (Capacitor), de escritorio (Tauri) y PWA para cada sitio.', en: 'Builds and ships mobile (Capacitor), desktop (Tauri) and PWA apps for each site.' } },
  { name: 'vps-fast-hetzner', category: 'devops', status: 'personal', description: { es: 'Operación del VPS de producción: aprovisionamiento, Nginx, backend y frontends por sitio.', en: 'Production VPS operations: provisioning, Nginx, backend and per-site frontends.' } },
  { name: 'fast-descargar-bd', category: 'devops', status: 'personal', description: { es: 'Descarga respaldos de bases de datos desde el VPS a una ruta local, con exportación remota y transferencia segura.', en: 'Downloads database backups from the VPS to a local path, with remote export and secure transfer.' } },
  { name: 'fast-mantenimiento', category: 'devops', status: 'personal', description: { es: 'Runbook de mantenimiento en producción: respaldo, ventana de servicio y arranque controlado.', en: 'Production maintenance runbook: backup, service window and controlled startup.' } },
  { name: 'fast-migracion-delta', category: 'data', status: 'personal', description: { es: 'Sincroniza y transforma scripts SQL incrementales desde un sistema legado hacia el esquema nuevo.', en: 'Syncs and transforms incremental SQL scripts from a legacy system into the new schema.' } },
  { name: 'proyecto-map', category: 'ai', status: 'personal', description: { es: 'Construye un mapa del proyecto (archivo → función → propósito) para responder consultas sin releer todo el código.', en: 'Builds a project map (file → function → purpose) so later questions can be answered without rereading the whole codebase.' } },
  { name: 'token-economy', category: 'ai', status: 'personal', description: { es: 'Reduce al mínimo los tokens de prompts, planes y código, sin perder corrección.', en: 'Minimizes tokens in prompts, plans and code without losing correctness.' } },
  { name: 'cita-workflow', category: 'ai', status: 'personal', description: { es: 'Flujo de trabajo por fases para un sistema de gestión de citas y expedientes, con estado y prompts guiados.', en: 'Phased workflow for an appointments and records system, with guided state and prompts.' } },
]

export const repoSkills: RepoSkill[] = [
  { name: 'django-clean-drf', source: 'agusabas/django-skills', category: 'backend', description: { es: 'Buenas prácticas de Django REST Framework y una API limpia y predecible.', en: 'Django REST Framework best practices for a clean, predictable API.' } },
  { name: 'django-celery-expert', source: 'agusabas/django-skills', category: 'backend', description: { es: 'Tareas asíncronas y periódicas con Celery en proyectos Django.', en: 'Async and periodic tasks with Celery in Django projects.' } },
  { name: 'refactordjango', source: 'agusabas/django-skills', category: 'backend', description: { es: 'Refactorización segura de código Django: modelos, vistas y servicios.', en: 'Safe Django refactoring for models, views and services.' } },
  { name: 'google-merchant-feed', source: 'agusabas/django-skills', category: 'backend', description: { es: 'Genera y valida feeds de productos para Google Merchant Center en Django.', en: 'Builds and validates Google Merchant Center product feeds in Django.' } },
  { name: 'django-patterns', source: 'affaan-m/ecc', category: 'backend', description: { es: 'Patrones de arquitectura Django, diseño de APIs con DRF, ORM, caché y middleware. Metadato de origen: ECC.', en: 'Django architecture patterns, DRF API design, ORM, caching and middleware. Origin metadata: ECC.' } },
  { name: 'nestjs-best-practices', source: 'kadajett/agent-nestjs-skills', category: 'backend', description: { es: 'Convenciones y prácticas recomendadas para aplicaciones NestJS.', en: 'Conventions and recommended practices for NestJS applications.' } },
  { name: 'nestjs-patterns', source: 'affaan-m/ecc', category: 'backend', description: { es: 'Patrones de módulos, servicios y APIs en NestJS.', en: 'Module, service and API patterns for NestJS.' } },
  { name: 'nestjs-doctor', source: 'RoloBits/nestjs-doctor', category: 'backend', description: { es: 'Diagnóstico de proyectos NestJS: calidad, convenciones y problemas frecuentes.', en: 'Diagnoses NestJS projects for quality, conventions and common issues.' } },
  { name: 'nestjs-boot-trace', source: 'RoloBits/nestjs-doctor', category: 'backend', description: { es: 'Traza el arranque de una app NestJS para localizar fallos de bootstrap.', en: 'Traces NestJS app bootstrap to pinpoint startup failures.' } },
  { name: 'nestjs-doctor-create-rule', source: 'RoloBits/nestjs-doctor', category: 'backend', description: { es: 'Crea reglas nuevas para el diagnóstico de NestJS Doctor.', en: 'Creates new rules for NestJS Doctor diagnostics.' } },
  { name: 'angular-developer', source: 'angular/skills', category: 'frontend', description: { es: 'Guía oficial de Angular: componentes, signals, formularios, DI, HTTP y enrutado.', en: 'Official Angular guidance: components, signals, forms, DI, HTTP and routing.' } },
  { name: 'angular-component', source: 'analogjs/angular-skills', category: 'frontend', description: { es: 'Componentes Angular standalone modernos con inputs/outputs basados en signals.', en: 'Modern Angular standalone components with signal-based inputs and outputs.' } },
  { name: 'angular-signals', source: 'analogjs/angular-skills', category: 'frontend', description: { es: 'Reactividad con signals, computed y effects en Angular.', en: 'Angular reactivity with signals, computed values and effects.' } },
  { name: 'angular-di', source: 'analogjs/angular-skills', category: 'frontend', description: { es: 'Inyección de dependencias en Angular: inject(), tokens y providers.', en: 'Angular dependency injection: inject(), tokens and providers.' } },
  { name: 'angular-directives', source: 'analogjs/angular-skills', category: 'frontend', description: { es: 'Directivas de atributo, estructurales y de host en Angular.', en: 'Angular attribute, structural and host directives.' } },
  { name: 'angular-http', source: 'analogjs/angular-skills', category: 'frontend', description: { es: 'Comunicación HTTP en Angular: clientes, recursos e interceptores.', en: 'Angular HTTP: clients, resources and interceptors.' } },
  { name: 'angular-routing', source: 'analogjs/angular-skills', category: 'frontend', description: { es: 'Enrutado de Angular: rutas, guards y lazy loading.', en: 'Angular routing: routes, guards and lazy loading.' } },
  { name: 'angular-tooling', source: 'analogjs/angular-skills', category: 'frontend', description: { es: 'Herramientas y flujo de trabajo del CLI y el ecosistema Angular.', en: 'Angular CLI and ecosystem tooling and workflow.' } },
  { name: 'react-doctor', source: 'millionco/react-doctor', category: 'frontend', description: { es: 'Revisa componentes React en busca de anti-patrones y problemas de rendimiento.', en: 'Reviews React components for anti-patterns and performance issues.' } },
  { name: 'vercel-react-best-practices', source: 'vercel-labs/agent-skills', category: 'frontend', description: { es: 'Prácticas de rendimiento de React (y Next.js) publicadas por Vercel Engineering.', en: 'React (and Next.js) performance practices from Vercel Engineering.' } },
  { name: 'react-patterns', source: 'affaan-m/ecc', category: 'frontend', description: { es: 'Patrones de composición, estado y hooks en React.', en: 'React composition, state and hooks patterns.' } },
  { name: 'react-testing', source: 'affaan-m/ecc', category: 'frontend', description: { es: 'Pruebas de componentes y flujos en React.', en: 'Component and flow testing in React.' } },
  { name: 'react-pdf', source: 'vercel-labs/json-render', category: 'frontend', description: { es: 'Generación de documentos PDF en React.', en: 'Generating PDF documents in React.' } },
  { name: 'tailwind-design-system', source: 'wshobson/agents', category: 'frontend', description: { es: 'Sistemas de diseño con Tailwind CSS: tokens, tipografía y componentes.', en: 'Tailwind CSS design systems: tokens, typography and components.' } },
  { name: 'tailwindcss-advanced-layouts', source: 'josiahsiegel/claude-plugin-marketplace', category: 'frontend', description: { es: 'Layouts avanzados con Flexbox, Grid y utilidades de Tailwind.', en: 'Advanced Flexbox, Grid and Tailwind utility layouts.' } },
  { name: 'tailwindcss-animations', source: 'josiahsiegel/claude-plugin-marketplace', category: 'frontend', description: { es: 'Animaciones y transiciones con Tailwind CSS.', en: 'Animations and transitions with Tailwind CSS.' } },
  { name: 'tailwindcss-mobile-first', source: 'josiahsiegel/claude-plugin-marketplace', category: 'frontend', description: { es: 'Diseño mobile-first y puntos de ruptura con Tailwind CSS.', en: 'Mobile-first design and breakpoints with Tailwind CSS.' } },
  { name: 'frontend-design', source: 'anthropics/skills', category: 'frontend', description: { es: 'Diseño de interfaces frontend con criterio visual y de interacción.', en: 'Frontend interface design with visual and interaction judgment.' } },
  { name: 'interface-design', source: 'dammyjay93/interface-design', category: 'frontend', description: { es: 'Diseño de interfaces y sistemas de UI.', en: 'Interface and UI system design.' } },
  { name: 'accessibility-a11y', source: 'mindrally/skills', category: 'frontend', description: { es: 'Accesibilidad web según pautas WCAG para interfaces inclusivas.', en: 'Web accessibility following WCAG guidelines for inclusive interfaces.' } },
  { name: 'internationalization-i18n', source: 'mindrally/skills', category: 'frontend', description: { es: 'Internacionalización de interfaces: idiomas, formatos y copys.', en: 'Interface internationalization: languages, formats and copy.' } },
  { name: 'motion-framer', source: 'freshtechbro/claudedesignskills', category: 'frontend', description: { es: 'Motion e interactividad con Framer Motion.', en: 'Motion and interaction with Framer Motion.' } },
  { name: 'modern-javascript', source: 'ccheney/robust-skills', category: 'frontend', description: { es: 'JavaScript moderno: módulos, asincronía y APIs actuales.', en: 'Modern JavaScript: modules, async patterns and current APIs.' } },
  { name: 'typescript-best-practices', source: '0xbigboss/claude-code', category: 'frontend', description: { es: 'Buenas prácticas de TypeScript al leer y escribir código tipado.', en: 'TypeScript best practices when reading and writing typed code.' } },
  { name: 'prompt-engineering-patterns', source: 'wshobson/agents', category: 'ai', description: { es: 'Patrones de ingeniería de prompts para agentes y aplicaciones LLM.', en: 'Prompt-engineering patterns for agents and LLM applications.' } },
  { name: 'enhance-prompt', source: 'google-labs-code/stitch-skills', category: 'ai', description: { es: 'Mejora y clarifica prompts para obtener mejores resultados del modelo.', en: 'Improves and clarifies prompts to get better model results.' } },
  { name: 'find-skills', source: 'vercel-labs/skills', category: 'ai', description: { es: 'Descubre e instala skills de agentes desde el ecosistema público.', en: 'Discovers and installs agent skills from the public ecosystem.' } },
  { name: 'deploy-to-vercel', source: 'vercel-labs/agent-skills', category: 'devops', description: { es: 'Despliegue de aplicaciones en Vercel.', en: 'Deploying applications to Vercel.' } },
  { name: 'pwa-development', source: 'alinaqi/maggy', category: 'devops', description: { es: 'Desarrollo de aplicaciones web progresivas (PWA): manifest, service worker y offline.', en: 'Progressive web app development: manifest, service worker and offline support.' } },
  { name: 'git-commit', source: 'github/awesome-copilot', category: 'devops', description: { es: 'Redacta mensajes de commit claros y consistentes.', en: 'Writes clear, consistent Git commit messages.' } },
  { name: 'documentation-writer', source: 'github/awesome-copilot', category: 'ai', description: { es: 'Redacta documentación técnica clara: README, guías y referencias.', en: 'Writes clear technical documentation: READMEs, guides and references.' } },
]

export const unknownSkills: UnknownSkill[] = [
  { name: 'nestjs', category: 'backend', description: { es: 'Fundamentos de NestJS: CLI, módulos y errores habituales. Parece un paquete externo; no figura con fuente en un lock.', en: 'NestJS basics: CLI, modules and common pitfalls. Looks like an upstream pack; not listed with a source in a lock file.' } },
  { name: 'nestjs-auth', category: 'backend', description: { es: 'Autenticación y autorización en NestJS (sesiones, tokens y políticas). Sin fuente confirmada en un lock.', en: 'NestJS authentication and authorization (sessions, tokens and policies). No confirmed lock-file source.' } },
  { name: 'nestjs-data', category: 'backend', description: { es: 'Persistencia en NestJS (ORM, migraciones y transacciones). Sin fuente confirmada en un lock.', en: 'NestJS persistence (ORM, migrations and transactions). No confirmed lock-file source.' } },
  { name: 'nestjs-feature', category: 'backend', description: { es: 'Módulos, controladores, validación y endpoints HTTP en NestJS. Sin fuente confirmada en un lock.', en: 'NestJS modules, controllers, validation and HTTP endpoints. No confirmed lock-file source.' } },
  { name: 'nestjs-production', category: 'backend', description: { es: 'Preparación de una app NestJS para producción: logs, salud, límites y OpenAPI. Sin fuente confirmada en un lock.', en: 'Production setup for a NestJS app: logs, health, rate limits and OpenAPI. No confirmed lock-file source.' } },
  { name: 'nestjs-testing', category: 'backend', description: { es: 'Pruebas unitarias y e2e en NestJS. Sin fuente confirmada en un lock.', en: 'Unit and end-to-end tests in NestJS. No confirmed lock-file source.' } },
  { name: 'entity-relationship-modeling', category: 'data', description: { es: 'Modelado entidad-relación, normalización y paso a SQL. La uso de forma global; no aparece con fuente en un lock.', en: 'Entity-relationship modeling, normalization and mapping to SQL. Installed globally; no source in a lock file.' } },
]

export const skillCounts = {
  custom: customSkills.length,
  repo: repoSkills.length,
  unknown: unknownSkills.length,
  total: customSkills.length + repoSkills.length + unknownSkills.length,
}

export const skillCategories: SkillCategory[] = ['backend', 'frontend', 'fullstack', 'ai', 'devops', 'data']
