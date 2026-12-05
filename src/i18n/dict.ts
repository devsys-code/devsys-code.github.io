const es = {
  nav: { about: 'Sobre mí', skills: 'Habilidades', projects: 'Proyectos', ai: 'IA', experience: 'Experiencia', education: 'Formación', cv: 'CV', contact: 'Contacto' },
  ui: {
    theme: 'Cambiar tema', light: 'Claro', dark: 'Oscuro', system: 'Sistema', language: 'Seleccionar idioma',
    docTitle: 'DevSys Code · Derlys Alvarado — Full Stack + IA',
    menu: 'Abrir menú', close: 'Cerrar menú', skipToContent: 'Saltar al contenido',
  },
  hero: {
    hello: 'Hola, soy',
    role: 'Desarrollador Web Full Stack + IA',
    summary: 'Analista de Sistemas egresado de la UCLA. Construyo aplicaciones web de punta a punta con Django, NestJS y FastAPI en el backend y React, Vue y Angular en el frontend, potenciadas con agentes de IA y automatizaciones con n8n.',
    ctaProjects: 'Ver proyectos', ctaCv: 'Descargar CV', ctaContact: 'Contáctame',
    location: 'Villa de Cura, Aragua, Venezuela', available: 'Disponible para proyectos',
  },
  about: {
    kicker: 'Sobre mí', title: 'Código limpio, sistemas reales',
    p1: 'Soy Analista de Sistemas, título obtenido en la Universidad Centroccidental Lisandro Alvarado (UCLA). Me dedico al desarrollo web full stack: diseño la base de datos, construyo la API y entrego interfaces cuidadas y responsivas.',
    p2: 'Trabajo con agentes de IA como parte de mi flujo diario: uso skills de repositorios públicos, creo mis propias skills y aplico ingeniería de prompts para generar código consistente y profesional. También automatizo procesos de negocio con n8n.',
    highlights: ['Backend en Python y Node.js', 'Frontend con TypeScript', 'Arquitecturas SaaS multi-tenant', 'Agentes de IA y n8n'],
  },
  skills: { kicker: 'Habilidades', title: 'Stack tecnológico', backend: 'Backend', frontend: 'Frontend', ai: 'IA y automatización', tools: 'Datos y herramientas' },
  projects: {
    kicker: 'Proyectos', title: 'Trabajo destacado',
    private: 'Privado', publicTemplate: 'Plantilla pública', soon: 'Próximamente en GitHub', privateNote: 'Código privado · disponible bajo solicitud',
    status: 'Estado', stack: 'Stack', features: 'Funcionalidades',
  },
  ai: {
    kicker: 'Skills de IA', title: 'Cómo trabajo con agentes de IA',
    intro: 'Combino tres piezas: skills de repositorios de la comunidad, skills propias diseñadas para mi arquitectura y prompts bien estructurados.',
    custom: 'Skills propias', customDesc: 'Generadores de CRUD creados por mí para mis plantillas SaaS. Se publicarán en GitHub cuando estén listas.',
    repo: 'Skills de repositorios', repoDesc: 'Skills de la comunidad que instalo y versiono con skills-lock.json en cada proyecto.',
    prompts: 'Ingeniería de prompts', promptsDesc: 'Prompts por fases con contexto, estructura de carpetas y criterios de verificación (compilar y lint) para que el agente entregue código listo para revisión.',
    inDev: 'En desarrollo', source: 'Fuente', usedIn: 'Usada en',
  },
  experience: { kicker: 'Experiencia', title: 'Ocupaciones', present: 'Actualidad' },
  education: { kicker: 'Formación', title: 'Educación', degree: 'Analista de Sistemas', note: 'Título universitario' },
  cv: { kicker: 'Currículo', title: 'Currículo vitae', download: 'Descargar CV (PDF)', hint: 'Se abrirá el diálogo de impresión: elige «Guardar como PDF».', profile: 'Perfil', contact: 'Contacto', skills: 'Habilidades', experience: 'Experiencia', education: 'Formación', projects: 'Proyectos', ai: 'IA y automatización', languages: 'Idiomas', langEs: 'Español (nativo)' },
  contact: { kicker: 'Contacto', title: '¿Trabajamos juntos?', text: 'Escríbeme por correo o WhatsApp y conversemos sobre tu proyecto.', email: 'Correo', phone: 'Teléfono', whatsapp: 'WhatsApp', location: 'Ubicación', web: 'Sitio web', send: 'Enviar correo', chat: 'Escribir por WhatsApp' },
  footer: { rights: 'Todos los derechos reservados.', built: 'Hecho con React, TypeScript y Tailwind CSS.' },
}

export type Dict = typeof es

const en: Dict = {
  nav: { about: 'About', skills: 'Skills', projects: 'Projects', ai: 'AI', experience: 'Experience', education: 'Education', cv: 'Resume', contact: 'Contact' },
  ui: {
    theme: 'Toggle theme', light: 'Light', dark: 'Dark', system: 'System', language: 'Select language',
    docTitle: 'DevSys Code · Derlys Alvarado — Full Stack + AI',
    menu: 'Open menu', close: 'Close menu', skipToContent: 'Skip to content',
  },
  hero: {
    hello: "Hi, I'm",
    role: 'Full Stack Web Developer + AI',
    summary: 'Systems Analyst graduated from UCLA. I build end-to-end web applications with Django, NestJS and FastAPI on the backend and React, Vue and Angular on the frontend, powered by AI agents and n8n automations.',
    ctaProjects: 'View projects', ctaCv: 'Download resume', ctaContact: 'Contact me',
    location: 'Villa de Cura, Aragua, Venezuela', available: 'Available for projects',
  },
  about: {
    kicker: 'About me', title: 'Clean code, real systems',
    p1: 'I am a Systems Analyst, a degree I earned at Universidad Centroccidental Lisandro Alvarado (UCLA). I work as a full stack web developer: I design the database, build the API and ship polished, responsive interfaces.',
    p2: 'AI agents are part of my daily workflow: I use skills from public repositories, write my own custom skills and apply prompt engineering to generate consistent, professional code. I also automate business processes with n8n.',
    highlights: ['Python & Node.js backend', 'TypeScript frontend', 'Multi-tenant SaaS architectures', 'AI agents & n8n'],
  },
  skills: { kicker: 'Skills', title: 'Tech stack', backend: 'Backend', frontend: 'Frontend', ai: 'AI & automation', tools: 'Data & tools' },
  projects: {
    kicker: 'Projects', title: 'Featured work',
    private: 'Private', publicTemplate: 'Public template', soon: 'Coming soon to GitHub', privateNote: 'Private code · available on request',
    status: 'Status', stack: 'Stack', features: 'Features',
  },
  ai: {
    kicker: 'AI skills', title: 'How I work with AI agents',
    intro: 'I combine three pieces: community skills from repositories, my own skills designed for my architecture, and well-structured prompts.',
    custom: 'Custom skills', customDesc: 'CRUD generators I built for my SaaS templates. They will be published on GitHub once ready.',
    repo: 'Repository skills', repoDesc: 'Community skills I install and pin with skills-lock.json in every project.',
    prompts: 'Prompt engineering', promptsDesc: 'Phased prompts with context, folder structure and verification criteria (build and lint) so the agent delivers review-ready code.',
    inDev: 'In development', source: 'Source', usedIn: 'Used in',
  },
  experience: { kicker: 'Experience', title: 'Occupations', present: 'Present' },
  education: { kicker: 'Education', title: 'Education', degree: 'Systems Analyst', note: 'University degree' },
  cv: { kicker: 'Resume', title: 'Curriculum vitae', download: 'Download resume (PDF)', hint: 'The print dialog will open: choose “Save as PDF”.', profile: 'Profile', contact: 'Contact', skills: 'Skills', experience: 'Experience', education: 'Education', projects: 'Projects', ai: 'AI & automation', languages: 'Languages', langEs: 'Spanish (native)' },
  contact: { kicker: 'Contact', title: "Let's work together", text: "Send me an email or a WhatsApp message and let's talk about your project.", email: 'Email', phone: 'Phone', whatsapp: 'WhatsApp', location: 'Location', web: 'Website', send: 'Send email', chat: 'Chat on WhatsApp' },
  footer: { rights: 'All rights reserved.', built: 'Built with React, TypeScript and Tailwind CSS.' },
}

export const dict = { es, en }
