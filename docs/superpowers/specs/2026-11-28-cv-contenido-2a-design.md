# Diseño: actualización de contenido del CV (ciclo 2a)

Fecha: 2026-11-28
Estado: diseño aprobado en conversación, pendiente de revisión del spec escrito
Depende de: `2026-11-28-cv-fuente-unica-design.md` (ciclo 1, PR #8)

## Objetivo

Actualizar el contenido de `content/cv.yaml` para reflejar el perfil actual: prácticas en DevOps en Cívica, enfoque en redes + DevOps + infraestructura + desarrollo con agentes de IA, y tres proyectos (Portal Pisos, Ski SaaS, Homelab GitOps). Se ven en la web (home), el PDF y la guía de LinkedIn.

Fuera de alcance (ciclo 2b): páginas de detalle `/proyectos/*` (rehacer la del SaaS, actualizar la del homelab, crear la de Portal Pisos). En 2a las tarjetas de la home enlazan a las páginas existentes; Portal Pisos enlaza a su web pública.

## Fuentes de datos

Solo lo que el usuario ha dicho en la sesión y datos verificados en:

- `~/00_datos/linkedin/productos/portal-pisos.md` (ficha verificada, 2026-11-16).
- `~/00_datos/saas-ski-portal/README.md` y `CHANGELOG.md` (versión 0.29.0, 2026-11-28).
- `~/00_datos/homelab-stacks/README.md`, `komodo/stacks.toml`, `~/00_datos/k8s-lab/README.md`.

Sin cifras inventadas. El módulo Recibos de Portal Pisos está en beta por invitación y **no se menciona**.

## Cambio de esquema

`experience[]` admite `compact?: boolean` (por defecto `false`). En el CV (PDF) las entradas `compact` se agrupan al final de la sección de experiencia bajo el subtítulo "Otra experiencia" / "Other experience", una línea cada una: `título | empresa | fechas`, sin bullets. La web y LinkedIn no cambian su forma de mostrarlas. Etiqueta nueva en `lib/cv/labels.ts`: `otherExperience`.

## Contenido

Todo texto va en ES y EN. Los textos de abajo son la propuesta final; el implementador los copia tal cual salvo ajustes de longitud para respetar 2 páginas (en ese caso, recorta bullets de certificaciones primero).

### Titular

- ES: `Junior DevOps Engineer | Redes, Infraestructura & Desarrollo con IA`
- EN: `Junior DevOps Engineer | Networking, Infrastructure & AI-assisted Development`

### Perfil (3 párrafos; `highlight`: "agentes de IA" / "AI agents")

1. ES: "Junior DevOps Engineer en prácticas en Cívica, con base sólida en redes (TCP/IP, routing, VLANs) y administración de sistemas Linux."
   EN: "Junior DevOps Engineer, currently interning at Cívica, with a solid networking foundation (TCP/IP, routing, VLANs) and Linux systems administration."
2. ES: "Trabajo con infraestructura como código (Terraform, Ansible), CI/CD, contenedores, Kubernetes y GitOps, tanto en la empresa como en mi homelab sobre Proxmox."
   EN: "I work with infrastructure as code (Terraform, Ansible), CI/CD, containers, Kubernetes and GitOps, both at work and in my Proxmox homelab."
3. ES: "Desarrollo con agentes de IA siguiendo un flujo disciplinado: especificación, plan, TDD y revisión de código. Así he llevado a producción dos productos SaaS propios."
   EN: "I build software with AI agents following a disciplined workflow: specification, plan, TDD and code review. That is how I have shipped two SaaS products of my own to production."

### Experiencia

1. `civica` (nuevo, primero), `show: [web, cv, linkedin]`
   - title: "Prácticas DevOps" / "DevOps Intern"; company: `Cívica`; dates: "Junio 2026 – Actualidad" / "June 2026 – Present"
   - bullets:
     - ES: "Desarrollo de una plataforma interna que gestiona con Terraform la infraestructura de Snowflake y de la plataforma dbt."
       EN: "Development of an internal platform that manages Snowflake and dbt platform infrastructure with Terraform."
     - ES: "Participación en despliegues de aplicaciones mediante flujos de CI/CD."
       EN: "Participation in application deployments through CI/CD pipelines."
   - web: sin texto propio (usa los bullets).
2. `ramilux`, `querkus-ski`, `querkus-coordinator`: sin cambios de texto, con `compact: true`.

### Proyectos (orden: Portal Pisos, Ski SaaS, Homelab), todos `show: [web, cv, linkedin]`

1. `pisos` (nuevo)
   - name: "Portal Pisos | SaaS para propietarios" / "Portal Pisos | SaaS for landlords"
   - role: "Full Stack Developer"; href: `https://pisos.vesotel.com`
   - bullets:
     - ES: "Aplicación web en producción para propietarios con pisos alquilados: inmuebles, inquilinos y contratos, suministros, cobros y gastos en un solo sitio."
       EN: "Web application in production for landlords with rented flats: properties, tenants and leases, utilities, income and expenses in one place."
     - ES: "Next.js, Better Auth (email y Google), Drizzle ORM y PostgreSQL; primera versión publicada tres días después del primer commit."
       EN: "Next.js, Better Auth (email and Google), Drizzle ORM and PostgreSQL; first release shipped three days after the first commit."
   - web: ES "Rol: Full Stack Developer. SaaS en producción (pisos.vesotel.com) para gestionar inmuebles alquilados: inquilinos, contratos, suministros, cobros y gastos. Next.js, Drizzle y PostgreSQL." / EN equivalente.
2. `vesotel` (actualizado)
   - name: "Ski Vesotel | SaaS de gestión de jornadas" / "Ski Vesotel | Work-log management SaaS"
   - role: "Full Stack Developer"; href: `/proyectos/vesotel`
   - bullets:
     - ES: "SaaS multiempresa para registrar jornadas y calcular su facturación, con FastAPI, Next.js, PostgreSQL y Redis en contenedores."
       EN: "Multi-tenant SaaS to log work shifts and calculate billing, built with FastAPI, Next.js, PostgreSQL and Redis in containers."
     - ES: "Cambio de empresa y rol sin cerrar sesión, impersonación para auditoría y 2FA TOTP con secretos cifrados."
       EN: "Company and role switching without logging out, impersonation for auditing, and TOTP 2FA with encrypted secrets."
     - ES: "Versionado SemVer, imágenes en GHCR y despliegue controlado por versión en Komodo, con más de 600 commits."
       EN: "SemVer releases, images on GHCR and version-pinned deployment with Komodo, with over 600 commits."
   - web: ES "Rol: Full Stack Developer. SaaS multiempresa (FastAPI + Next.js) con 2FA, impersonación y cambio de contexto. Releases SemVer, imágenes en GHCR y despliegue en Komodo." / EN equivalente.
3. `server` (actualizado)
   - name: "Homelab | Proxmox, GitOps & Kubernetes" (ES y EN)
   - role: "Network Architect & SysAdmin"; href: `/proyectos/server`
   - bullets:
     - ES: "Clúster Proxmox con red segmentada en MikroTik (VLANs y subredes aisladas) y proxy inverso con TLS automatizado."
       EN: "Proxmox cluster with a segmented MikroTik network (VLANs and isolated subnets) and a reverse proxy with automated TLS."
     - ES: "Servicios desplegados por GitOps con Komodo: el repositorio es la fuente de verdad (Forgejo, Vaultwarden, monitorización, Home Assistant, entre otros)."
       EN: "Services deployed through GitOps with Komodo, with the repository as the source of truth (Forgejo, Vaultwarden, monitoring, Home Assistant, among others)."
     - ES: "Clúster Kubernetes con kubeadm y Ansible (containerd, Calico, nodos dedicados por función)."
       EN: "Kubernetes cluster built with kubeadm and Ansible (containerd, Calico, nodes dedicated by role)."
   - web: ES "Rol: Network Architect & SysAdmin. Clúster Proxmox con red segmentada en MikroTik, servicios por GitOps con Komodo y un clúster Kubernetes montado con kubeadm y Ansible." / EN equivalente.

### Skills (una lista por categoría, `show: [web, cv, linkedin]`; se eliminan las entradas `*-web` y `*-cv`)

| id | label ES / EN | items |
|----|---------------|-------|
| `networking` | Redes / Networking | TCP/IP, Routing, VLANs / Subnets, MikroTik, DNS, VPN, SSH |
| `devops` | DevOps & Infraestructura / DevOps & Infrastructure | Terraform, Ansible, Kubernetes, Docker, Komodo (GitOps), GitHub / Forgejo Actions, Proxmox VE, Linux |
| `development` | Desarrollo / Development | Python, FastAPI, TypeScript, Next.js, PostgreSQL, REST APIs |
| `ai` | IA aplicada / Applied AI | AI agents (Claude Code), Spec-driven development, TDD, Prompt Engineering |

Los items son texto plano compartido entre idiomas, por eso van en inglés técnico.

La rejilla de skills de la web pasa de 3 a 4 columnas (`md:grid-cols-2 lg:grid-cols-4`), con un estilo de color más por posición. Los tags de idioma dejan de pegarse a la última tarjeta: se pintan en una línea propia "Idiomas" / "Languages" bajo la rejilla (corrige un menor diferido del ciclo 1). Etiqueta nueva en `lib/i18n`: `home.skills.languages`.

### Formación

- `ugr`: dates "Sept 2021 – Actualidad (TFG en curso)" / "Sept 2021 – Present (final project in progress)".
- Resto sin cambios.

## Web (home)

- Tres tarjetas de proyecto en el BentoGrid, estilos por posición: Portal Pisos `col-span-3 lg:col-span-2` (etiqueta de fondo "SAAS", degradado esmeralda), Ski `col-span-3 lg:col-span-1` ("DEV"), Homelab `col-span-3` ("NET"). Si el `href` empieza por `http`, el enlace abre en pestaña nueva.
- Experiencia: 4 tarjetas (Cívica primero) en rejilla `md:grid-cols-2`, con un cuarto estilo de icono (`ServerIcon`, violeta) para Cívica en primera posición.

## Verificación

- `npm test` en verde, con tests nuevos para `compact` (esquema y que la página del CV agrupe las entradas compactas) y el test de contenido actualizado (4 experiencias, 3 proyectos, Cívica primera).
- `npm run build`: dos PDF de 2 páginas como máximo. Revisión visual de ambos PDF y captura de la home en ES y EN.
- `npm run linkedin`: sin avisos de longitud.
- Ningún texto menciona el módulo Recibos ni datos no verificados.
