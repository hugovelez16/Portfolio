# Páginas de proyectos (ciclo 2b): plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tres páginas de detalle (`/proyectos/vesotel` rehecha, `/proyectos/server` actualizada, `/proyectos/pisos` nueva) con datos verificados, en ES y EN.

**Architecture:** Mismo patrón que hoy: client component por página bajo `app/(site)/proyectos/<slug>/page.tsx` que lee su bloque de `useLanguage().t`, con los textos en `lib/i18n/{types,es,en}.ts`. Sin refactor compartido entre páginas.

**Tech Stack:** Next.js 14 (export estático), TypeScript, Tailwind, framer-motion (BlurFade), lucide-react.

**Spec:** `docs/superpowers/specs/2026-11-28-paginas-proyectos-2b-design.md` (contiene todos los datos permitidos).

## Global Constraints

- Rama `feat/cv-proyectos`. Commits en español, Conventional Commits, sin coautores ni menciones a IA.
- Solo datos del spec. Prohibido: IPs, rangos, dominios internos, hostnames, nombres de servidores Komodo, variables secretas, cuentas, personas o clientes. Nada de Recibos ni `[Unreleased]` de Portal Pisos.
- Sin emojis. Estilo visual de las páginas actuales (reutilizar clases y componentes `BlurFade`, `Button`, iconos lucide, `ServiceModal` si encaja).
- Las tareas tocan `lib/i18n/*`: se ejecutan en serie, nunca en paralelo.
- Verificación por tarea: `npm run lint` sin errores nuevos y `npx next build` sin errores; captura de la página en ES y EN con el script `/tmp/claude-1000/-home-usuario-00-datos-portfolio/d1532cf0-827e-4dfa-9e66-671f1099396e/scratchpad/shot.ts` adaptado a la ruta (o equivalente con Playwright).

## Review Focus

1. Fuga de datos de infraestructura (IPs, dominios internos, hostnames) en textos o en el visor de BD.
2. Claves i18n que faltan en EN o quedan sin usar tras rehacer las páginas (TypeScript debe fallar si faltan).
3. Visor de BD del Ski con tablas o columnas que ya no existen en el backend actual.
4. Enlace externo a la aplicación de Portal Pisos sin `target="_blank" rel="noopener noreferrer"`.
5. Página nueva no generada en el export (`out/proyectos/pisos/index.html`).

---

### Tarea 1: `/proyectos/pisos` (nueva) y enlace de la home

**Files:** Create `app/(site)/proyectos/pisos/page.tsx`; Modify `lib/i18n/{types,es,en}.ts` (bloque `pisos`), `content/cv.yaml` (`pisos.href: /proyectos/pisos`), `lib/cv/__tests__/content.test.ts` (si comprueba el href).

- [ ] Paso 1: test en `content.test.ts`: el proyecto `pisos` tiene `href === "/proyectos/pisos"`. `npm test` falla.
- [ ] Paso 2: cambiar el href en el YAML; `npm test` pasa.
- [ ] Paso 3: bloque `pisos` en i18n (tipos + ES + EN) con las 7 secciones del spec §3, y la página siguiendo el estilo de `app/(site)/proyectos/server/page.tsx`.
- [ ] Paso 4: `npm run lint && npx next build`; existe `out/proyectos/pisos/index.html`; `grep -c 'target="_blank"' out/proyectos/pisos/index.html` >= 1; capturas ES y EN.
- [ ] Paso 5: commit `feat(proyectos): añade la página de detalle de Portal Pisos`.

### Tarea 2: `/proyectos/server` (actualizada)

**Files:** Modify `app/(site)/proyectos/server/page.tsx`, `lib/i18n/{types,es,en}.ts` (bloque `server`).

- [ ] Paso 1: reescribir el bloque `server` (tipos + ES + EN) con las 5 secciones del spec §2, eliminando las claves de servicios retirados.
- [ ] Paso 2: adaptar la página a las nuevas claves.
- [ ] Paso 3: `npm run lint && npx next build`; `grep -ciE "floci|jellyfin|odoo|pihole|portainer" out/proyectos/server/index.html` da 0; capturas ES y EN.
- [ ] Paso 4: commit `feat(proyectos): actualiza la página del homelab con GitOps y Kubernetes`.

### Tarea 3: `/proyectos/vesotel` (rehecha)

**Files:** Modify `app/(site)/proyectos/vesotel/page.tsx`, `lib/i18n/{types,es,en}.ts` (bloque `vesotel`). Read-only: `~/00_datos/saas-ski-portal/backend` (modelos SQLAlchemy y migraciones) para el visor de BD.

- [ ] Paso 1: contrastar el visor de BD actual con los modelos del backend; anotar en el mensaje final qué tablas/columnas cambian.
- [ ] Paso 2: reescribir el bloque `vesotel` (tipos + ES + EN) con las secciones 1-8 del spec §1 y el visor actualizado (§1.9).
- [ ] Paso 3: adaptar la página; quitar la imagen o diagrama que describa la arquitectura antigua si contradice el spec (runner self-hosted, gunicorn).
- [ ] Paso 4: `npm run lint && npx next build`; `grep -ciE "gunicorn|self-hosted runner" out/proyectos/vesotel/index.html` da 0; capturas ES y EN.
- [ ] Paso 5: commit `feat(proyectos): rehace la página del SaaS de esquí con datos actuales`.

### Tarea 4: verificación conjunta

- [ ] `npm test && npm run lint && npm run build`: verde, PDF con 2 páginas.
- [ ] `grep -rEl "\b10\.[0-9]+\.[0-9]+\.[0-9]+\b|192\.168\." out/proyectos` vacío; `grep -rliE "recibos|receipts" out/proyectos` vacío.
