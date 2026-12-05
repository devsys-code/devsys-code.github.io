# DevSys Code · Portafolio de Daniel Alvarado

Sitio profesional de **DevSys Code**, el portafolio y currículo de **Daniel Alvarado** (Derlys Daniel Alvarado Mendoza), Analista de Sistemas (UCLA) y Desarrollador Web Full Stack + IA.

Sitio: https://devsys-code.github.io/

## Características

- React 19 + TypeScript + Vite + Tailwind CSS v4
- Tema claro / oscuro / sistema (se guarda en `localStorage`, sin parpadeo al cargar)
- Internacionalización español (por defecto) e inglés
- CV elegante integrado; **Descargar CV** abre la impresión con estilos A4 (elige «Guardar como PDF»)
- Mobile-first, accesible (skip link, `aria-*`, `prefers-reduced-motion`)

## Scripts

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # compila a dist/
npm run preview   # sirve dist/ en http://localhost:4173
npm run lint      # oxlint
```

## Estructura

```
src/
  components/   Header, Hero, Sections (sobre mí, habilidades, proyectos, IA, experiencia, formación), Cv, Contact
  data/         profile.ts  ← todos los datos (bilingües) del portafolio y del CV
  i18n/         I18nProvider + dict.ts (textos ES/EN)
  theme/        ThemeProvider (claro/oscuro/sistema)
public/assets/  foto.jpg, foto-avatar.jpg
.agents/skills/ skills de agentes (ver skills-lock.json)
```

Para editar contenido, cambia `src/data/profile.ts` y `src/i18n/dict.ts`.

## Despliegue en GitHub Pages

Repositorio `devsys-code/devsys-code.github.io` (sitio de usuario, `base: '/'`).

1. Sube este proyecto a la rama `main` del repositorio.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` compila y publica en cada push a `main`.

## Skills de IA usadas

Las skills viven en `.agents/skills/` y se versionan con `skills-lock.json`
(tailwind-design-system, tailwindcss-mobile-first, tailwindcss-animations, tailwindcss-advanced-layouts,
vercel-react-best-practices, react-doctor, nestjs-best-practices, prompt-engineering-patterns).
