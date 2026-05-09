import { Dictionary } from "./types";

export const es: Dictionary = {
  home: {
    hero: {
      subtitle: "Junior Network Engineer | Network Automation & IA | SysAdmin & NetDevOps",
      cvButton: "Curriculum PDF",
      contactButton: "Contactar",
    },
    about: {
      title: "Perfil Profesional",
      p1: "Ingeniero de Redes Junior (NetDevOps) enfocado en la automatización de infraestructuras y seguridad. Combino protocolos de red sólidos (TCP/IP, Routing) con herramientas modernas como Docker y Linux.",
      p2: "Integro Inteligencia Artificial en mi flujo de trabajo para acelerar el scripting y optimizar la resolución de incidencias. Mi objetivo es aportar eficiencia en equipos de Ingeniería de Redes, NOC o Ciberseguridad.",
    },
    skills: {
      infrastructure: "Redes & Infraestructura",
      development: "Desarrollo & Backend",
      tools: "Herramientas & IA",
    },
    education: {
      title: "Formación y Certificaciones",
      certification: "Certificación",
      issued: "Emitida en Abril del 2026",
      viewCredential: "Ver Credencial",
      cert1Desc: "Configuración de dispositivos Cisco, subredes IPv4, servicios de red (DHCP, DNS), Ethernet switching y diseño de red jerárquico.",
      cert1Note: "Hands-on experience con Packet Tracer.",
      cert2Desc: "Certificación en fundamentos de red, direccionamiento IPv4/IPv6, routing y troubleshooting.",
      cert2Note: "Preparación activa para la certificación oficial Cisco CCNA.",
      degree: "Grado en Ingeniería Informática",
      university: "Universidad de Granada (UGR)",
      degreeFocus: "Enfoque: Ingeniería del Software y Tecnologías Web",
      degreeDates: "Sept 2021 – Julio 2026 (Previsto)",
      highSchool: "Bachillerato Científico",
      highSchoolDates: "Sept 2019 - Junio 2021",
    },
    projects: {
      title: "Proyectos Destacados (Hands-on Experience)",
      cta: "Ver Detalles",
      server: {
        name: "Vesotel Home Lab | Infraestructura de Red & Self-Hosting",
        description: "Rol: Network Architect & SysAdmin. Diseño de infraestructura segmentada, seguridad perimetral con Nginx Proxy Manager y orquestación Docker para alta disponibilidad.",
      },
      vesotel: {
        name: "Ski Vesotel | Plataforma SaaS",
        description: "Rol: Full Stack Developer. Sistema de microservicios, Auth OIDC y automatización de procesos de facturación.",
      },
    },
    experience: {
      title: "Trayectoria Profesional (Transferable Skills)",
      card1: {
        title: "Técnico de Soporte",
        company: "Ramilux | 2022 & 2023",
        role: "Ayudante Diagnóstico",
        description: "Diagnóstico y reparación de averías hardware. Atención directa al cliente final, desarrollando habilidades de comunicación técnica bajo presión.",
      },
      card2: {
        title: "Instructor de Esquí",
        company: "QUERKUS | Invierno 24/25",
        role: "Gestión de Grupos",
        description: "Liderazgo en alta montaña, priorizando seguridad. Comunicación clara de instrucciones complejas a usuarios de distintos niveles.",
      },
      card3: {
        title: "Coordinador",
        company: "QUERKUS | 2024 & 2025",
        role: "Ocio y Tiempo Libre",
        description: "Coordinación logística y fomento del trabajo colaborativo en equipos multidisciplinares para cumplir objetivos comunes.",
      },
    },
    contact: {
      title: "¿Hablamos?",
      subtitle: "Estoy disponible para nuevas oportunidades y colaboraciones. No dudes en contactarme.",
      button: "Enviar Email",
    },
    footer: "Diseñado y Desarrollado por mí.",
  },
  server: {
    back: "Volver al Portfolio",
    title: "Servidor Vesotel - Home Lab",
    subtitle: "Ecosistema de contenedores Docker orquestados, divididos en Stacks y gestionados a través de un único punto de entrada (Reverse Proxy).",
    networks: {
      title: "Redes y Conectividad",
      table: {
        network: "Red",
        type: "Tipo",
        description: "Descripción",
      },
      proxyDesc: "Pública. Conecta el Proxy con cualquier servicio web.",
      vesotelDesc: "Privada para Ski Vesotel (Front <-> Back <-> DB).",
      authentikDesc: "Infraestructura de identidad y autenticación.",
    },
    services: {
      title: "Catálogo de Servicios",
      infra: {
        title: "Infraestructura Base",
        caddy: "Gestiona SSL automático y enruta todo el tráfico entrante.",
        pihole: "DNS Sinkhole para bloqueo de publicidad en toda la red.",
        authentik: "Proveer identidad unificada (OIDC/SAML) para todos los servicios.",
      },
      media: {
        title: "Media Automation (*Arr)",
        desc: "Suite completa de entretenimiento automatizado.",
      },
      mgmt: {
        title: "Gestión y Monitorización",
        homepage: "Dashboard centralizado.",
        portainer: "GUI para gestión de Docker.",
        uptime: "Monitorización de estado de servicios.",
        vaultwarden: "Gestor de contraseñas self-hosted.",
      },
      dev: {
        title: "Entornos de Desarrollo",
        jupyter: "Notebooks para análisis de datos.",
        dai: "Mongo + Express + Node para docencia.",
        odoo: "Gestión empresarial (v18).",
      },
    },
    note: "Servidor Vesotel demuestra la capacidad de orquestar y mantener una infraestructura compleja con múltiples dependencias, redes aisladas y servicios críticos funcionando 24/7.",
  },
  vesotel: {
    back: "Volver al Portfolio",
    title: "Ski Vesotel",
    subtitle: "Plataforma de gestión integral para escuela de esquí. Permite a los profesores registrar sus horas (clases particulares, cursillos) y a la administración gestionar nóminas, tarifas y usuarios.",
    architecture: {
      title: "Arquitectura del Sistema",
      desc: "El sistema sigue una arquitectura de microservicios contenerizada:",
      frontend: {
        title: "1. Frontend",
        container: "Contenedor",
        framework: "Framework",
        port: "Puerto",
        build: "Build",
      },
      backend: {
        title: "2. Backend",
        container: "Contenedor",
        framework: "Framework",
        db: "Base de Datos",
        auth: "Auth",
      },
      caption: "Diagrama de Arquitectura y Flujo de Datos",
    },
    database: {
      title: "Estructura de Datos",
      desc: "El núcleo del sistema es una base de datos relacional PostgreSQL que gestiona usuarios, empresas y registros de trabajo.",
      caption: "Diagrama Entidad-Relación",
      tables: {
        title: "Tablas Principales",
        users: "Users: Tabla central con roles y perfiles.",
        companies: "Companies: Escuelas de esquí o entidades legales.",
        pivot: "CompanyMember: Tabla pivote (Many-to-Many) que define roles por empresa.",
        rates: "UserCompanyRate: Tarifas y retenciones específicas por usuario y empresa.",
        worklog: "WorkLog: Registro diario (horas o días), con cálculo automático de importes brutos y netos.",
      },
    },
    security: {
      title: "Seguridad y Despliegue",
      desc: "El acceso público sigue un esquema de Defensa en Profundidad con 3 capas, diseñado para exponer el servicio de forma segura.",
      layer1: {
        title: "Capa 1: Reverse Proxy",
        desc: "Plesk + Let's Encrypt SSL. Termina la conexión segura y redirige al túnel.",
      },
      layer2: {
        title: "Capa 2: Túnel SSH",
        desc: "Conexión cifrada persistente (SystemD) entre el VPS público y el servidor local.",
      },
      layer3: {
        title: "Capa 3: Docker",
        desc: "Red privada aislada. Contenedores con usuarios no privilegiados (UID 1000).",
      },
    },
    note: "Nota: Este es un proyecto en producción real. La documentación completa incluye configuraciones de despliegue sensibles que se han omitido por seguridad.",
  },
};
