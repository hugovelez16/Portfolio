# Fuente única del CV (ciclo 1): plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `content/cv.yaml` como fuente única de la web, de los PDF del CV (ES/EN) generados en el build y de una guía para LinkedIn.

**Architecture:** El YAML se valida con zod y se lee con `fs` desde server components y scripts `tsx`. La home pasa a recibir los datos como props. Una ruta estática `/cv/[lang]` se imprime a PDF con Playwright después de `next build`. La CI corre en la imagen oficial de Playwright y sigue desplegando `out/` por FTPS a Plesk.

**Tech Stack:** Next.js 14 (App Router, `output: "export"`), TypeScript, Tailwind, zod, yaml, Playwright, pdf-lib, tsx, `node:test`.

**Spec:** `docs/superpowers/specs/2026-11-28-cv-fuente-unica-design.md`

## Global Constraints

- Rama `feat/cv-fuente-unica`. Commits en español, Conventional Commits, sin coautores ni menciones a IA.
- Sin emojis en código, comentarios, logs ni nombres de pasos de CI. Logs de scripts con prefijos `[INFO]`, `[WARNING]`, `[ERROR]`, `OK`.
- Contenido migrado tal cual desde `lib/i18n/es.ts`, `lib/i18n/en.ts`, `app/page.tsx` y los PDF actuales. Solo se corrigen erratas evidentes ("onfiguración" pasa a "Configuración").
- El teléfono (`meta.phone`) nunca aparece en HTML de la web; solo en `/cv/*` y en los PDF.
- Nombres de salida fijos: `out/assets/CV_Hugo_Velez.pdf` (ES) y `out/assets/CV_Hugo_Velez_EN.pdf` (EN).
- PDF: A4, 2 páginas como máximo, rojo de marca `#E63946` solo en títulos de sección y separadores.
- La versión de `playwright` en `package.json` es exacta (sin `^`) e idéntica a la de la imagen `mcr.microsoft.com/playwright:v<versión>-noble` en CI y en `cv:pdf:docker`.
- Límites de LinkedIn: titular 220, Acerca de 2600, descripción de experiencia 2000 caracteres. Si se superan, solo se avisa.
- Tests con `node:test` ejecutados con `tsx` (`npm test`). No se añade otro framework.

## Review Focus

1. **Elemento con `show: [web]` sin campo `web`**: la web debe mostrar sus `bullets` en lugar de una tarjeta vacía. El test está en la Tarea 1 (`webText`).
2. **YAML con texto que contiene `:` o comillas** (p. ej. `Rol: Network Architect`): si no se entrecomilla, el error debe señalar la línea o el campo, no lanzar un stack ilegible. El test está en la Tarea 1 (`loadCv` con YAML roto).
3. **Teléfono filtrado a la web**: el build no debe contener el teléfono en ninguna página fuera de `out/cv/`. La comprobación está en la Tarea 3, paso de verificación.
4. **CV que crece a 3 páginas** tras el ciclo 2: el build debe fallar con `[ERROR]` claro. El test está en la Tarea 5 (`assertMaxPages`).
5. **Botón "Curriculum PDF" en `npm run dev`** sin build previo: da 404, y eso es aceptable y está documentado. Lo que no puede romperse es el build de producción. Se verifica en la Tarea 8 con `out/assets/` tras el build.

---

### Tarea 1: Librería `lib/cv` (esquema, carga, localización)

**Files:**
- Create: `lib/cv/schema.ts`, `lib/cv/load.ts`, `lib/cv/localize.ts`
- Create: `lib/cv/__tests__/cv.test.ts`, `lib/cv/__tests__/fixtures/valid.yaml`, `lib/cv/__tests__/fixtures/missing-en.yaml`, `lib/cv/__tests__/fixtures/broken.yaml`
- Modify: `package.json` (deps `zod`, `yaml`; devDeps `tsx`; script `"test": "tsx --test \"**/__tests__/*.test.ts\""` (el glob lo expande el test runner de Node 22, que excluye `node_modules`))

**Interfaces:**
- Produces:
  - `type Lang = 'es' | 'en'`, `type Target = 'web' | 'cv' | 'linkedin'`, `type L = { es: string; en: string }`
  - `CvSchema` (zod) y `type Cv = z.infer<typeof CvSchema>`, con la estructura de la sección 1 del spec: `meta`, `headline`, `summary { paragraphs: L[]; highlight?: L }`, `skills[] { id, label: L, items: string[], show }`, `languages[] { name: L, level: L, show }`, `experience[] { id, title: L, company: string, role?: L, dates: L, bullets: L[], web?: L, show }`, `projects[] { id, name: L, role?: L, href?: string, bullets: L[], web?: L, show }`, `education[] { id, degree: L, institution: L, focus?: L, dates: L, show }`, `certifications[] { id, name: string, issuer: string, date: L, credentialUrl?: string, bullets: L[], web?: L, show }`.
  - `loadCv(path?: string): Cv`. Por defecto lee `content/cv.yaml` desde `process.cwd()`. Si falla, lanza `Error` con el mensaje `[ERROR] content/cv.yaml: <ruta.del.campo>: <mensaje>` (una línea por issue) o, si el error es de parseo YAML, `[ERROR] content/cv.yaml línea <n>: <mensaje>`.
  - `t(value: L, lang: Lang): string`
  - `visible<T extends { show: Target[] }>(items: T[], target: Target): T[]`
  - `webText(item: { web?: L; bullets: L[] }, lang: Lang): string`: devuelve `web` y, si no existe, los bullets unidos con un espacio.

- [ ] **Paso 1: escribir los tests que fallan** en `lib/cv/__tests__/cv.test.ts`:
  - `loadCv(fixtures/valid.yaml)` devuelve un objeto con `meta.name === 'Hugo Vélez Gutiérrez'`.
  - `loadCv(fixtures/missing-en.yaml)` (con `experience[0].bullets[0]` sin `en`) lanza un error cuyo mensaje contiene `experience.0.bullets.0.en`.
  - `loadCv(fixtures/broken.yaml)` (con `role: Rol: Network Architect` sin comillas en un mapping) lanza un error cuyo mensaje contiene `línea`.
  - `visible([{show:['web']},{show:['cv','web']}], 'cv')` tiene longitud 1.
  - `webText({ bullets: [{es:'a',en:'A'},{es:'b',en:'B'}] }, 'en') === 'A B'` y `webText({ web:{es:'w',en:'W'}, bullets: [] }, 'es') === 'w'`.
  - El esquema rechaza `show: []` y `show: ['print']`.
- [ ] **Paso 2: ejecutar** `npm test`. Resultado esperado: FAIL por módulos inexistentes.
- [ ] **Paso 3: implementar** `schema.ts`, `load.ts` (`yaml.parse` con `prettyErrors`, y `CvSchema.safeParse` con formateo de `issues[].path.join('.')`) y `localize.ts`. `load.ts` importa `node:fs` y no se usa en componentes cliente.
- [ ] **Paso 4: ejecutar** `npm test`. Resultado esperado: todos los tests PASS.
- [ ] **Paso 5: commit** `feat(cv): añade esquema, carga y localización del contenido del CV`

### Tarea 2: Migrar el contenido actual a `content/cv.yaml`

**Files:**
- Create: `content/cv.yaml`
- Create: `lib/cv/__tests__/content.test.ts`

**Interfaces:**
- Consumes: `loadCv`, `visible` (Tarea 1).

Fuentes, en orden de prioridad:
- Textos del CV (`bullets`, `summary.paragraphs`, skills del CV, idiomas): `public/assets/CV_Hugo_Velez.pdf` (ES) y `public/assets/CV_Hugo_Velez_EN.pdf` (EN).
- Textos de la web (`web`, items de skills de la web, `headline`, URLs de Credly, títulos de las tarjetas de proyecto): `lib/i18n/es.ts`, `lib/i18n/en.ts` y `app/page.tsx`.
- Cuando las skills de web y CV difieren (son listas distintas), se crean dos entradas por categoría con el mismo `label`: una con `show: [web]` (los tags de `page.tsx`) y otra con `show: [cv, linkedin]` (la línea del PDF). Los ids son `infrastructure-web` e `infrastructure-cv`, y así con cada categoría.
- `meta.phone`: el del PDF actual. `headline`: el de `es.ts`/`en.ts` (`hero.subtitle`, ya sin "Network Automation & AI").

- [ ] **Paso 1: escribir el test** `content.test.ts`: `loadCv()` no lanza. Cada `experience` y `project` con `cv` en `show` tiene al menos 1 bullet. Hay 3 `experience`, 2 `projects`, 2 `certifications` y 1 o más `education` con `show` que incluye `web`. Ningún texto contiene `onfiguración` sin la "C" inicial.
- [ ] **Paso 2: ejecutar** `npm test`. Resultado esperado: FAIL (no existe el fichero).
- [ ] **Paso 3: escribir** `content/cv.yaml` con todo el contenido ES y EN. Cualquier valor que contenga `: ` va entrecomillado.
- [ ] **Paso 4: ejecutar** `npm test`. Resultado esperado: PASS.
- [ ] **Paso 5: commit** `feat(cv): migra el contenido actual a content/cv.yaml`

### Tarea 3: La web lee del YAML (route groups y `HomeClient`)

**Files:**
- Modify: `app/layout.tsx` (solo html/body/Inter; se quitan `Providers` y `LanguageToggle`)
- Create: `app/(site)/layout.tsx` (`Providers` y `LanguageToggle`)
- Move: `app/page.tsx` a `components/home/home-client.tsx` (componente `HomeClient({ cv }: { cv: Cv })`, `'use client'`)
- Create: `app/(site)/page.tsx` (server: `const cv = loadCv(); return <HomeClient cv={cv} />`)
- Move: `app/proyectos/` a `app/(site)/proyectos/`
- Modify: `lib/i18n/types.ts`, `lib/i18n/es.ts`, `lib/i18n/en.ts`

**Interfaces:**
- Consumes: `Cv`, `loadCv`, `t`, `visible`, `webText` (Tarea 1). `HomeClient` importa solo tipos y `localize.ts`, nunca `load.ts`.
- Produces: el diccionario `home` queda reducido a etiquetas de interfaz: `hero.{cvButton, contactButton}`, `about.title`, `education.{title, certification, issued, viewCredential}`, `projects.{title, cta}`, `experience.title`, `contact.{title, subtitle, button}` y `footer`. Los bloques `server`, `vesotel` y `modal` no cambian.

Correspondencia en `HomeClient`: el hero subtitle sale de `headline`; about de `summary.paragraphs`, con `summary.highlight` en `<strong>` mediante el mismo `replace` actual; las tres tarjetas de skills de `visible(skills,'web')`; la formación de `visible(education,'web')`; las certificaciones de `visible(certifications,'web')` con `date` como texto de "issued" y la nota a partir de los bullets; los proyectos de `visible(projects,'web')` con `href` y `webText`; la experiencia de `visible(experience,'web')` con `webText`; GitHub, LinkedIn y email de `meta`. Se conservan los iconos actuales asignándolos por `id`.

- [ ] **Paso 1: implementar** los movimientos y `HomeClient` conservando clases, animaciones y estructura.
- [ ] **Paso 2: recortar** las claves de contenido de `types.ts`, `es.ts` y `en.ts` y dejar compilar a TypeScript para localizar usos huérfanos.
- [ ] **Paso 3: verificar** con `npm run lint && npx next build`. Resultado esperado: sin errores; existen `out/index.html` y `out/proyectos/server/index.html`.
- [ ] **Paso 4: verificar que el teléfono no está en la web**: `grep -rl "<dígitos del teléfono sin espacios y con espacios>" out --include=*.html --include=*.txt | grep -v '^out/cv/'` no devuelve nada.
- [ ] **Paso 5: verificar visualmente** con `npx serve out` (o `python3 -m http.server -d out`): la home en ES y EN muestra los mismos textos que `main`, sección por sección.
- [ ] **Paso 6: commit** `refactor(web): lee el contenido de la home desde content/cv.yaml`

### Tarea 4: Ruta `/cv/[lang]` imprimible

**Files:**
- Create: `app/cv/[lang]/page.tsx`, `app/cv/[lang]/layout.tsx` (sin Providers, con import de `../cv.css`), `app/cv/cv.css`, `lib/cv/labels.ts`
- Create: `public/images/cv/photo.jpg`

**Interfaces:**
- Consumes: `loadCv`, `t`, `visible` (Tarea 1).
- Produces: las páginas estáticas `out/cv/es/index.html` y `out/cv/en/index.html`. El contenedor raíz lleva `data-cv-ready` para el script del PDF. `cvLabels: Record<Lang, { summary; skills; languages; projects; experience; education; role }>` en `labels.ts` (ES: "Perfil profesional", "Habilidades técnicas", "Idiomas", "Proyectos destacados (Hands-on Experience)", "Trayectoria profesional (Transferable Skills)", "Formación académica", "Rol"; EN: los equivalentes del PDF EN actual).

- [ ] **Paso 1: extraer la foto** con `pdfimages -j public/assets/CV_Hugo_Velez.pdf <scratchpad>/img` y copiar la imagen del retrato a `public/images/cv/photo.jpg`. Si su lado corto mide menos de 300 px, se anota en la tarea que hay que pedir el original al usuario y se sigue con esta.
- [ ] **Paso 2: implementar** la página: `generateStaticParams = () => [{lang:'es'},{lang:'en'}]`, `dynamicParams = false` y `metadata.robots = { index: false, follow: false }`. Maquetación y orden según la sección 3 del spec, con enlaces como texto (`hugovelez.vesotel.com`, `LinkedIn`, `GitHub`) y el teléfono desde `meta.phone`.
- [ ] **Paso 3: implementar** `cv.css`: `@page { size: A4; margin: 14mm 16mm; }`, `print-color-adjust: exact`, `break-inside: avoid` por entrada, tamaños en `pt` (cuerpo 10pt, títulos de sección 12pt en `#E63946` con borde inferior del mismo color).
- [ ] **Paso 4: verificar** con `npx next build` y `python3 -m http.server -d out 8080`, abrir `/cv/es/` y `/cv/en/` y usar la vista previa de impresión del navegador: 2 páginas o menos, sin selector de idioma y con la foto visible.
- [ ] **Paso 5: commit** `feat(cv): añade la ruta /cv imprimible en ES y EN`

### Tarea 5: Generación del PDF en el build

**Files:**
- Create: `scripts/generate-cv-pdf.ts`, `scripts/lib/static-server.ts`, `scripts/lib/pdf-checks.ts`, `scripts/__tests__/pdf-checks.test.ts`
- Modify: `package.json` (devDeps `playwright` con versión exacta y `pdf-lib`; scripts `build`, `cv:pdf`, `cv:pdf:docker`), `.gitignore`
- Delete: `public/assets/CV_Hugo_Velez.pdf`, `public/assets/CV_Hugo_Velez_EN.pdf`

**Interfaces:**
- Consumes: `loadCv` (Tarea 1); las páginas `out/cv/<lang>/index.html` con `[data-cv-ready]` (Tarea 4).
- Produces:
  - `startStaticServer(root: string): Promise<{ url: string; close(): Promise<void> }>`: sirve en `127.0.0.1:0`, resuelve `/ruta/` a `ruta/index.html` y asigna los content-type de html, css, js, woff2, jpg, png y svg.
  - `assertMaxPages(pdf: Uint8Array, max: number, label: string): Promise<void>`: lanza `[ERROR] <label>: <n> páginas (máximo <max>)`.
  - Script: escribe `out/assets/CV_Hugo_Velez.pdf` y `out/assets/CV_Hugo_Velez_EN.pdf`, y muestra `OK <fichero> (<n> páginas)` por cada uno.

- [ ] **Paso 1: escribir el test** `pdf-checks.test.ts`: crear con `pdf-lib` un PDF de 3 páginas y comprobar que `assertMaxPages(pdf, 2, 'CV ES')` rechaza con un mensaje que contiene `3 páginas`. Con uno de 2 páginas, resuelve.
- [ ] **Paso 2: ejecutar** `npm test`. Resultado esperado: FAIL.
- [ ] **Paso 3: implementar** `pdf-checks.ts` y `static-server.ts`.
- [ ] **Paso 4: ejecutar** `npm test`. Resultado esperado: PASS.
- [ ] **Paso 5: implementar** `generate-cv-pdf.ts`: servidor, `chromium.launch()` y, para cada idioma, `goto` a `/cv/<lang>/`, `waitForSelector('[data-cv-ready]')`, `evaluate(() => document.fonts.ready)` y comprobación de que `textContent('body')` incluye `cv.meta.name` (si no, `[ERROR]`). Después `page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })`, `assertMaxPages(..., 2, ...)` y escritura del fichero. Cualquier error sale con `process.exit(1)` tras cerrar el navegador y el servidor.
- [ ] **Paso 6: scripts** en `package.json`:
  - `"build": "next build && tsx scripts/generate-cv-pdf.ts"`
  - `"cv:pdf": "tsx scripts/generate-cv-pdf.ts"`
  - `"cv:pdf:docker": "docker run --rm -v \"$PWD\":/work:z -w /work mcr.microsoft.com/playwright:v<versión>-noble bash -c 'npm ci && npm run build'"`
  - Junto a `playwright`, una nota en el README (el JSON no admite comentarios): "la versión de playwright debe coincidir con la imagen en deploy.yml y en cv:pdf:docker".
- [ ] **Paso 7: borrar los PDF versionados** con `git rm public/assets/CV_Hugo_Velez.pdf public/assets/CV_Hugo_Velez_EN.pdf` y añadir `public/assets/CV_*.pdf` y `linkedin.md` a `.gitignore`. (La Tarea 4 ya extrajo la foto antes de este borrado.)
- [ ] **Paso 8: verificar** con `npx playwright install chromium && npm run build`. Resultado esperado: dos líneas `OK` y que existan los dos ficheros en `out/assets/`. Después ejecutar `npm run cv:pdf:docker` (podman o docker): mismo resultado.
- [ ] **Paso 9: verificar visualmente** los dos PDF (Read del PDF) frente a los de `main` (`git show main:public/assets/CV_Hugo_Velez.pdf > <scratchpad>/old.pdf`): mismas secciones y textos, sin emojis y con los enlaces clicables.
- [ ] **Paso 10: commit** `feat(cv): genera los PDF del CV en el build con Playwright`

### Tarea 6: Guía de LinkedIn

**Files:**
- Create: `scripts/linkedin-guide.ts`, `scripts/lib/linkedin.ts`, `scripts/__tests__/linkedin.test.ts`
- Modify: `package.json` (`"linkedin": "tsx scripts/linkedin-guide.ts"`)

**Interfaces:**
- Consumes: `Cv`, `loadCv`, `t`, `visible` (Tarea 1).
- Produces:
  - `LINKEDIN_LIMITS = { headline: 220, about: 2600, experienceDescription: 2000 }`
  - `buildLinkedinGuide(cv: Cv): { markdown: string; warnings: string[] }`: secciones `## Perfil principal (ES)` y `## Perfil secundario (EN)` con los campos de la sección 4 del spec, cada valor en un bloque de código. Los warnings tienen el formato `[WARNING] <lang> <campo>: <n>/<límite> caracteres`.
  - El script escribe `linkedin.md` en la raíz, imprime los warnings y sale con código 0.

- [ ] **Paso 1: escribir el test**: con un `Cv` fixture (reutiliza `valid.yaml`), `markdown` contiene el `headline.es` y el `headline.en`, y ningún texto con `show` sin `linkedin`. Con un headline de 221 caracteres, `warnings` contiene `headline: 221/220`.
- [ ] **Paso 2: ejecutar** `npm test`. Resultado esperado: FAIL.
- [ ] **Paso 3: implementar** `linkedin.ts` y `linkedin-guide.ts`.
- [ ] **Paso 4: ejecutar** `npm test && npm run linkedin`. Resultado esperado: PASS y existe `linkedin.md`, que no aparece en `git status`.
- [ ] **Paso 5: commit** `feat(cv): genera la guía de actualización de LinkedIn`

### Tarea 7: Workflow de CI

**Files:**
- Modify: `.github/workflows/deploy.yml`

**Interfaces:**
- Consumes: `npm run build` (Tarea 5) y `npm run linkedin` (Tarea 6).

Contenido del job `deploy` (`runs-on: ubuntu-latest`):
- `container: mcr.microsoft.com/playwright:v<versión>-noble`, con un comentario que indica que la versión debe coincidir con `playwright` en `package.json`.
- Pasos sin emojis: `Checkout` (`actions/checkout@v4`, `fetch-depth: 2`); `Setup Node cache` (`actions/setup-node@v4` con `node-version: 22` y `cache: npm`); `Install dependencies` (`npm ci`); `Build web y PDF` (`npm run build`); `Resumen de contenido` (escribe en `$GITHUB_STEP_SUMMARY` el `git diff HEAD~1 -- content/cv.yaml` dentro de un bloque `diff`, o la línea `Sin cambios en el contenido del CV`; después ejecuta `npm run linkedin` y añade `linkedin.md` al resumen); `Upload artifacts` (`actions/upload-artifact@v4` con `out/assets/CV_*.pdf` y `linkedin.md`); `Deploy to FTP` (sin cambios de parámetros).
- `git config --global --add safe.directory "$GITHUB_WORKSPACE"` antes del diff, porque el contenedor corre con otro usuario.

- [ ] **Paso 1: implementar** el workflow.
- [ ] **Paso 2: validar** con `npx --yes action-validator .github/workflows/deploy.yml`, o `actionlint` si está disponible. Resultado esperado: sin errores.
- [ ] **Paso 3: commit** `ci(deploy): genera el CV en la imagen de Playwright y publica el resumen para LinkedIn`

### Tarea 8: Documentación y verificación final

**Files:**
- Modify: `README.md`

- [ ] **Paso 1: actualizar el README**: sección "Contenido y CV" (editar `content/cv.yaml`, qué significa `show`, `npm run build`, `npm run cv:pdf:docker`, `npm run linkedin`, la regla de sincronización de la versión de Playwright y que en `npm run dev` el PDF solo existe tras el build). Se actualiza la estructura del proyecto y se quitan los emojis de los títulos del README.
- [ ] **Paso 2: verificación completa**: `rm -rf out .next && npm ci && npm test && npm run lint && npm run build && npm run linkedin`. Resultado esperado: todo en verde y existen `out/assets/CV_Hugo_Velez.pdf`, `out/assets/CV_Hugo_Velez_EN.pdf`, `out/cv/es/index.html` y `linkedin.md`.
- [ ] **Paso 3: probar el error de validación**: cambiar temporalmente un `en:` del YAML por `""`, ejecutar `npm run build` y comprobar que falla con la ruta del campo. Después revertir.
- [ ] **Paso 4: commit** `docs(readme): documenta la fuente única del CV y la generación del PDF`
