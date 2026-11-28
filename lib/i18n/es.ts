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
      button: "Enviar Email",
    },
    footer: "Diseñado y Desarrollado por mí.",
  },
  server: {
    back: "Volver al Portfolio",
    title: "Home Lab — Clúster Proxmox & Infraestructura",
    subtitle: "Infraestructura de servidores doméstica en proceso de migración a un clúster Proxmox de alta disponibilidad, gestionada mediante redes segmentadas y virtualización avanzada.",
    overview: {
      title: "Visión General",
      desc: "Mi Home Lab ha evolucionado desde un único servidor monolítico con Docker a un clúster Proxmox de 2 nodos físicos ubicados en mi domicilio. El objetivo es replicar un entorno empresarial real para aprendizaje continuo.",
      migration: "Actualmente estoy migrando servicios del servidor principal (stacks Docker) a máquinas virtuales dedicadas dentro del clúster Proxmox, ganando aislamiento, flexibilidad y resiliencia.",
    },
    proxmox: {
      title: "Clúster Proxmox VE",
      desc: "Plataforma de virtualización open-source que permite gestionar VMs (KVM) y contenedores LXC desde una interfaz web unificada.",
      node1: "Nodo 1 — Servidor principal del clúster. Aloja la mayoría de VMs de producción.",
      node2: "Nodo 2 — Segundo nodo físico. Permite distribución de carga y redundancia.",
      clusterNote: "La arquitectura de clúster permite migración en vivo de VMs entre nodos y gestión centralizada de recursos.",
    },
    networking: {
      title: "Arquitectura de Red",
      desc: "La segmentación de red es clave para aislar el tráfico del laboratorio de la red doméstica.",
      mikrotik: "Utilizo un router MikroTik como núcleo de la red, que me permite crear subredes dedicadas, configurar reglas de firewall avanzadas y gestionar el routing entre VLANs.",
      subnet: "Todos los servidores y VMs del Home Lab operan en una subred independiente, aislada de la red local doméstica (WiFi, dispositivos personales, etc.).",
      isolation: "Gracias a mis conocimientos de routing y switching, puedo levantar tantas VMs como necesite sin comprometer la seguridad ni el rendimiento de mi red local.",
    },
    vms: {
      title: "Máquinas Virtuales (KVM)",
      desc: "Cada VM cumple una función específica, aislando servicios y facilitando la gestión independiente.",
      nginxProxy: {
        name: "Nginx Proxy Manager",
        desc: "Proxy inverso con interfaz gráfica para gestionar certificados SSL (Let's Encrypt) y enrutar el tráfico entrante hacia los distintos servicios internos del laboratorio. Actúa como punto de entrada único.",
      },
      mediaServer: {
        name: "Media Server",
        desc: "VM dedicada para el stack de entretenimiento automatizado. Actualmente en proceso de migración desde el servidor principal a esta VM independiente para mejorar el aislamiento.",
        status: "En migración",
        services: ["Jellyfin", "Plex", "Radarr", "Sonarr", "Prowlarr", "Qbittorrent"],
      },
      dockerServices: {
        name: "Servicios Docker",
        desc: "VM polivalente para ejecutar múltiples contenedores Docker de herramientas de gestión y desarrollo.",
        firefly: {
          name: "Firefly III",
          desc: "Gestor de finanzas personales open-source. Consiste en una base de datos PostgreSQL y una interfaz web para registrar, categorizar y analizar ingresos, gastos y presupuestos.",
        },
        pgadmin: {
          name: "pgAdmin",
          desc: "Herramienta gráfica de administración de bases de datos PostgreSQL. Permite conectarme a todas mis bases de datos, visualizar esquemas, ejecutar consultas SQL y gestionar usuarios y permisos.",
        },
        odoo: {
          name: "Odoo ERP",
          desc: "Suite empresarial (ERP) open-source que integra módulos de CRM, contabilidad, inventario, RRHH y más. Lo utilizo como entorno de investigación para aprender cómo funcionan los sistemas ERP empresariales.",
        },
      },
      floci: {
        name: "Floci (AWS Local)",
        desc: "Servicio que replica los servicios de Amazon Web Services (AWS) de forma local. Permite simular servicios como S3, Lambda, DynamoDB, SQS y más sin coste alguno.",
        detail: "Lo utilizo para aprender y experimentar con la infraestructura cloud de AWS sin generar costes y sin exponer datos sensibles al exterior. Es ideal para pruebas de concepto y formación continua en cloud computing.",
      },
    },
    lxc: {
      title: "Contenedores LXC",
      desc: "Proxmox permite ejecutar contenedores Linux ligeros (LXC) que comparten el kernel del host, ofreciendo un rendimiento casi nativo con menor consumo de recursos que una VM completa. Los utilizo para servicios ligeros como Nginx Proxy Manager.",
    },
    legacy: {
      title: "Servidor Principal (Legacy)",
      desc: "El servidor original donde comenzó el Home Lab. Aún ejecuta algunos servicios Docker que se irán migrando progresivamente al clúster Proxmox.",
      services: {
        pihole: "Pi-hole — DNS Sinkhole que bloquea publicidad y rastreadores a nivel de red para todos los dispositivos conectados.",
        authentik: "Authentik — Proveedor de identidad (IdP) que ofrece Single Sign-On (SSO) mediante protocolos OIDC y SAML para todos los servicios del laboratorio.",
        homepage: "Homepage — Dashboard centralizado que muestra el estado de todos los servicios del Home Lab en una única interfaz.",
        portainer: "Portainer — Interfaz gráfica para gestión de contenedores Docker. Permite crear, monitorizar y administrar stacks sin usar la terminal.",
        uptimeKuma: "Uptime Kuma — Sistema de monitorización que verifica la disponibilidad de todos los servicios y envía alertas en caso de caída.",
        vaultwarden: "Vaultwarden — Gestor de contraseñas self-hosted compatible con Bitwarden. Almacena credenciales de forma cifrada y permite acceso desde múltiples dispositivos.",
        jupyter: "JupyterLab — Entorno interactivo de notebooks para análisis de datos, prototipado en Python y experimentación con Machine Learning.",
      },
    },
    note: "Este Home Lab demuestra la capacidad de diseñar, desplegar y mantener una infraestructura compleja con virtualización, redes segmentadas, servicios containerizados y flujos de trabajo profesionales — todo gestionado desde casa.",
  },
  vesotel: {
    back: "Volver al Portfolio",
    title: "Ski Vesotel",
    subtitle: "Plataforma SaaS multi-empresa de gestión integral para escuelas de esquí. Permite a los profesores registrar sus jornadas laborales (clases particulares, cursillos) y a la administración gestionar nóminas, tarifas dinámicas y usuarios con control de roles granular.",
    architecture: {
      title: "Arquitectura del Sistema",
      desc: "El sistema sigue una arquitectura de microservicios contenerizada con 4 servicios principales orquestados mediante Docker Compose:",
      frontend: {
        title: "Frontend",
        container: "Contenedor",
        framework: "Framework",
        port: "Puerto",
        build: "Build",
      },
      backend: {
        title: "Backend API",
        container: "Contenedor",
        framework: "Framework",
        db: "Base de Datos",
        auth: "Auth",
      },
      redis: {
        title: "Redis Cache",
        desc: "Caché en memoria y gestión de sesiones. Configurado con política LRU (Least Recently Used) y límite de 256MB para rate limiting y estados temporales.",
      },
      caption: "Diagrama de Arquitectura y Flujo de Datos",
    },
    saas: {
      title: "Funcionalidades Avanzadas SaaS",
      desc: "El sistema implementa patrones SaaS multi-tenant avanzados que permiten a múltiples empresas operar de forma independiente en la misma instancia.",
      dynamicScoping: {
        title: "Dynamic Scoping (Contexto Ágil)",
        desc: "Los usuarios pueden alternar entre diferentes empresas y roles sin cerrar sesión. El contexto activo (company_id y role) se almacena directamente en el JWT, y el endpoint /auth/switch-scope permite cambiar de contexto de forma dinámica. Todos los permisos se validan contra el scope activo del token.",
      },
      impersonation: {
        title: "Impersonación de Usuarios",
        desc: "Los administradores globales pueden auditar cuentas de usuario directamente. Al impersonar se guardan \"backup cookies\" de la sesión admin, y al terminar se restauran las credenciales originales sin re-autenticación. Todas las acciones bajo impersonación quedan registradas en la tabla AuditLog.",
      },
      twoFactor: {
        title: "Autenticación 2FA (TOTP)",
        desc: "Doble factor de autenticación mediante aplicaciones como Google Authenticator. Los secretos OTP se almacenan cifrados con AES (Fernet) en la base de datos, garantizando la seguridad incluso en caso de acceso no autorizado a la DB.",
      },
      sessionMgmt: {
        title: "Gestión de Sesiones (RS256)",
        desc: "JWT firmado con algoritmo asimétrico RS256 (clave privada para firmar, pública para verificar). Sistema de refresh tokens con revocación remota y seguimiento de dispositivos conectados (IP, nombre de dispositivo, última actividad).",
      },
    },
    database: {
      title: "Estructura de Datos (PostgreSQL 16)",
      desc: "Base de datos relacional gestionada mediante SQLAlchemy ORM y Alembic para control de versiones del esquema. Hace uso extensivo de columnas JSONB para configuraciones dinámicas, lo que permite a cada empresa personalizar tarifas, tipos de jornada y funcionalidades sin modificar el esquema.",
      enums: {
        title: "Tipos Enumerados",
        userrole: "userrole — Rol global del usuario en el sistema: admin (super administrador) o user (usuario estándar).",
        companyrole: "companyrole — Rol del usuario dentro de una empresa específica: admin (administrador), manager (supervisor/jefe) o worker (empleado).",
      },
      tables: {
        title: "Tablas del Esquema",
        users: {
          name: "users",
          desc: "Tabla central de usuarios registrados. Almacena credenciales, rol global, estado de 2FA y empresa por defecto. Cada usuario tiene un UUID como clave primaria.",
          columns: "id (PK, uuid) • email (unique) • hashed_password • first_name • last_name • role (userrole enum) • is_active • default_company_id (FK → companies) • must_change_password • is_2fa_enabled • otp_secret • created_at • updated_at",
        },
        companies: {
          name: "companies",
          desc: "Entidades empresariales (escuelas de esquí). Cada empresa tiene su propia configuración fiscal, definiciones de tipos de jornada y ajustes de funcionalidades, todo almacenado en columnas JSONB.",
          columns: "id (PK, uuid) • name • fiscal_id • tax_config (JSONB) • worklog_definitions (JSONB) • settings (JSONB) • created_at • updated_at",
          jsonb: {
            taxConfig: {
              name: "tax_config",
              desc: "Configuración fiscal de la empresa. Define las retenciones aplicables: seguridad social (ej: 6.48%) e IRPF base.",
              example: `{
  "social_security": 0.0648,
  "irpf_base": 0.15
}`,
            },
            worklogDefinitions: {
              name: "worklog_definitions",
              desc: "Define los tipos de jornada disponibles para los trabajadores de esa empresa. Cada tipo especifica su unidad (horas, días, fijo), etiqueta, campos extra y opciones.",
              example: `{
  "particular": {
    "unit": "hours",
    "label": "Particular",
    "fields": ["Punto de recogida"],
    "options": []
  },
  "cursillo": {
    "unit": "days",
    "label": "Cursillo",
    "fields": ["Nivel", "Ratio"],
    "options": ["Suplemento coordinación"]
  }
}`,
            },
            settings: {
              name: "settings",
              desc: "Ajustes globales de la empresa: modo de facturación (bruto/neto), margen de coste, funcionalidades habilitadas (cursillos, suplementos, coordinación, turnos nocturnos, punto de recogida), modo de entrada y tipos de tarifa permitidos.",
              example: `{
  "billing_mode": "gross",
  "cost_markup": 0.1,
  "features": {
    "cursillos": true,
    "supplements": true,
    "coordination": true,
    "night_shifts": false,
    "pickup_point": true
  },
  "input_mode": "manual",
  "allowed_rates": ["base", "extra"]
}`,
            },
          },
        },
        companyMembers: {
          name: "company_members",
          desc: "Tabla pivote Many-to-Many que vincula usuarios con empresas. Define el rol del usuario dentro de cada empresa y almacena la configuración de tarifas del contrato. Clave primaria compuesta (user_id + company_id).",
          columns: "user_id (PK, FK → users) • company_id (PK, FK → companies) • role (companyrole enum, default: worker) • is_active • rates_config (JSONB) • settings (JSONB) • joined_at • updated_at",
          jsonb: {
            ratesConfig: {
              name: "rates_config",
              desc: "Tarifas específicas del contrato de este usuario en esta empresa. Define la tarifa base por tipo de jornada, si es bruta o neta, y sobrecargas fiscales individuales (SS, IRPF, extras).",
              example: `{
  "particular": {
    "base_rate": 24.0,
    "is_gross": true,
    "tax_overrides": {
      "ss": null,
      "irpf": 0.025,
      "extra": 0.0
    }
  }
}`,
            },
            settings: {
              name: "settings",
              desc: "Ajustes específicos del usuario en esta empresa, como preferencias de UI (modo oscuro, vista por defecto) o configuración de notificaciones activas.",
              example: `{
  "ui_preferences": {
    "theme": "dark",
    "default_view": "calendar"
  },
  "notifications": {
    "email": true,
    "push": false
  }
}`,
            },
          },
        },
        workLogs: {
          name: "work_logs",
          desc: "Registro de jornadas laborales. Cada entrada representa un día o período de trabajo con cálculo automático de importes brutos y netos. Incluye un snapshot histórico de toda la configuración usada en el cálculo para garantizar integridad.",
          columns: "id (PK, uuid) • user_id (FK → users) • company_id (FK → companies) • type • start_date • end_date • start_time • end_time • duration (numeric) • net_amount (numeric) • gross_amount (numeric) • extra_data (JSONB) • description • calculation_snapshot (JSONB) • created_at • updated_at",
          jsonb: {
            extraData: {
              name: "extra_data",
              desc: "Datos dinámicos adicionales del registro de jornada. Guarda las respuestas a los campos personalizados requeridos en la definición de la jornada (ej: nivel de esquí, punto de encuentro).",
              example: `{
  "pickup_point": "Hotel Val de Ruda",
  "language": "es",
  "level": "C",
  "ratio": "5:1"
}`,
            },
            calculationSnapshot: {
              name: "calculation_snapshot",
              desc: "Snapshot histórico inmutable que captura la versión del motor de cálculo, la definición del tipo de jornada, la tarifa aplicada, los cálculos realizados (bruto, neto, extras) y el desglose de conceptos. Esto previene que cambios de tarifas alteren registros antiguos.",
              example: `{
  "engine_version": "1.2.0",
  "base_rate": 24.0,
  "duration": 4.5,
  "gross_amount": 108.0,
  "net_amount": 84.8,
  "taxes": {
    "social_security": 7.0,
    "income_tax": 16.2
  },
  "breakdown": [
    {
      "type": "base_salary",
      "label": "Horas ordinarias",
      "amount": 108.0
    }
  ]
}`,
            },
          },
        },
        userSessions: {
          name: "user_sessions",
          desc: "Gestión avanzada de sesiones activas. Cada sesión almacena un refresh token único, información del dispositivo y permite revocación remota individual.",
          columns: "id (PK, uuid) • user_id (FK → users) • refresh_token (unique) • device_name • ip_address • is_active • last_active • created_at",
        },
        auditLogs: {
          name: "audit_logs",
          desc: "Registro de auditoría para trazabilidad completa. Registra todas las acciones de impersonación realizadas por administradores, incluyendo qué admin ejecutó la acción y sobre qué usuario.",
          columns: "id (PK, uuid) • action • impersonated_user_id (FK → users) • admin_user_id (FK → users) • extra_data (JSONB) • created_at",
          jsonb: {
            extraData: {
              name: "extra_data",
              desc: "Datos contextuales adicionales sobre la acción de auditoría, como la IP de origen, el navegador web/dispositivo utilizado y el identificador de sesión para auditorías de seguridad.",
              example: `{
  "ip_address": "192.168.99.123",
  "user_agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36...",
  "session_id": "8361d06b-7ca9-4309-973d-77f3a4923025"
}`,
            },
          },
        },
      },
    },
    cicd: {
      title: "Pipeline CI/CD",
      desc: "El despliegue está completamente automatizado mediante GitHub Actions. Cada push a la rama main activa un pipeline de 2 etapas:",
      step1: {
        title: "1. Build & Push (GitHub-hosted runner)",
        desc: "Se compilan las imágenes Docker del frontend y backend y se suben a GitHub Container Registry (GHCR) como imágenes privadas.",
      },
      step2: {
        title: "2. Deploy (Self-hosted runner)",
        desc: "Un runner auto-alojado en mi servidor doméstico (192.168.x.x) descarga las nuevas imágenes desde GHCR, ejecuta las migraciones de base de datos con Alembic y levanta los contenedores actualizados.",
      },
      step3: {
        title: "3. Migraciones Automáticas",
        desc: "Antes de levantar los servicios, se ejecuta 'alembic upgrade head' en un contenedor temporal para aplicar cambios en el esquema de la base de datos de forma segura.",
      },
      step4: {
        title: "4. Limpieza",
        desc: "Tras el despliegue, se ejecuta 'docker image prune' para eliminar imágenes obsoletas y liberar espacio en disco del servidor de producción.",
      },
      ghcrNote: "Las imágenes se alojan en GitHub Container Registry (GHCR), que permite almacenar imágenes Docker privadas vinculadas al repositorio, eliminando la necesidad de un registry propio.",
    },
    security: {
      title: "Seguridad y Despliegue",
      desc: "El acceso público sigue un esquema de Defensa en Profundidad con 3 capas, diseñado para exponer el servicio de forma segura.",
      layer1: {
        title: "Capa 1: Reverse Proxy",
        desc: "Nginx Proxy Manager con certificados SSL Let's Encrypt. Termina la conexión segura y redirige al servicio interno.",
      },
      layer2: {
        title: "Capa 2: Red Aislada",
        desc: "Los servicios operan en una subred dedicada del MikroTik, aislados de la red doméstica. El tráfico entre VMs se gestiona mediante reglas de firewall.",
      },
      layer3: {
        title: "Capa 3: Docker Networks",
        desc: "Redes Docker bridge aisladas (app y db). Los contenedores se comunican entre sí sin exponer puertos innecesarios. Variables sensibles inyectadas vía GitHub Secrets.",
      },
    },
    note: "Nota: Este es un proyecto en producción real utilizado por una escuela de esquí. La documentación completa incluye configuraciones sensibles que se han omitido por seguridad.",
  },
  pisos: {
    back: "Volver al Portfolio",
    title: "Portal Pisos | SaaS para propietarios",
    subtitle: "Reúne en un solo sitio lo que un propietario con uno a tres pisos alquilados lleva en Excel, papel o carpetas. Es gratis.",
    openApp: "Abrir la aplicación",
    stats: [
      { label: "Primer commit", value: "9 nov 2026" },
      { label: "Primera versión (v0.1.0)", value: "12 nov, tres días después" },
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
  modal: {
    close: "Cerrar",
  },
};
