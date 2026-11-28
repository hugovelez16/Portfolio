# Diseño: fuente única del CV (ciclo 1)

Fecha: 2026-11-28
Estado: aprobado en conversación, pendiente de revisión del spec escrito

## Contexto y objetivo

Hoy el contenido del perfil vive en tres sitios que se mantienen a mano: la web (textos en `lib/i18n/es.ts` y `lib/i18n/en.ts`, más skills, enlaces y email escritos a mano en `app/page.tsx`), el PDF del CV (exportado desde Google Docs y versionado en `public/assets/`) y LinkedIn. Cada cambio obliga a editar los tres, regenerar el PDF, subirlo al repo y desplegar.

Objetivo: una sola fuente de verdad (`content/cv.yaml`). En cada despliegue se generan la web y los PDF del CV (ES y EN) a partir de ella, y se produce una guía con lo que hay que copiar en LinkedIn (que no se puede actualizar de forma remota).

Criterios de éxito:

- Cambiar un dato del CV exige editar solo `content/cv.yaml`.
- Un push a `main` publica la web y los dos PDF actualizados, sin PDF versionados en git.
- El PDF es reproducible: mismo Chromium y mismas fuentes en CI y en local.
- El resumen del job de CI muestra qué cambió en el contenido y el texto listo para LinkedIn.

## Decisiones tomadas

| Tema | Decisión |
|------|----------|
| Despliegue | Se mantiene FTPS a Plesk. No hay contenedor en el servidor: el resultado es estático. |
| Motor PDF | Ruta `/cv` en Next.js impresa a PDF con Playwright (Chromium). |
| Formato de datos | YAML con campos `{es, en}`, validado con zod en el build. |
| Diseño del PDF | Una columna, sobrio, legible por ATS. Misma estructura que el CV actual, sin emojis, con acentos en el rojo de marca (`#E63946`). 1-2 páginas A4. |
| Datos personales en PDF | Foto y teléfono incluidos. El teléfono solo aparece en el CV, nunca en la web. |
| Estabilidad | El build de CI corre en la imagen oficial de Playwright con versión fijada. |
| Orden | Ciclo 1: estructura con el contenido actual migrado tal cual. Ciclo 2: actualización de contenido (Cívica, proyectos, perfil, skills, página del SaaS). |

## Fuera de alcance (ciclo 1)

- Cambiar textos o añadir contenido nuevo. Se migra el contenido actual sin modificarlo, salvo corregir erratas evidentes (por ejemplo, "onfiguración" en el PDF actual).
- Páginas de detalle `/proyectos/server` y `/proyectos/vesotel`: siguen con sus diccionarios i18n.
- Cambios de despliegue (Komodo) y actualización de Next.js.

## 1. Modelo de datos: `content/cv.yaml`

Convenciones:

- Todo texto visible es un objeto localizado `{ es: string, en: string }` (tipo `L`). Los nombres propios que no se traducen (empresas, tecnologías) son `string` plano.
- Cada elemento de lista lleva `show`, un subconjunto de `[web, cv, linkedin]`, que indica dónde aparece. Así la web y el CV pueden mostrar cosas distintas.
- Dos niveles de texto: `bullets` (lista de `L`, cortos, para CV y LinkedIn) y `web` (`L` opcional, versión de la tarjeta de la web). Si un elemento con `show: [web]` no tiene `web`, la web usa los `bullets`.

Estructura:

```yaml
meta:
  name: Hugo Vélez Gutiérrez
  location: { es: "Granada, España", en: "Granada, Spain" }
  email: velezgutierrezhugo@gmail.com
  phone: "+34 ..."            # solo CV; la web nunca lo renderiza
  website: https://hugovelez.vesotel.com
  linkedin: https://www.linkedin.com/in/hugovelezgutierrez
  github: https://github.com/hugovelez16
  photo: /images/cv/photo.jpg # ruta bajo public/

headline:                     # titular (hero web, cabecera CV, titular LinkedIn)
  es: "..."
  en: "..."

summary:                      # perfil profesional
  paragraphs:                 # lista de L; CV y "Acerca de" de LinkedIn
    - { es: "...", en: "..." }
  highlight: { es: "Inteligencia Artificial", en: "Artificial Intelligence" }  # opcional, se marca en negrita en la web

skills:
  - id: infrastructure
    label: { es: "Redes & Infraestructura", en: "..." }
    items: [Docker, Docker Compose, ...]
    show: [web, cv, linkedin]

languages:
  - name: { es: "Inglés", en: "English" }
    level: { es: "B2 - Certificado Cambridge English", en: "..." }
    show: [web, cv, linkedin]

experience:
  - id: ramilux
    title: { es: "Técnico de Soporte y Diagnóstico", en: "..." }
    company: Ramilux
    role: { es: "Ayudante", en: "..." }        # opcional
    dates: { es: "Julio – Agosto (2022 & 2023)", en: "..." }
    bullets: [ { es: "...", en: "..." } ]
    web: { es: "...", en: "..." }               # opcional
    show: [web, cv, linkedin]

projects:
  - id: server
    name: { es: "...", en: "..." }
    role: { es: "Network Architect & SysAdmin", en: "..." }
    href: /proyectos/server                     # opcional, enlace a detalle en web
    bullets: [ ... ]
    web: { ... }
    show: [web, cv, linkedin]

education:
  - id: ugr
    degree: { es: "Grado en Ingeniería Informática", en: "..." }
    institution: { es: "Universidad de Granada (UGR)", en: "..." }
    focus: { es: "...", en: "..." }             # opcional
    dates: { es: "...", en: "..." }
    show: [web, cv, linkedin]

certifications:
  - id: cisco-networking-basics
    name: Networking Basics
    issuer: Cisco Networking Academy
    date: { es: "Abril 2026", en: "April 2026" }
    credentialUrl: https://www.credly.com/badges/...
    bullets: [ ... ]
    show: [web, cv, linkedin]
```

Las fechas se guardan como texto localizado de presentación, no como fechas estructuradas: el formato actual ("Temporada Invierno 2024/2025", "Julio – Agosto (2022 & 2023)") no es un rango simple y no se necesita ordenar ni calcular.

### Validación y acceso

- `lib/cv/schema.ts`: esquema zod que replica la estructura anterior. `L` exige `es` y `en` no vacíos. `show` exige al menos un valor válido.
- `lib/cv/load.ts`: `loadCv()` lee `content/cv.yaml` con `fs` y lo parsea con `yaml` y el esquema. Si la validación falla, lanza un error con la ruta del campo (por ejemplo `experience[1].bullets[0].en: Required`), lo que hace fallar `next build`. Solo se usa en server components y scripts, nunca en el cliente.
- `lib/cv/localize.ts`: `localize(cv, lang)` devuelve una vista con los `L` resueltos a `string`, y `visible(items, target)` filtra por `show`. Son funciones puras que usan la web, la ruta `/cv` y el script de LinkedIn.
- Dependencias nuevas: `zod`, `yaml` (dependencies); `playwright`, `pdf-lib`, `tsx` (devDependencies).

## 2. Web

- Se separa el layout con route groups para que `/cv` no herede la interfaz de la web:
  - `app/layout.tsx`: solo `<html>`, `<body>` y la fuente Inter (`next/font/google`, que ya se autoaloja en `out/` durante el build).
  - `app/(site)/layout.tsx`: `Providers` y `LanguageToggle`. Aquí se mueven `page.tsx` y `proyectos/`.
  - `app/cv/[lang]/`: layout y página del CV, sin `Providers` ni toggle.
- `app/(site)/page.tsx` pasa a ser server component: llama a `loadCv()` y renderiza `<HomeClient cv={cv} />`. Se pasan los dos idiomas (el contenido es pequeño) y `HomeClient` elige con `useLanguage()`.
- `HomeClient` (`components/home/home-client.tsx`) es el `app/page.tsx` actual, que conserva su diseño y animaciones pero sustituye los textos de contenido por datos del CV filtrados con `visible(..., 'web')`. Las skills, las URLs de Credly, el email y los enlaces sociales dejan de estar escritos a mano.
- `lib/i18n/types.ts`, `es.ts`, `en.ts`: se eliminan las claves de contenido que pasan al YAML (textos de about, education, experience, projects y hero subtitle). Quedan las etiquetas de interfaz (títulos de sección, botones, "Ver credencial", footer) y los bloques `server`, `vesotel` y `modal`.
- `/cv/*` se excluye de la indexación (`robots: { index: false }` en metadata) y no se enlaza desde la navegación.

## 3. CV como página y como PDF

### Ruta `/cv/[lang]`

- `app/cv/[lang]/page.tsx` con `generateStaticParams` que devuelve `es` y `en`, y `dynamicParams = false`. Con `trailingSlash: true` se generan `out/cv/es/index.html` y `out/cv/en/index.html`.
- Server component: `loadCv()`, `localize(cv, lang)` y `visible(..., 'cv')`.
- Maquetación A4 en una columna: cabecera con nombre, titular y contacto a la izquierda (ubicación, teléfono, email, web, LinkedIn, GitHub como enlaces con texto, sin emojis) y foto a la derecha. Después vienen Perfil, Habilidades técnicas (con idiomas), Proyectos destacados, Trayectoria profesional y Formación y certificaciones, en el mismo orden que el CV actual.
- Los títulos de sección del CV (por ejemplo "PERFIL PROFESIONAL" / "PROFESSIONAL SUMMARY") van en un pequeño diccionario `lib/cv/labels.ts`, porque son específicos del CV.
- Estilos de impresión en `app/cv/cv.css`: `@page { size: A4; margin: 14mm 16mm; }`, `print-color-adjust: exact` y `break-inside: avoid` en cada entrada. Tamaños en `pt`. El rojo `#E63946` se usa solo en títulos de sección y separadores.
- Foto: `public/images/cv/photo.jpg`, extraída inicialmente del PDF actual (`pdfimages`) o aportada por el usuario si la calidad no basta.

### Script `scripts/generate-cv-pdf.ts`

Se ejecuta después de `next build` y hace lo siguiente:

1. Sirve `out/` con un servidor HTTP estático mínimo (`node:http`, sin dependencias) en un puerto libre de `127.0.0.1`.
2. Lanza Chromium con Playwright y, para cada idioma, abre `/cv/<lang>/`, espera a `document.fonts.ready` y ejecuta `page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })`.
3. Escribe `out/assets/CV_Hugo_Velez.pdf` (ES) y `out/assets/CV_Hugo_Velez_EN.pdf` (EN). Los nombres coinciden con los actuales, así que `context/LanguageContext.tsx` no cambia.
4. Comprueba cada idioma: antes de imprimir, el texto del DOM (`page.textContent('body')`) contiene `meta.name`; después de imprimir, el PDF tiene 2 páginas como máximo, contadas con `pdf-lib` (devDependency). Si alguna comprobación falla, sale con código 1 y un mensaje `[ERROR]`.
5. Cierra el servidor y el navegador.

Scripts de `package.json`:

- `build`: `next build && tsx scripts/generate-cv-pdf.ts`
- `cv:pdf`: solo el script (requiere un `out/` existente).
- `cv:pdf:docker`: ejecuta `npm ci && npm run build` dentro de `mcr.microsoft.com/playwright:v<versión>-noble` montando el repo, para obtener en local el mismo PDF que en CI.

Los PDF dejan de versionarse: se eliminan `public/assets/CV_Hugo_Velez.pdf` y `public/assets/CV_Hugo_Velez_EN.pdf` y se añade `public/assets/CV_*.pdf` a `.gitignore` como protección. En `npm run dev`, el botón de descarga solo funciona si se ha ejecutado el build. Para el desarrollo se usa la ruta `/cv/es/`.

## 4. Guía de LinkedIn

`scripts/linkedin-guide.ts` (`npm run linkedin`) usa `loadCv()` y `visible(..., 'linkedin')` y escribe `linkedin.md` (en `.gitignore`), con una sección por idioma (perfil principal ES y perfil secundario EN). Cada campo va en un bloque de código para copiarlo tal cual:

- Titular (headline).
- Acerca de (summary paragraphs unidos).
- Cada experiencia: cargo, empresa, fechas y descripción (bullets con `- `).
- Proyectos: nombre y descripción.
- Licencias y certificaciones: nombre, emisor, fecha y URL de credencial.
- Aptitudes: lista plana de skills.

Avisa (`[WARNING]`, sin fallar) si un campo supera los límites de LinkedIn: titular 220 caracteres, Acerca de 2600 y descripción de experiencia 2000.

Los scripts que necesitan `loadCv()` son TypeScript (`scripts/*.ts`) y se ejecutan con `tsx` (devDependency), reutilizando `lib/cv/*` sin duplicar código.

## 5. CI: `.github/workflows/deploy.yml`

- El job corre en `container: mcr.microsoft.com/playwright:v<versión>-noble`, la misma versión exacta que `playwright` en `package.json`. Al actualizar una hay que actualizar la otra, y así lo indica un comentario en ambos sitios.
- Pasos: checkout con `fetch-depth: 2` (para el diff), `npm ci` con caché de npm y `npm run build` (incluye los PDF).
- Paso de resumen: escribe en `$GITHUB_STEP_SUMMARY` el `git diff HEAD~1 -- content/cv.yaml` (o "Sin cambios en el contenido del CV"), ejecuta `npm run linkedin` y añade `linkedin.md` al resumen. También sube los PDF y `linkedin.md` como artifact del run.
- Despliegue: `SamKirkland/FTP-Deploy-Action` con los mismos secretos y parámetros. `out/` ya incluye los PDF.
- Se quitan los emojis de los nombres de los pasos. Node 22 (incluido en la imagen de Playwright; se comprueba la versión al fijar la imagen).

## 6. Verificación

- La validación zod en el build hace de test de contenido: un YAML inválido rompe el build con un mensaje claro. Se comprueba a propósito con un YAML roto antes de darlo por bueno.
- `npm run lint` y `npm run build` en local, sin errores.
- `npm run cv:pdf:docker` genera los dos PDF. Se revisan a mano frente al actual: mismas secciones y textos, 2 páginas como máximo, foto y enlaces funcionando.
- La web en `npm run dev` y la del `out/` servido muestran el mismo contenido que la versión actual en ES y EN, comparando sección a sección.
- La guía de LinkedIn se genera y los bloques coinciden con el YAML.
- No se añade framework de tests.

## Riesgos

- **Contenido de 2 páginas que pase a 3** al cambiar tipografía o márgenes: el script lo detecta y falla. Se ajusta en el CSS de impresión.
- **Imagen de Playwright y paquete desincronizados**: Playwright falla al arrancar con un error explícito de versión. Se mitiga con el comentario de sincronización.
- **Teléfono público**: el PDF es descargable desde la web, como ya ocurre hoy. Es una decisión consciente del usuario.
