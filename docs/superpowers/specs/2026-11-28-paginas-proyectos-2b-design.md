# Diseño: páginas de detalle de proyectos (ciclo 2b)

Fecha: 2026-11-28
Estado: aprobado en conversación
Depende de: ciclo 2a (rama `feat/cv-contenido`, PR #9)

## Objetivo

Rehacer `/proyectos/vesotel`, actualizar `/proyectos/server` y crear `/proyectos/pisos` con datos verificados de cada repo. Todo el texto va en ES y EN, en `lib/i18n/{types,es,en}.ts` (patrón actual: un bloque por página). Se mantiene el estilo visual de las páginas existentes (cabecera con "Volver", secciones con título, tarjetas, `BlurFade`, colores `vesotel`) y el componente `components/ui/service-modal.tsx` donde ya se usa.

## Reglas comunes

- Solo datos de este spec. Si una página necesita un dato que no está aquí, se omite.
- Prohibido publicar: IPs, rangos de red, dominios internos, hostnames, nombres de servidores Komodo, nombres de variables secretas, cuentas, nombres de personas o clientes.
- Portal Pisos: no mencionar el módulo Recibos ni nada de `[Unreleased]`.
- Sin emojis. Textos sobrios, en primera persona solo donde ya lo hacen las páginas actuales.
- Cada página: `metadata` con `title` propio. Las páginas siguen siendo client components si usan `useLanguage` (como hoy).

## 1. `/proyectos/vesotel` (se rehace)

Fuente: `~/00_datos/saas-ski-portal` (docs, CHANGELOG, workflows, compose). El README del repo está desactualizado (habla de gunicorn y runner self-hosted): no usarlo.

Secciones y datos:

1. **Cabecera**: "Ski Vesotel | SaaS de gestión de jornadas". Subtítulo: SaaS multiempresa para registrar jornadas y work logs, pensado para escuelas de esquí, clases particulares y jornadas laborales. Usuarios: administradores de plataforma, managers de empresa y trabajadores.
2. **Cifras** (fila de 4 tarjetas): desde marzo 2026; 636 commits; 39 versiones publicadas (v0.1.0, sept 2026, a v0.29.0, 28 nov 2026); 12 ADRs.
3. **Stack**: Python 3.12, FastAPI 0.135, SQLAlchemy 2.0, Pydantic 2, Alembic; Next.js 16, React 19, TypeScript, Tailwind 4, TanStack Query; PostgreSQL 16; Redis 7; nginx 1.25 como gateway.
4. **Arquitectura**: contenedores `postgres`, `redis`, `migrate` (una sola ejecución, `alembic upgrade head`; el backend solo arranca si termina bien), `backend` (healthcheck `/health`), `frontend`, `gateway` (enruta `/api` al backend y el resto al frontend) y `pgbackups`. Dos redes: una de aplicación y otra de base de datos marcada como `internal` (postgres, redis y backups no salen a la red de aplicación; el backend está en ambas). Acceso público: proxy público, túnel SSH inverso, proxy inverso local, gateway.
5. **Funciones**: cambio de empresa sin cerrar sesión (la empresa activa sale del claim `cid` validado contra la membresía, nunca de la URL); jornadas con tarifas por miembro y tipo, impuestos y cálculo en Decimal con redondeo ROUND_HALF_UP y recálculo con previsualización; invitaciones por correo con token SHA-256 que caduca a los 7 días; planes y módulos por suscripción (pista verde, azul, roja, personalizado) con límites; dashboard, informe PDF de empresa y parte diario; panel de administración de plataforma (empresas, membresías, usuarios, módulos, auditoría); suplantación de solo lectura de 10 minutos, auditada, para soporte.
6. **Seguridad**: JWT RS256 en cookie HttpOnly con token mínimo (sub, cid, scope, exp) y rol leído de BD en cada petición; claves RSA fijas obligatorias en producción; 2FA TOTP con token intermedio de 5 minutos y secretos cifrados (Fernet); sesiones con hash SHA-256 del refresh token y revocación; auditoría de acciones, incluida la suplantación; IP real tras proxies de confianza (rechaza `0.0.0.0/0`) y rate limit por IP en el gateway (auth 10/min, refresh 60/min, API 600/min, respuesta 429).
7. **CI/CD y releases**: CI en cada PR (backend: Ruff, migraciones en Postgres 16, pytest en paralelo; frontend: lint, `tsc`, Vitest, `next build`), con filtro por rutas. `develop`: publica imágenes `X.Y.Z-dev.N` en GHCR, crea tag y despliega en dev por webhook firmado con HMAC-SHA256 a Komodo. `main`: publica `vX.Y.Z` y tag git; producción se despliega cambiando `IMAGE_TAG` (obligatorio, sin `latest`) en Komodo. Rollback: volver al `IMAGE_TAG` anterior. Migraciones con riesgo: backup previo, script de reparación con `--dry-run` por defecto y ensayo con copia anonimizada. Backups diarios con `pg_dump` (7 diarios, 4 semanales, 3 mensuales) al NAS.
8. **Decisiones (ADRs)**: lista de 12, una línea cada una:
   - 0001 Versionado SemVer con versiones `-dev.N` en desarrollo.
   - 0002 Ramas `main` (producción) y `develop` (integración) con PR.
   - 0003 JWT RS256 en cookie HttpOnly, token mínimo, roles desde BD.
   - 0004 Aislamiento multiempresa por el claim `cid`.
   - 0005 Matriz de permisos única en código.
   - 0006 Backend organizado por contexto en vez de por capa.
   - 0007 Límite de 300 líneas por fichero y 120 por caso de uso, comprobado en CI.
   - 0008 API v2 en snake_case conviviendo con v1 durante la migración.
   - 0009 Modo de empresa gestionada o autónoma.
   - 0010 Migraciones con paso previo y script de reparación idempotente.
   - 0011 Rate limit por IP en el gateway (y por cuenta, pendiente).
   - 0012 Suplantación de solo lectura auditada para soporte.
9. **Visor de base de datos** (existente): se conserva el componente interactivo. El implementador contrasta tablas, columnas y JSONB con los modelos actuales de `~/00_datos/saas-ski-portal/backend` y corrige lo que haya cambiado. Si una tabla ya no existe, se quita; si hay tablas nuevas relevantes (p. ej. invitaciones, módulos), se añaden con el mismo formato.

## 2. `/proyectos/server` (se actualiza; título "Homelab | Proxmox, GitOps & Kubernetes")

Fuentes: `~/00_datos/homelab-stacks`, `~/00_datos/homelab-infra`, `~/00_datos/k8s-lab` y lo confirmado por el usuario (clúster Proxmox, MikroTik con VLANs, proxy inverso con TLS).

Se eliminan: servidor multimedia, Floci, pgAdmin, Odoo, la sección "legacy" (Pi-hole, Authentik, Homepage, Portainer, Uptime Kuma, Jupyter) y el texto de "migración en curso".

Secciones:

1. **Capas** (diagrama sencillo en tarjetas apiladas): hipervisor Proxmox VE (clúster, plantillas cloud-init, backups vzdump semanales); red segmentada con MikroTik (subredes del lab aisladas de la red doméstica); base gestionada a mano (Komodo Core en su propio LXC con FerretDB sobre Postgres 17, Nginx Proxy Manager con TLS, túnel); GitOps (stacks Docker desplegados por Komodo); laboratorio Kubernetes (aparte, no gestionado por Komodo).
2. **GitOps con Komodo**: un Resource Sync lee `komodo/stacks.toml` del repo, que declara el repo y un stack por servicio; el repo es la fuente de verdad. Flujo: commit y push, Refresh del Sync, revisar el diff, Execute Change, Deploy. Sin webhook: nada se aplica solo; el borrado automático del Sync está desactivado. Secretos fuera de git: los compose usan variables y Komodo las rellena desde variables marcadas como secretas. Plan B sin Komodo: `docker compose up -d` con un `.env` local.
3. **Servicios** (tarjetas): Home Assistant (domótica), Firefly III + MariaDB (finanzas personales), Vaultwarden (contraseñas, con backup diario al NAS), Docmost + Postgres + Redis (wiki), Monitorización (Grafana, Prometheus, Loki, Alloy, node-exporter, cAdvisor), Forgejo + Postgres (Git autoalojado), Semaphore + Postgres (interfaz para Ansible).
4. **Laboratorio Kubernetes**: Kubernetes 1.37 con kubeadm, containerd 2.4, Calico 3.33 (VXLAN), local-path como StorageClass; nodos Debian 13: 1 control plane, worker `apps` y worker `monitoring` con taint dedicado; un worker de IA previsto. Ansible: playbook `site.yml` idempotente con roles `common`, `containerd`, `kube_packages` (versiones fijadas), `control_plane`, `workers` (join, labels, taints) y `addons`; `reset.yml` exige confirmación. Próximos pasos: kube-prometheus-stack, ingress, una app de prueba y un upgrade menor.
5. **Backups**: vzdump semanal en Proxmox y backup diario de Vaultwarden al NAS; los datos de los stacks no están en git.

## 3. `/proyectos/pisos` (página nueva)

Fuentes: `~/00_datos/portal-pisos` y `~/00_datos/linkedin/productos/portal-pisos.md`. Versión en producción: v0.5.0 (confirmado por el usuario).

Secciones:

1. **Cabecera**: "Portal Pisos | SaaS para propietarios", botón "Abrir la aplicación" a `https://pisos.vesotel.com` (pestaña nueva). Subtítulo: reúne en un sitio lo que un propietario con uno a tres pisos alquilados lleva en Excel, papel o carpetas. Gratis.
2. **Cifras**: primer commit 9 nov 2026; primera versión (v0.1.0) el 12 nov, tres días después; v0.5.0 en producción; 111 commits.
3. **Funciones**: inmuebles con ficha y comparativa entre pisos; contratos de suministros, internet y seguros con histórico; inquilinos y contratos de alquiler con varios cotitulares; ingresos y gastos con categorías, filtros y exportación CSV; cobro de alquiler con renta y suministros repercutidos; apuntes recurrentes; enlaces con nombre a documentos (sin subir ficheros); avisos de vencimiento; tutorial guiado y ayuda por página; registro con email o Google; exportación de datos y borrado de cuenta; módulos opcionales.
4. **Stack**: Next.js 16 (App Router, server actions), React 19, TypeScript; Better Auth (email, Google); Drizzle ORM y Zod; PostgreSQL 16; Tailwind 4, Radix UI y shadcn/ui; PostHog sin cookies para errores y analítica; Vitest y Playwright.
5. **Arquitectura y seguridad**: monolito Next.js con capas (`domain` con reglas puras, `features`, `server`, `app`); aislamiento por `owner_id` en toda consulta, sin RBAC; el panel de administración solo ve metadatos. Contenedores de producción: postgres, migrate (una ejecución), app (sistema de ficheros de solo lectura, `cap_drop: ALL`, `no-new-privileges`, usuario no root), gateway nginx sin root (único puerto publicado; rate limit en `/api/auth` 30/min; HSTS; X-Frame-Options DENY; CSP con nonce en la app) y backup diario (7 diarios, 4 semanales) al NAS. Acceso: VPS, túnel SSH inverso, proxy local, gateway.
6. **Calidad y CI/CD**: runner autoalojado. CI en cada PR: tests de estructura, markdownlint, comprobación de enlaces, lint, typecheck, Vitest (91 ficheros de test) y E2E con Playwright (26 specs) contra Postgres real. `develop` despliega en dev y `main` en producción por webhook firmado a Komodo; el deploy de producción verifica que `/api/health` sirve la versión nueva. SemVer y CHANGELOG (Keep a Changelog).
7. **Decisiones**: Next.js fullstack sin API separada; aislamiento por propietario; documentos como enlaces; reglas de negocio puras con IDs citados en código y tests; prototipos HTML en lugar de Figma; módulos con catálogo en BD; contenedores endurecidos; analítica sin cookies.

## 4. Home y contenido

- `content/cv.yaml`: el proyecto `pisos` pasa a `href: /proyectos/pisos` (la página enlaza a la aplicación). El resto sin cambios.

## Verificación

- `npm test`, `npm run lint` y `npm run build` en verde (PDF sin cambios de páginas).
- `out/proyectos/{vesotel,server,pisos}/index.html` existen.
- Ninguna página contiene IPs (`grep -E "\b10\.[0-9]+\.[0-9]+\.[0-9]+\b|192\.168\."` sobre `out/proyectos` vacío), "Recibos"/"Receipts", "Floci", "Jellyfin", "Odoo".
- Capturas de las tres páginas en ES y EN sin roturas de maquetación.
