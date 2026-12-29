import { Dictionary } from "./types";

export const es: Dictionary = {
  home: {
    hero: { cvButton: "Curriculum PDF", contactButton: "Contactar" },
    about: { title: "Perfil Profesional" },
    education: { title: "Formación y Certificaciones", certification: "Certificación", issued: "Emitida en", viewCredential: "Ver Credencial" },
    projects: { title: "Proyectos Destacados (Hands-on Experience)", cta: "Ver Detalles" },
    skills: { languages: "Idiomas" },
    experience: { title: "Experiencia Profesional" },
    contact: {
      title: "¿Hablamos?",
      subtitle: "Estoy disponible para nuevas oportunidades y colaboraciones. No dudes en contactarme.",
      button: "Contactar",
      dialog: {
        title: "Contacto",
        subtitle: "Puedes escribirme por correo o directamente por WhatsApp.",
        emailLabel: "Correo electrónico",
        sendEmail: "Enviar correo",
        copy: "Copiar",
        copied: "Copiado",
        whatsappLabel: "WhatsApp",
        openWhatsapp: "Abrir WhatsApp",
        close: "Cerrar",
      },
    },
    footer: "Diseñado y Desarrollado por mí.",
  },
  server: {
    back: "Volver al Portfolio",
    title: "Homelab | Proxmox, GitOps & Kubernetes",
    subtitle: "Mi laboratorio doméstico: un clúster Proxmox con red segmentada, servicios desplegados con GitOps desde un repositorio y un clúster Kubernetes aparte para practicar.",
    layers: {
      title: "Capas de la infraestructura",
      desc: "De abajo arriba, cada capa se apoya en la anterior.",
      items: [
        { name: "Hipervisor", desc: "Proxmox VE en clúster, con plantillas cloud-init para crear máquinas rápidamente y backups vzdump semanales." },
        { name: "Red segmentada", desc: "MikroTik con VLANs: las subredes del laboratorio quedan aisladas de la red doméstica." },
        { name: "Base gestionada a mano", desc: "Komodo Core en su propio LXC con FerretDB sobre Postgres 17, Nginx Proxy Manager con TLS y un túnel de acceso." },
        { name: "GitOps", desc: "Stacks Docker desplegados por Komodo a partir de un repositorio Git." },
        { name: "Laboratorio Kubernetes", desc: "Clúster aparte, no gestionado por Komodo; proyecto pausado para aprender, sin nada desplegado." },
      ],
    },
    gitops: {
      title: "GitOps con Komodo",
      desc: "Un Resource Sync lee el fichero de stacks del repositorio, que declara el repo y un stack por servicio. El repositorio es la fuente de verdad.",
      flowTitle: "Flujo de cambio",
      flow: ["Commit y push", "Refresh del Sync", "Revisar el diff", "Execute Change", "Deploy"],
      noWebhook: "Sin webhook: nada se aplica solo, y el borrado automático del Sync está desactivado.",
      secrets: "Los secretos viven fuera de git: los compose usan variables y Komodo las rellena desde variables marcadas como secretas.",
      fallback: "Plan B sin Komodo: docker compose up -d con un .env local.",
    },
    services: {
      title: "Servicios",
      desc: "Los servicios que corren hoy como stacks.",
      items: [
        { name: "Home Assistant", tag: "Domótica", desc: "Automatización del hogar." },
        { name: "Firefly III", tag: "MariaDB", desc: "Finanzas personales." },
        { name: "Vaultwarden", tag: "Contraseñas", desc: "Gestor de contraseñas, con backup diario al NAS." },
        { name: "Docmost", tag: "Postgres + Redis", desc: "Wiki." },
        { name: "Monitorización", tag: "Grafana, Prometheus, Loki", desc: "Grafana, Prometheus, Loki, Alloy, node-exporter y cAdvisor." },
        { name: "Forgejo", tag: "Postgres", desc: "Git autoalojado." },
        { name: "Semaphore", tag: "Postgres", desc: "Interfaz para ejecutar Ansible." },
      ],
    },
    k8s: {
      title: "Laboratorio Kubernetes",
      statusBadge: "Pausado · aprendizaje",
      desc: "Proyecto pausado pensado para aprender: clúster montado con kubeadm y automatizado con Ansible, separado del resto del homelab. Por ahora no hay nada desplegado en él.",
      stack: [
        { name: "Kubernetes 1.37", desc: "Instalado con kubeadm." },
        { name: "containerd 2.4", desc: "Runtime de contenedores." },
        { name: "Calico 3.33", desc: "Red de pods en modo VXLAN." },
        { name: "local-path", desc: "StorageClass por defecto." },
      ],
      nodesTitle: "Nodos (Debian 13)",
      nodes: [
        "1 control plane.",
        "Worker apps.",
        "Worker monitoring, con un taint dedicado.",
        "Un worker de IA previsto.",
      ],
      ansibleTitle: "Automatización con Ansible",
      ansible: "El playbook site.yml es idempotente y aplica los roles common, containerd, kube_packages (con versiones fijadas), control_plane, workers (join, labels y taints) y addons. reset.yml exige confirmación antes de actuar.",
      nextTitle: "Próximos pasos",
      next: ["kube-prometheus-stack", "Ingress", "Una aplicación de prueba", "Un upgrade menor del clúster"],
    },
    backups: {
      title: "Backups",
      items: [
        "vzdump semanal en Proxmox.",
        "Backup diario de Vaultwarden al NAS.",
        "Los datos de los stacks no están en git.",
      ],
    },
    mikrotik: {
      title: "Gestión de routers MikroTik",
      desc: "Panel web propio para gestionar el inventario Ansible de unos 90 routers MikroTik: estado de versiones de RouterOS y RouterBOOT, actualizaciones, ejecución de playbooks y comandos en todos a la vez, y edición del inventario.",
      imageAlt: "Panel de gestión Ansible con el estado de versiones de los routers MikroTik",
      caption: "Dashboard del panel. Los nombres de los routers y de los grupos están sustituidos por nombres genéricos.",
    },
  },
  vesotel: {
    back: "Volver al Portfolio",
    title: "Ski Vesotel | SaaS de gestión de jornadas",
    subtitle: "SaaS multiempresa para registrar jornadas y work logs, pensado para escuelas de esquí, clases particulares y jornadas laborales.",
    users: "Tres tipos de usuario: administradores de plataforma, managers de empresa y trabajadores.",
    openApp: "Abrir la aplicación",
    repoLink: "Ver el repositorio",
    agentsLink: "Flujo de agentes",
    stats: [
      { value: "Mar 2026", label: "Inicio del proyecto" },
      { value: "1.103", label: "Commits" },
      { value: "1.0.0", label: "Primera versión estable (10 dic 2026)" },
      { value: "14", label: "ADRs" },
      { value: "3.000+", label: "Tests automáticos (pytest y Vitest)" },
    ],
    stack: {
      title: "Stack",
      items: [
        { name: "Backend", desc: "Python 3.12, FastAPI 0.135, SQLAlchemy 2.0, Pydantic 2 y Alembic." },
        { name: "Frontend", desc: "Next.js 16, React 19, TypeScript, Tailwind 4 y TanStack Query." },
        { name: "Datos", desc: "PostgreSQL 16 y Redis 7." },
        { name: "Gateway", desc: "nginx 1.25 como único punto de entrada." },
      ],
    },
    architecture: {
      title: "Arquitectura",
      desc: "Despliegue con Docker Compose en siete contenedores y dos redes.",
      containers: [
        { name: "postgres", desc: "Base de datos principal." },
        { name: "redis", desc: "Estado temporal y cachés." },
        { name: "migrate", desc: "Se ejecuta una sola vez con alembic upgrade head. El backend solo arranca si termina bien." },
        { name: "backend", desc: "API FastAPI con healthcheck en /health." },
        { name: "frontend", desc: "Aplicación Next.js." },
        { name: "gateway", desc: "Enruta /api al backend y el resto al frontend." },
        { name: "pgbackups", desc: "Copias de seguridad programadas de PostgreSQL." },
      ],
      networksTitle: "Redes",
      networks: [
        { name: "Red de aplicación", desc: "Conecta gateway, frontend y backend." },
        { name: "Red de base de datos (internal)", desc: "Postgres, Redis y backups no salen a la red de aplicación. El backend está en ambas." },
      ],
      access: "Acceso público: proxy público, túnel SSH inverso, proxy inverso local y gateway.",
    },
    features: {
      title: "Funciones",
      items: [
        { name: "Cambio de empresa sin cerrar sesión", desc: "La empresa activa sale del claim cid del token, validado contra la membresía, nunca de la URL." },
        { name: "Jornadas y tarifas", desc: "Tarifas por miembro y tipo, impuestos y cálculo en Decimal con redondeo ROUND_HALF_UP, con recálculo y previsualización." },
        { name: "Invitaciones por correo", desc: "Token con hash SHA-256 que caduca a los 7 días." },
        { name: "Planes y módulos", desc: "Suscripción por pista (verde, azul, roja o personalizado) con límites." },
        { name: "Informes", desc: "Dashboard, informe PDF de empresa y parte diario." },
        { name: "Administración de plataforma", desc: "Empresas, membresías, usuarios, módulos y auditoría." },
        { name: "Suplantación de solo lectura", desc: "Sesión de 10 minutos, auditada, para soporte." },
      ],
    },
    security: {
      title: "Seguridad",
      items: [
        { name: "JWT RS256 en cookie HttpOnly", desc: "Token mínimo (sub, cid, scope, exp) y rol leído de la base de datos en cada petición. Claves RSA fijas obligatorias en producción." },
        { name: "2FA TOTP", desc: "Token intermedio de 5 minutos y secretos cifrados con Fernet." },
        { name: "Sesiones", desc: "Hash SHA-256 del refresh token y revocación." },
        { name: "Auditoría", desc: "Registro de acciones, incluida la suplantación." },
        { name: "IP real y rate limit", desc: "IP real tras proxies de confianza (rechaza 0.0.0.0/0) y límite por IP en el gateway: auth 10/min, refresh 60/min, API 600/min, con respuesta 429." },
      ],
    },
    cicd: {
      title: "CI/CD y releases",
      items: [
        { name: "CI en cada PR", desc: "Backend: Ruff, migraciones en Postgres 16 y pytest en paralelo. Frontend: lint, tsc, Vitest y next build. Con filtro por rutas." },
        { name: "Rama develop", desc: "Publica imágenes X.Y.Z-dev.N en GHCR, crea el tag y despliega en dev por webhook firmado con HMAC-SHA256 a Komodo." },
        { name: "Rama main", desc: "Publica vX.Y.Z y el tag git. Producción se despliega cambiando IMAGE_TAG en Komodo (obligatorio, sin latest)." },
        { name: "Rollback", desc: "Volver al IMAGE_TAG anterior." },
        { name: "Migraciones con riesgo", desc: "Backup previo, script de reparación con --dry-run por defecto y ensayo con una copia anonimizada." },
        { name: "Backups", desc: "pg_dump diario con retención de 7 diarios, 4 semanales y 3 mensuales, guardado en el NAS." },
      ],
    },
    adrs: {
      title: "Decisiones de arquitectura (ADRs)",
      items: [
        { id: "0001", desc: "Versionado SemVer con versiones -dev.N en desarrollo." },
        { id: "0002", desc: "Ramas main (producción) y develop (integración) con PR." },
        { id: "0003", desc: "JWT RS256 en cookie HttpOnly, token mínimo y roles desde la base de datos." },
        { id: "0004", desc: "Aislamiento multiempresa por el claim cid." },
        { id: "0005", desc: "Matriz de permisos única en código." },
        { id: "0006", desc: "Backend organizado por contexto en vez de por capa." },
        { id: "0007", desc: "Límite de 300 líneas por fichero y 120 por caso de uso, comprobado en CI." },
        { id: "0008", desc: "API v2 en snake_case conviviendo con v1 durante la migración." },
        { id: "0009", desc: "Modo de empresa gestionada o autónoma." },
        { id: "0010", desc: "Migraciones con paso previo y script de reparación idempotente." },
        { id: "0011", desc: "Rate limit por IP en el gateway (y por cuenta, pendiente)." },
        { id: "0012", desc: "Suplantación de solo lectura auditada para soporte." },
      ],
    },
    database: {
      title: "Estructura de datos (PostgreSQL 16)",
      desc: "Esquema gestionado con SQLAlchemy y Alembic. Las columnas JSONB permiten que cada empresa configure impuestos, tipos de jornada y ajustes sin cambiar el esquema. Los ejemplos son ficticios.",
      enumsTitle: "Tipos enumerados",
      enums: [
        { name: "userrole", desc: "Rol global del usuario: admin (administrador de plataforma) o user." },
        { name: "companyrole", desc: "Rol dentro de una empresa: admin, manager (responsable) o worker (trabajador)." },
        { name: "subscriptionstatus", desc: "Estado de una suscripción a módulo: active, trial, cancelled o expired." },
      ],
      tablesTitle: "Diagrama entidad-relación",
      hint: "Pulsa en cualquier tabla para ver sus columnas, relaciones y ejemplos JSONB.",
      columnsCount: "columnas",
      relationsLabel: "Relaciones",
      coreLabel: "Núcleo",
      closeLabel: "Cerrar",
      columnsLabel: "Columnas del esquema",
      columnHeader: "Columna",
      typeHeader: "Restricciones / Tipo",
      jsonbLabel: "Uso de columnas JSONB",
      exampleLabel: "Ejemplo JSON",
      tables: [
        {
          id: "users",
          name: "users",
          desc: "Usuarios registrados. Guarda credenciales, rol global y estado de 2FA. El email es único sin distinguir mayúsculas. La empresa activa ya no se guarda aquí: sale del token.",
          columns: "id (PK, uuid) • email (unique, lower) • hashed_password • first_name • last_name • role (userrole enum) • is_active • must_change_password • is_2fa_enabled • otp_secret (cifrado Fernet) • created_at • updated_at",
        },
        {
          id: "companies",
          name: "companies",
          desc: "Empresas (escuelas de esquí u otros negocios). La configuración fiscal, los tipos de jornada y los ajustes viven en columnas JSONB. is_managed distingue empresa gestionada de autónoma.",
          columns: "id (PK, uuid) • name (varchar 120) • tax_config (JSONB) • worklog_definitions (JSONB) • settings (JSONB) • is_active • is_managed • created_at • updated_at",
          jsonb: [
            {
              name: "tax_config",
              desc: "Impuestos de la empresa: nombre libre (1 a 50 caracteres) y tasa entre 0 y 1, con un máximo de 20 entradas. Vacío o NULL significa sin impuestos.",
              example: `{
  "IRPF": 0.15,
  "Seguridad Social": 0.0648
}`,
            },
            {
              name: "worklog_definitions",
              desc: "Tipos de jornada de la empresa. Cada uno define su unidad (hours, days o fixed), la etiqueta, las opciones y si está activo.",
              example: `{
  "particular": {
    "unit": "hours",
    "label": "Clase particular",
    "options": ["Coordinación"],
    "is_active": true
  },
  "cursillo": {
    "unit": "days",
    "label": "Cursillo",
    "options": [],
    "is_active": true
  }
}`,
            },
            {
              name: "settings",
              desc: "Ajustes de la empresa: valor bruto o neto por defecto para los miembros nuevos. El bloque _platform, que solo edita el administrador de plataforma, guarda el plan, los límites y los módulos activos.",
              example: `{
  "default_is_gross": true,
  "_platform": {
    "plan": "pista_azul",
    "limits": { "max_monitors": 25, "max_managers": 2 },
    "modules": { "reports": true, "worker_daily_report": true }
  }
}`,
            },
          ],
        },
        {
          id: "companyMembers",
          name: "company_members",
          desc: "Relación muchos a muchos entre usuarios y empresas, con clave primaria compuesta (user_id + company_id). Define el rol en la empresa, el orden de listado y las tarifas del contrato del miembro.",
          columns: "user_id (PK, FK → users) • company_id (PK, FK → companies) • role (companyrole enum, default: worker) • is_active • sort_order (default: 1000) • rates_config (JSONB) • settings (JSONB) • joined_at • updated_at",
          jsonb: [
            {
              name: "rates_config",
              desc: "Tarifas del miembro por tipo de jornada: tarifa base, si es bruta, sustituciones de impuestos por nombre (un valor null no sustituye) y extras con importe y modo por unidad.",
              example: `{
  "particular": {
    "base_rate": 24.0,
    "is_gross": true,
    "tax_overrides": { "IRPF": 0.02 },
    "extras": {
      "Coordinación": { "value": 5.0, "per_unit": false }
    }
  }
}`,
            },
            {
              name: "settings",
              desc: "Preferencias del miembro en la empresa. Solo admite una lista blanca de claves (notifications, ui_preferences, allow_tutorial y allow_coordination) y un tamaño máximo.",
              example: `{
  "ui_preferences": { "theme": "dark" },
  "notifications": { "email": true }
}`,
            },
          ],
        },
        {
          id: "workLogs",
          name: "work_logs",
          desc: "Jornadas registradas. Cada fila guarda fechas, horas, duración e importes bruto y neto calculados, junto con un snapshot del cálculo para que cambiar tarifas no altere registros antiguos. Índices por empresa y fecha y por usuario y fecha.",
          columns: "id (PK, uuid) • user_id (FK → users) • company_id (FK → companies) • type • start_date • end_date (>= start_date) • start_time • end_time • duration (numeric) • net_amount (numeric) • gross_amount (numeric) • extra_data (JSONB) • description • calculation_snapshot (JSONB) • created_at • updated_at",
          jsonb: [
            {
              name: "extra_data",
              desc: "Datos adicionales de la jornada. Las opciones marcadas (extras de la tarifa) se guardan bajo la clave opciones.",
              example: `{
  "opciones": {
    "Coordinación": true
  }
}`,
            },
            {
              name: "calculation_snapshot",
              desc: "Copia inmutable del cálculo: líneas del desglose, unidad, tipo bruto o neto e impuestos efectivos aplicados.",
              example: `{
  "version": "2.3-free-taxes",
  "lines": [
    { "type": "income", "label": "Clase particular", "value": 108.0 },
    { "type": "subtotal", "label": "Total Bruto", "value": 108.0 },
    { "type": "tax", "code": "IRPF", "label": "IRPF (15.0%)", "value": -16.2 },
    { "type": "tax", "code": "Seguridad Social", "label": "Seguridad Social (6.48%)", "value": -7.0 },
    { "type": "total", "label": "Total Neto a Percibir", "value": 84.8 }
  ],
  "metadata": { "unit": "hours", "is_gross": true },
  "tax_applied": { "IRPF": 0.15, "Seguridad Social": 0.0648 }
}`,
            },
          ],
        },
        {
          id: "userSessions",
          name: "user_sessions",
          desc: "Sesiones activas. Solo se guarda el hash SHA-256 del refresh token, con caducidad y revocación individual.",
          columns: "id (PK, uuid) • user_id (FK → users) • refresh_token_hash (unique) • expires_at • revoked_at • device_name • ip_address • is_active • last_active • created_at",
        },
        {
          id: "auditLogs",
          name: "audit_logs",
          desc: "Auditoría de acciones de plataforma y de empresa (cambios de configuración, miembros, suplantación). Registra quién actuó, sobre quién y los valores anterior y nuevo.",
          columns: "id (PK, uuid) • action • actor_user_id (FK → users) • company_id • target_user_id • old_value (JSONB) • new_value (JSONB) • reason • extra_data (JSONB) • created_at",
          jsonb: [
            {
              name: "old_value / new_value",
              desc: "Estado anterior y posterior del dato modificado, por ejemplo en una acción company.tax_config_changed.",
              example: `{
  "old_value": { "IRPF": 0.15 },
  "new_value": { "IRPF": 0.16 }
}`,
            },
            {
              name: "extra_data",
              desc: "Contexto adicional de la acción, por ejemplo el destinatario en una suplantación.",
              example: `{
  "target_email": "worker@example.test"
}`,
            },
          ],
        },
        {
          id: "appModules",
          name: "app_modules",
          desc: "Catálogo de módulos de la plataforma. Solo el administrador de plataforma crea o edita módulos.",
          columns: "id (PK, uuid) • code_name (unique) • name • description • is_active • created_at • updated_at",
        },
        {
          id: "moduleSubscriptions",
          name: "module_subscriptions",
          desc: "Suscripción de una empresa a un módulo del catálogo, con estado y caducidad opcional. Un índice único parcial impide dos suscripciones activas del mismo módulo en la misma empresa.",
          columns: "id (PK, uuid) • module_id (FK → app_modules) • company_id (FK → companies) • status (subscriptionstatus enum) • expires_at • notes • created_at • updated_at",
        },
        {
          id: "companyInvitations",
          name: "company_invitations",
          desc: "Invitaciones de un solo uso por correo para unirse a una empresa. Solo se guarda el hash del token. Un índice único parcial evita dos invitaciones pendientes al mismo correo en la misma empresa.",
          columns: "id (PK, uuid) • company_id (FK → companies) • email • token_hash (unique) • invited_by_user_id (FK → users) • expires_at • accepted_at • accepted_by_user_id (FK → users) • cancelled_at • created_at • updated_at",
        },
      ],
    },
    note: "Proyecto en producción real. La documentación completa incluye configuración sensible que se ha omitido a propósito.",
  },
  pisos: {
    back: "Volver al Portfolio",
    title: "Portal Pisos | SaaS para propietarios",
    subtitle: "Reúne en un solo sitio lo que un propietario con uno a tres pisos alquilados lleva en Excel, papel o carpetas. Es gratis.",
    openApp: "Abrir la aplicación",
    stats: [
      { label: "Primer commit", value: "9 nov 2026" },
      { label: "v0.1.0 (3 días después)", value: "12 nov 2026" },
      { label: "En producción", value: "v0.5.0" },
      { label: "Commits", value: "111" },
    ],
    features: {
      title: "Funciones",
      items: [
        "Inmuebles con ficha y comparativa entre pisos.",
        "Contratos de suministros, internet y seguros, con histórico.",
        "Inquilinos y contratos de alquiler con varios cotitulares.",
        "Ingresos y gastos con categorías, filtros y exportación CSV.",
        "Cobro de alquiler con renta y suministros repercutidos.",
        "Apuntes recurrentes.",
        "Enlaces con nombre a documentos, sin subir ficheros.",
        "Avisos de vencimiento.",
        "Tutorial guiado y ayuda por página.",
        "Registro con email o Google.",
        "Exportación de datos y borrado de cuenta.",
        "Módulos opcionales.",
      ],
    },
    stack: {
      title: "Stack",
      items: [
        { name: "Next.js 16", desc: "App Router y server actions, con React 19 y TypeScript." },
        { name: "Better Auth", desc: "Autenticación con email y Google." },
        { name: "Drizzle ORM y Zod", desc: "Acceso a datos y validación." },
        { name: "PostgreSQL 16", desc: "Base de datos relacional." },
        { name: "Tailwind 4, Radix UI y shadcn/ui", desc: "Interfaz y componentes." },
        { name: "PostHog", desc: "Errores y analítica sin cookies." },
        { name: "Vitest y Playwright", desc: "Tests unitarios y end-to-end." },
      ],
    },
    architecture: {
      title: "Arquitectura y seguridad",
      desc: "Monolito Next.js organizado en capas: domain (reglas puras), features, server y app. Todo el aislamiento se hace por owner_id en cada consulta, sin RBAC, y el panel de administración solo ve metadatos.",
      items: [
        { name: "postgres", desc: "Base de datos." },
        { name: "migrate", desc: "Se ejecuta una sola vez antes de la aplicación." },
        { name: "app", desc: "Sistema de ficheros de solo lectura, cap_drop: ALL, no-new-privileges y usuario no root." },
        { name: "gateway", desc: "nginx sin root y único puerto publicado: rate limit en /api/auth (30/min), HSTS, X-Frame-Options DENY y CSP con nonce en la app." },
        { name: "backup", desc: "Copia diaria al NAS (7 diarias y 4 semanales)." },
      ],
      access: "Acceso: VPS, túnel SSH inverso, proxy local y gateway.",
    },
    quality: {
      title: "Calidad y CI/CD",
      items: [
        { name: "Runner autoalojado", desc: "CI en cada PR: tests de estructura, markdownlint, comprobación de enlaces, lint y typecheck." },
        { name: "Tests", desc: "Vitest (91 ficheros de test) y E2E con Playwright (26 specs) contra un Postgres real." },
        { name: "Despliegue", desc: "develop despliega en dev y main en producción mediante webhook firmado a Komodo; el deploy de producción verifica que /api/health sirve la versión nueva." },
        { name: "Versionado", desc: "SemVer y CHANGELOG (Keep a Changelog)." },
      ],
    },
    decisions: {
      title: "Decisiones",
      items: [
        "Next.js fullstack, sin API separada.",
        "Aislamiento por propietario.",
        "Documentos como enlaces, no como ficheros subidos.",
        "Reglas de negocio puras, con IDs citados en el código y los tests.",
        "Prototipos HTML en lugar de Figma.",
        "Módulos con catálogo en base de datos.",
        "Contenedores endurecidos.",
        "Analítica sin cookies.",
      ],
    },
  },
  agents: {
    back: "Volver al Portfolio",
    title: "Flujo de agentes | Implementación autónoma con límites",
    subtitle: "Cómo trabajo con agentes de IA en Ski Vesotel: cada tarea es una issue, se implementa con TDD en un entorno aislado, la revisan otros agentes y yo conservo la decisión de lo que llega a producción.",
    projectLink: "Ver el proyecto Ski Vesotel",
    stats: [
      { value: "1.103", label: "Commits del repositorio" },
      { value: "6", label: "Subagentes con rol y modelo definidos" },
      { value: "14", label: "Skills que automatizan el ciclo" },
      { value: "2", label: "Issues en curso como máximo" },
    ],
    rules: {
      title: "Una sola fuente de reglas",
      desc: "Los agentes no deducen cómo trabajar: lo leen. Un fichero versionado en el repositorio fija las reglas y todo lo demás apunta a él.",
      items: [
        { name: "CLAUDE.md", desc: "Reglas obligatorias de Git, estilo, versionado y secretos, y la descripción del flujo. Es la única fuente de verdad." },
        { name: "AGENTS.md", desc: "Fichero corto para los agentes externos, que no leen CLAUDE.md por defecto. Solo apunta a él y repite las prohibiciones clave; las reglas no se duplican." },
        { name: "Documentación", desc: "Decisiones (ADR), dominio, flujo, operaciones y producto, con un índice que indica qué leer según la tarea." },
        { name: "Hooks y permisos", desc: "Las reglas críticas no dependen de que el agente las recuerde: las hacen cumplir hooks y permisos." },
      ],
    },
    lifecycle: {
      title: "Ciclo de una tarea",
      desc: "Toda tarea vive como issue y recorre los mismos pasos, cada uno con su skill.",
      steps: [
        { name: "/issue-create", desc: "La idea o el hallazgo se convierte en una issue en el backlog." },
        { name: "/issue-triage", desc: "Se completan contexto, reglas aplicables y criterios de aceptación. Con todo claro, la issue recibe la label listo." },
        { name: "/issue-start", desc: "Crea un worktree aislado desde origin/develop y lanza un agente con la tarea." },
        { name: "/issue-work", desc: "Plan, TDD, verificación, revisores, commit, PR y merge a develop si procede." },
        { name: "Archivar", desc: "Se archiva el worktree y se baja su stack Docker." },
        { name: "/release", desc: "PR de develop a main. El merge lo hago yo." },
      ],
      note: "Como máximo 2 issues en curso a la vez, sin compartir ficheros y con una sola migración activa.",
    },
    delegation: {
      title: "Delegación por niveles",
      desc: "El orquestador decide, verifica con un comando corto y habla conmigo. Lo mecánico va a un modelo barato y lo que exige criterio, a uno más capaz.",
      items: [
        { name: "backend-dev y frontend-dev", model: "Haiku", desc: "Implementan un encargo cerrado sin ampliar el alcance. Si es ambiguo, devuelven la duda." },
        { name: "tester", model: "Haiku", desc: "Escribe primero los tests (TDD), los ejecuta y cita el resultado real." },
        { name: "code-reviewer", model: "Sonnet", desc: "Revisa siempre y emite VEREDICTO: APTO o NO APTO, según criterios, alcance, aislamiento multiempresa y CHANGELOG." },
        { name: "security-reviewer", model: "Sonnet", desc: "Entra cuando el cambio toca autenticación, permisos, endpoints, gateway o secretos." },
        { name: "database-reviewer", model: "Sonnet", desc: "Entra cuando el cambio toca modelos, consultas o migraciones." },
        { name: "Agentes externos", model: "Orca", desc: "Codex, Cursor, Grok y Antigravity se lanzan uno por worktree. Los tres primeros solo reciben tareas acotadas y mecánicas." },
      ],
      rule: "Los subagentes no invocan a otros y cada uno devuelve un resultado breve y verificable. Al delegar paso rutas exactas, el criterio de aceptación y el comando de verificación, nunca un «lee la documentación».",
    },
    autonomy: {
      title: "Autonomía con límites",
      desc: "Una decisión de arquitectura (ADR) define hasta dónde llega el agente. Dentro de /issue-work puede cerrar el ciclo completo; fuera, solo por las vías previstas.",
      allowedTitle: "El agente puede",
      allowed: [
        "Hacer commit, push de su rama y abrir el PR a develop.",
        "Hacer merge commit a develop, solo con los checks en verde y el veredicto de los revisores en APTO.",
        "Lanzar por iniciativa propia las skills de commit, push y PR, y solo por esa vía.",
      ],
      reservedTitle: "Queda siempre en mis manos",
      reserved: [
        "El merge a main, es decir, lo que llega a producción.",
        "Cambiar hooks, skills y definiciones de agentes.",
        "Squash, rebase y force-push, prohibidos para todos.",
      ],
    },
    safeguards: {
      title: "Salvaguardas",
      items: [
        { name: "Ramas protegidas", desc: "main y develop no admiten push directo ni edición: lo bloquean hooks. Cada issue vive en su propia rama y worktree." },
        { name: "Secretos fuera del alcance", desc: "Un hook impide leer .env y las claves. Los tests generan sus credenciales al ejecutarse en lugar de llevarlas escritas." },
        { name: "Configuración protegida", desc: ".claude/ y .githooks/ están denegados para edición: un agente no puede relajar sus propias reglas." },
        { name: "Revisión independiente", desc: "Quien implementa no revisa. Con NO APTO se repite, con un máximo de 3 vueltas antes de marcar la issue como bloqueada." },
        { name: "Versionado ordenado", desc: "Los PR no tocan la versión: solo añaden su línea en el CHANGELOG. La versión la sube la skill de release." },
        { name: "Verificación propia", desc: "La sesión principal comprueba el resultado con git diff y los tests antes de darlo por bueno." },
      ],
    },
    worktrees: {
      title: "Un worktree por issue",
      desc: "Cada tarea se ejecuta en un entorno propio, fuera del checkout principal, que se queda siempre en develop.",
      items: [
        "Una rama con formato tipo/número-descripción, un worktree, una issue y un PR.",
        "Un script de setup genera el .env del worktree con puertos y nombre de proyecto propios, para que varios stacks Docker convivan.",
        "Al archivar, otro script baja el stack y borra sus volúmenes.",
        "Si el agente se detiene, deja commits wip locales y retoma donde lo dejó.",
      ],
    },
    limits: {
      title: "Lo que no delego",
      items: [
        "La decisión de publicar: el merge a main es siempre mío.",
        "El criterio sin revisión: diseño, seguridad y migraciones pasan siempre por un revisor.",
        "Los agentes externos de menor nivel solo reciben trabajo mecánico y acotado, con cuota limitada.",
      ],
    },
  },
};
