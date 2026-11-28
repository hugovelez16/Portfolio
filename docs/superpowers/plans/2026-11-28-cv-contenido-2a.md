# Contenido del CV (ciclo 2a): plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Actualizar `content/cv.yaml` al perfil actual (Cívica, 3 proyectos, skills unificadas) y adaptar el CV y la home a la nueva forma del contenido.

**Architecture:** Un campo nuevo `experience[].compact` en el esquema, con un helper puro que separa las entradas compactas para el CV. El contenido se reescribe en el YAML y la home ajusta rejillas y estilos por posición. La validación del ciclo 1 (zod, límite de 2 páginas, guía de LinkedIn) sirve de red de seguridad.

**Tech Stack:** Next.js 14, TypeScript, zod 4, `node:test` con tsx, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-28-cv-contenido-2a-design.md`

## Global Constraints

- Rama `feat/cv-contenido` (parte de `feat/cv-fuente-unica`). Commits en español, Conventional Commits, sin coautores ni menciones a IA.
- Los textos del spec se copian tal cual. Solo se recortan si el PDF pasa de 2 páginas, y en ese caso primero los bullets de certificaciones.
- No se menciona el módulo Recibos de Portal Pisos ni ningún dato que no esté en el spec.
- El teléfono sigue sin llegar a la web (`toWebCv`).
- Sin emojis. Logs con `[INFO]`, `[WARNING]`, `[ERROR]` y `OK`.

## Review Focus

1. **Entrada `compact` con `show: [web]` solamente**: no debe aparecer en el bloque "Otra experiencia" del CV. Lo cubre un test de la Tarea 1 (`splitExperience` trabaja sobre la lista ya filtrada por `cv`).
2. **Enlace externo de proyecto** (`https://pisos.vesotel.com`): debe abrir en pestaña nueva y no romper el resto de tarjetas. Lo cubren un test de la Tarea 3 (`isExternal`) y una captura.
3. **CV de más de 2 páginas** con el contenido nuevo: el build falla. Se comprueba en la Tarea 4 recortando según las Global Constraints.
4. **Textos que superan los límites de LinkedIn**: `npm run linkedin` sin `[WARNING]`. Se comprueba en la Tarea 4.
5. **Datos no verificados**: el test de contenido de la Tarea 2 comprueba que no aparece "Recibos" ni "Receipts".

---

### Tarea 1: `compact` en el esquema y en el CV

**Files:**
- Modify: `lib/cv/schema.ts` (experience: `compact: z.boolean().optional()`)
- Modify: `lib/cv/localize.ts`, `lib/cv/labels.ts` (`otherExperience`: "Otra experiencia" / "Other experience")
- Modify: `app/cv/[lang]/page.tsx`
- Test: `lib/cv/__tests__/cv.test.ts`

**Interfaces:**
- Produces: `splitExperience<T extends { compact?: boolean }>(items: T[]): { main: T[]; compact: T[] }`, que conserva el orden. Se llama con `visible(cv.experience, 'cv')`.

- [ ] **Paso 1: tests**: `splitExperience([{id:'a'},{id:'b',compact:true},{id:'c'}])` devuelve `main` con ids `['a','c']` y `compact` con `['b']`. El esquema acepta `compact: true` en una experiencia.
- [ ] **Paso 2:** `npm test`. Resultado esperado: FAIL (`splitExperience` no existe).
- [ ] **Paso 3: implementar** el esquema y el helper. En `page.tsx`, las entradas `main` se renderizan como ahora. Si `compact` no está vacío, se añade un `<h3>` con `labels.otherExperience` y después una lista sin bullets, con una línea por entrada: `título | empresa | fechas` (empresa y fechas con la clase `cv-meta`).
- [ ] **Paso 4:** `npm test`. Resultado esperado: PASS.
- [ ] **Paso 5: commit** `feat(cv): agrupa la experiencia compacta en una línea en el CV`

### Tarea 2: contenido nuevo en `content/cv.yaml`

**Files:**
- Modify: `content/cv.yaml`, `lib/cv/__tests__/content.test.ts`

**Interfaces:**
- Consumes: el campo `compact` (Tarea 1).
- Produces: ids de skills `networking`, `devops`, `development` y `ai`; ids de proyectos en orden `pisos`, `vesotel` y `server`; ids de experiencia en orden `civica`, `ramilux`, `querkus-ski` y `querkus-coordinator`.

- [ ] **Paso 1: actualizar `content.test.ts`**:
  - 4 experiencias web, y la primera es `civica`.
  - 3 proyectos web en el orden `pisos`, `vesotel`, `server`.
  - 4 skills, todas con `show` que incluye `web` y `cv`.
  - `ramilux`, `querkus-ski` y `querkus-coordinator` tienen `compact: true`.
  - `JSON.stringify(cv)` no contiene `Recibos` ni `Receipts`.
  - Se mantiene el test de la errata.
- [ ] **Paso 2:** `npm test`. Resultado esperado: FAIL en el test de contenido.
- [ ] **Paso 3: reescribir** `headline`, `summary` (con `highlight` "agentes de IA" / "AI agents"), `skills`, `experience`, `projects` y `education.ugr.dates` con los textos exactos del spec. El campo `web` de cada proyecto, en ES y EN, sale de la línea `web:` del spec; la versión EN es la traducción directa de la ES.
- [ ] **Paso 4:** `npm test`. Resultado esperado: PASS.
- [ ] **Paso 5: commit** `feat(cv): actualiza el contenido con Cívica, proyectos nuevos y perfil DevOps`

### Tarea 3: home adaptada al nuevo contenido

**Files:**
- Modify: `components/home/home-client.tsx`, `lib/i18n/types.ts`, `lib/i18n/es.ts`, `lib/i18n/en.ts` (`home.skills.languages`: "Idiomas" / "Languages")
- Create: `lib/cv/__tests__/links.test.ts`
- Modify: `lib/cv/localize.ts`

**Interfaces:**
- Consumes: los ids de la Tarea 2 (solo como orden; los estilos siguen siendo por posición).
- Produces: `isExternal(href: string): boolean`, que es `true` si `href` empieza por `http://` o `https://`.

- [ ] **Paso 1: test**: `isExternal('https://pisos.vesotel.com') === true` e `isExternal('/proyectos/server') === false`.
- [ ] **Paso 2:** `npm test`. Resultado esperado: FAIL.
- [ ] **Paso 3: implementar** `isExternal` en `localize.ts` y los cambios de la home:
  - **Skills:** rejilla `md:grid-cols-2 lg:grid-cols-4`, con un cuarto estilo en `SKILL_STYLES` (`SparklesIcon`, `text-violet-500`, tags violeta). Se elimina la lógica `isLast`. Debajo de la rejilla va una línea centrada: `t.home.skills.languages`, seguido de los tags `l(lg.web ?? lg.name)` de `visible(cv.languages,'web')`, con el estilo de tag neutro (`bg-muted`).
  - **Proyectos:** `PROJECT_STYLES` en este orden:
    - `{ Icon: HomeIcon, className: "col-span-3 lg:col-span-2", gradient: "from-emerald-100 to-white dark:from-emerald-950/20", label: "SAAS" }`
    - `{ Icon: CodeIcon, className: "col-span-3 lg:col-span-1", gradient: "from-blue-100 to-white dark:from-blue-950/20", label: "DEV" }`
    - `{ Icon: TerminalIcon, className: "col-span-3", gradient: "from-indigo-100 to-white dark:from-indigo-950/20", label: "NET" }`
  - **Enlace externo en BentoCard:** `components/magicui/bento-grid.tsx` recibe la prop opcional `external?: boolean`, que añade `target="_blank" rel="noopener noreferrer"` al `<a>`. La home le pasa `isExternal(project.href)`.
  - **Experiencia:** rejilla `md:grid-cols-2`, con `EXPERIENCE_STYLES` antepuesto por `{ Icon: ServerIcon, box: "bg-violet-100 dark:bg-violet-900/30", icon: "text-violet-600 dark:text-violet-400" }`.
- [ ] **Paso 4:** `npm test && npm run lint`. Resultado esperado: PASS y lint sin errores (se tolera el warning previo de `<img>`).
- [ ] **Paso 5: commit** `feat(web): adapta la home a cuatro categorías de skills y tres proyectos`

### Tarea 4: verificación del CV y la web

- [ ] **Paso 1:** `npm run build`. Resultado esperado: `OK out/assets/CV_Hugo_Velez.pdf (≤2 páginas)` y lo mismo para EN. Si falla por páginas, se recortan bullets de certificaciones (Global Constraints), se registra como Ruling y se repite.
- [ ] **Paso 2: revisar a ojo** los dos PDF: Cívica es la primera experiencia, "Otra experiencia" ocupa tres líneas, hay tres proyectos y el grado dice "TFG en curso".
- [ ] **Paso 3: capturas** de la home en ES y EN (mismo script de captura del ciclo 1): 4 tarjetas de skills, la línea de idiomas, 3 proyectos y 4 experiencias sin roturas de maquetación. Se comprueba que el enlace de Portal Pisos lleva `target="_blank"` con `grep -o 'href="https://pisos.vesotel.com"[^>]*' out/index.html`.
- [ ] **Paso 4:** `npm run linkedin`. Resultado esperado: `OK linkedin.md` sin líneas `[WARNING]`.
- [ ] **Paso 5:** `grep -rlE "685 ?71 ?01 ?17" out | grep -v '^out/cv/'` no devuelve nada.
- [ ] **Paso 6:** si hubo recortes o ajustes, commit `fix(cv): ajusta el contenido para mantener el CV en dos páginas`.
