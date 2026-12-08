# AGENTS.md — Portafolio (devsys-code.github.io)

- Stack: React 19 + TypeScript + Vite + Tailwind CSS v4 (`@tailwindcss/vite`, tema en `src/index.css` con `@theme`).
- Contenido: todo en `src/data/profile.ts` (bilingüe `{ es, en }`) y textos de interfaz en `src/i18n/dict.ts`. No inventar métricas ni datos.
- Modo oscuro por clase `.dark` en `<html>` (`@custom-variant dark`).
- Todo lo que no sea el CV lleva la clase `no-print`; el CV (`#cv`) es lo único que se imprime.
- Proyectos privados (PROJ_FAST) nunca llevan enlace al código.
- Funciones flecha en componentes y helpers.
- Skills: `.agents/skills/` (tailwind-design-system, tailwindcss-mobile-first, tailwindcss-animations, vercel-react-best-practices, react-doctor, deploy-portfolio).
- Verificación tras cambios: `npm run lint` y `npm run build`.
