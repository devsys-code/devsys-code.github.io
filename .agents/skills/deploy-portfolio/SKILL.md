---
name: deploy-portfolio
description: >-
  Verifica, hace commit y sube (push) los cambios del portafolio a GitHub para
  desplegar automáticamente en https://devsys-code.github.io/. Usar siempre que
  el usuario haga cambios en el portafolio o mencione commit, push, publicar,
  subir a GitHub o actualizar devsys-code.github.io.
---

# Deploy Portfolio (`devsys-code.github.io`)

El repositorio `https://github.com/devsys-code/devsys-code.github.io` despliega automáticamente en `https://devsys-code.github.io/` mediante `.github/workflows/deploy.yml` cada vez que se hace push a la rama `main`.

Un `git commit` local **no** actualiza el sitio en producción: siempre es necesario hacer `git push origin main` (salvo que el usuario indique explícitamente no subirlo).

## Pasos

1. **Verificar código y build**:
   Ejecutar en la raíz del proyecto:
   ```powershell
   npm run lint; if ($?) { npm run build }
   ```
   Asegurarse de que `oxlint` (0 errores/advertencias), `tsc -b` y `vite build` pasen sin fallos.

2. **Revisar estado de Git**:
   ```powershell
   git status -s
   ```
   Confirmar que solo estén modificados los archivos esperados y no existan archivos temporales o sensibles.

3. **Hacer commit (Conventional Commits)**:
   ```powershell
   git add <archivos>
   git commit -m "<tipo>(<alcance>): <descripción breve>"
   ```

4. **Subir a GitHub (`origin main`)**:
   ```powershell
   git push origin main
   ```
   Esto dispara el workflow `Deploy to GitHub Pages` (`.github/workflows/deploy.yml`), que compila `dist/` y publica en `https://devsys-code.github.io/`.

5. **Validación**:
   Confirmar con `git status -sb` que la rama local esté sincronizada con `origin/main` (sin commits pendientes por subir).
