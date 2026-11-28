import { Dictionary } from "./types";

export const en: Dictionary = {
  home: {
    hero: { cvButton: "Curriculum PDF", contactButton: "Contact Me" },
    about: { title: "Professional Profile" },
    education: { title: "Education and Certifications", certification: "Certification", issued: "Issued in", viewCredential: "View Credential" },
    projects: { title: "Featured Projects (Hands-on Experience)", cta: "View Details" },
    skills: { languages: "Languages" },
    experience: { title: "Professional Experience" },
    contact: {
      title: "Let's Talk",
      subtitle: "I am available for new opportunities and collaborations. Don't hesitate to contact me.",
      button: "Send Email",
    },
    footer: "Designed and Developed by me.",
  },
  server: {
    back: "Back to Portfolio",
    title: "Home Lab — Proxmox Cluster & Infrastructure",
    subtitle: "Home server infrastructure in the process of migrating to a high-availability Proxmox cluster, managed through segmented networks and advanced virtualization.",
    overview: {
      title: "Overview",
      desc: "My Home Lab has evolved from a single monolithic server running Docker to a 2-node Proxmox cluster with physical servers located at my home. The goal is to replicate a real enterprise environment for continuous learning.",
      migration: "I am currently migrating services from the main server (Docker stacks) to dedicated virtual machines within the Proxmox cluster, gaining isolation, flexibility, and resilience.",
    },
    proxmox: {
      title: "Proxmox VE Cluster",
      desc: "Open-source virtualization platform that enables management of VMs (KVM) and LXC containers from a unified web interface.",
      node1: "Node 1 — Main cluster server. Hosts most production VMs.",
      node2: "Node 2 — Second physical node. Enables load distribution and redundancy.",
      clusterNote: "The cluster architecture allows live migration of VMs between nodes and centralized resource management.",
    },
    networking: {
      title: "Network Architecture",
      desc: "Network segmentation is key to isolating lab traffic from the home network.",
      mikrotik: "I use a MikroTik router as the network core, which allows me to create dedicated subnets, configure advanced firewall rules, and manage routing between VLANs.",
      subnet: "All Home Lab servers and VMs operate in an independent subnet, isolated from the local home network (WiFi, personal devices, etc.).",
      isolation: "Thanks to my routing and switching knowledge, I can spin up as many VMs as needed without compromising the security or performance of my local network.",
    },
    vms: {
      title: "Virtual Machines (KVM)",
      desc: "Each VM serves a specific purpose, isolating services and enabling independent management.",
      nginxProxy: {
        name: "Nginx Proxy Manager",
        desc: "Reverse proxy with a graphical interface for managing SSL certificates (Let's Encrypt) and routing incoming traffic to the various internal lab services. Acts as a single entry point.",
      },
      mediaServer: {
        name: "Media Server",
        desc: "Dedicated VM for the automated entertainment stack. Currently being migrated from the main server to this independent VM for improved isolation.",
        status: "Migrating",
        services: ["Jellyfin", "Plex", "Radarr", "Sonarr", "Prowlarr", "Qbittorrent"],
      },
      dockerServices: {
        name: "Docker Services",
        desc: "Multi-purpose VM for running multiple Docker containers with management and development tools.",
        firefly: {
          name: "Firefly III",
          desc: "Open-source personal finance manager. Consists of a PostgreSQL database and a web interface for recording, categorizing, and analyzing income, expenses, and budgets.",
        },
        pgadmin: {
          name: "pgAdmin",
          desc: "Graphical administration tool for PostgreSQL databases. Allows me to connect to all my databases, visualize schemas, execute SQL queries, and manage users and permissions.",
        },
        odoo: {
          name: "Odoo ERP",
          desc: "Open-source enterprise suite (ERP) integrating CRM, accounting, inventory, HR modules and more. I use it as a research environment to learn how enterprise ERP systems work.",
        },
      },
      floci: {
        name: "Floci (Local AWS)",
        desc: "Service that replicates Amazon Web Services (AWS) locally. Allows simulating services like S3, Lambda, DynamoDB, SQS and more at zero cost.",
        detail: "I use it to learn and experiment with AWS cloud infrastructure without generating costs and without exposing sensitive data externally. Ideal for proof of concepts and continuous cloud computing training.",
      },
    },
    lxc: {
      title: "LXC Containers",
      desc: "Proxmox allows running lightweight Linux containers (LXC) that share the host kernel, offering near-native performance with lower resource consumption than a full VM. I use them for lightweight services like Nginx Proxy Manager.",
    },
    legacy: {
      title: "Main Server (Legacy)",
      desc: "The original server where the Home Lab started. Still runs some Docker services that will be progressively migrated to the Proxmox cluster.",
      services: {
        pihole: "Pi-hole — DNS Sinkhole that blocks ads and trackers at the network level for all connected devices.",
        authentik: "Authentik — Identity Provider (IdP) offering Single Sign-On (SSO) via OIDC and SAML protocols for all lab services.",
        homepage: "Homepage — Centralized dashboard displaying the status of all Home Lab services in a single interface.",
        portainer: "Portainer — Graphical interface for Docker container management. Allows creating, monitoring, and administering stacks without using the terminal.",
        uptimeKuma: "Uptime Kuma — Monitoring system that checks the availability of all services and sends alerts in case of downtime.",
        vaultwarden: "Vaultwarden — Self-hosted password manager compatible with Bitwarden. Stores credentials encrypted and allows access from multiple devices.",
        jupyter: "JupyterLab — Interactive notebook environment for data analysis, Python prototyping, and Machine Learning experimentation.",
      },
    },
    note: "This Home Lab demonstrates the ability to design, deploy, and maintain complex infrastructure with virtualization, segmented networks, containerized services, and professional workflows — all managed from home.",
  },
  vesotel: {
    back: "Back to Portfolio",
    title: "Ski Vesotel",
    subtitle: "Multi-tenant SaaS platform for comprehensive ski school management. It allows teachers to register their work shifts (private lessons, courses) and administration to manage payroll, dynamic rates, and users with granular role control.",
    architecture: {
      title: "System Architecture",
      desc: "The system follows a containerized microservices architecture with 4 main services orchestrated via Docker Compose:",
      frontend: {
        title: "Frontend",
        container: "Container",
        framework: "Framework",
        port: "Port",
        build: "Build",
      },
      backend: {
        title: "Backend API",
        container: "Container",
        framework: "Framework",
        db: "Database",
        auth: "Auth",
      },
      redis: {
        title: "Redis Cache",
        desc: "In-memory cache and session management. Configured with LRU (Least Recently Used) eviction policy and 256MB limit for rate limiting and temporary states.",
      },
      caption: "Architecture Diagram and Data Flow",
    },
    saas: {
      title: "Advanced SaaS Features",
      desc: "The system implements advanced multi-tenant SaaS patterns that allow multiple companies to operate independently on the same instance.",
      dynamicScoping: {
        title: "Dynamic Scoping (Agile Context)",
        desc: "Users can switch between different companies and roles without logging out. The active context (company_id and role) is stored directly in the JWT, and the /auth/switch-scope endpoint allows dynamic context switching. All permissions are validated against the active scope of the token.",
      },
      impersonation: {
        title: "User Impersonation",
        desc: "Global admins can audit user accounts directly. When impersonating, \"backup cookies\" of the admin session are saved, and upon finishing, original credentials are restored without re-authentication. All actions under impersonation are logged in the AuditLog table.",
      },
      twoFactor: {
        title: "2FA Authentication (TOTP)",
        desc: "Two-factor authentication via apps like Google Authenticator. OTP secrets are stored encrypted with AES (Fernet) in the database, ensuring security even in case of unauthorized DB access.",
      },
      sessionMgmt: {
        title: "Session Management (RS256)",
        desc: "JWT signed with asymmetric RS256 algorithm (private key for signing, public key for verification). Refresh token system with remote revocation and tracking of connected devices (IP, device name, last activity).",
      },
    },
    database: {
      title: "Data Structure (PostgreSQL 16)",
      desc: "Relational database managed via SQLAlchemy ORM and Alembic for schema version control. Makes extensive use of JSONB columns for dynamic configurations, allowing each company to customize rates, shift types, and features without modifying the schema.",
      enums: {
        title: "Enumerated Types",
        userrole: "userrole — Global user role in the system: admin (super administrator) or user (standard user).",
        companyrole: "companyrole — User role within a specific company: admin (administrator), manager (supervisor/boss) or worker (employee).",
      },
      tables: {
        title: "Schema Tables",
        users: {
          name: "users",
          desc: "Central registered users table. Stores credentials, global role, 2FA status and default company. Each user has a UUID as primary key.",
          columns: "id (PK, uuid) • email (unique) • hashed_password • first_name • last_name • role (userrole enum) • is_active • default_company_id (FK → companies) • must_change_password • is_2fa_enabled • otp_secret • created_at • updated_at",
        },
        companies: {
          name: "companies",
          desc: "Business entities (ski schools). Each company has its own fiscal configuration, shift type definitions and feature settings, all stored in JSONB columns.",
          columns: "id (PK, uuid) • name • fiscal_id • tax_config (JSONB) • worklog_definitions (JSONB) • settings (JSONB) • created_at • updated_at",
          jsonb: {
            taxConfig: {
              name: "tax_config",
              desc: "Company fiscal configuration. Defines applicable withholdings: social security (e.g., 6.48%) and base income tax.",
              example: `{
  "social_security": 0.0648,
  "irpf_base": 0.15
}`,
            },
            worklogDefinitions: {
              name: "worklog_definitions",
              desc: "Defines available shift types for the company's workers. Each type specifies its unit (hours, days, fixed), label, extra fields and options.",
              example: `{
  "particular": {
    "unit": "hours",
    "label": "Particular",
    "fields": ["Pickup point"],
    "options": []
  },
  "cursillo": {
    "unit": "days",
    "label": "Cursillo",
    "fields": ["Level", "Ratio"],
    "options": ["Coordination supplement"]
  }
}`,
            },
            settings: {
              name: "settings",
              desc: "Global company settings: billing mode (gross/net), cost markup, enabled features (tutorials, supplements, coordination, night shifts, pickup point), input mode and allowed rate types.",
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
          desc: "Many-to-Many pivot table linking users with companies. Defines user role within each company and stores contract rate configuration. Composite primary key (user_id + company_id).",
          columns: "user_id (PK, FK → users) • company_id (PK, FK → companies) • role (companyrole enum, default: worker) • is_active • rates_config (JSONB) • settings (JSONB) • joined_at • updated_at",
          jsonb: {
            ratesConfig: {
              name: "rates_config",
              desc: "Specific contract rates for this user in this company. Defines base rate per shift type, whether it's gross or net, and individual tax overrides (SS, income tax, extras).",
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
              desc: "User-specific settings for this company, such as UI preferences (dark mode, default view) or active notification preferences.",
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
          desc: "Work shift log. Each entry represents a work day or period with automatic gross and net amount calculation. Includes a historical snapshot of all configuration used in the calculation to guarantee integrity.",
          columns: "id (PK, uuid) • user_id (FK → users) • company_id (FK → companies) • type • start_date • end_date • start_time • end_time • duration (numeric) • net_amount (numeric) • gross_amount (numeric) • extra_data (JSONB) • description • calculation_snapshot (JSONB) • created_at • updated_at",
          jsonb: {
            extraData: {
              name: "extra_data",
              desc: "Dynamic additional record data. Stores replies to custom fields required in the shift definition (e.g. ski level, meeting point).",
              example: `{
  "pickup_point": "Hotel Val de Ruda",
  "language": "en",
  "level": "C",
  "ratio": "5:1"
}`,
            },
            calculationSnapshot: {
              name: "calculation_snapshot",
              desc: "Immutable historical snapshot capturing the calculation engine version, shift type definition, applied rate, performed calculations (gross, net, extras) and itemized display lines. Ensures historical data is unaffected by future rate changes.",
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
      "label": "Regular hours",
      "amount": 108.0
    }
  ]
}`,
            },
          },
        },
        userSessions: {
          name: "user_sessions",
          desc: "Advanced active session management. Each session stores a unique refresh token, device information and allows individual remote revocation.",
          columns: "id (PK, uuid) • user_id (FK → users) • refresh_token (unique) • device_name • ip_address • is_active • last_active • created_at",
        },
        auditLogs: {
          name: "audit_logs",
          desc: "Audit log for complete traceability. Records all impersonation actions performed by administrators, including which admin executed the action and on which user.",
          columns: "id (PK, uuid) • action • impersonated_user_id (FK → users) • admin_user_id (FK → users) • extra_data (JSONB) • created_at",
          jsonb: {
            extraData: {
              name: "extra_data",
              desc: "Additional contextual data about the audit action, such as source IP, web browser/device used, and session identifier for security audits.",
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
      title: "CI/CD Pipeline",
      desc: "Deployment is fully automated via GitHub Actions. Each push to the main branch triggers a 2-stage pipeline:",
      step1: {
        title: "1. Build & Push (GitHub-hosted runner)",
        desc: "Docker images for frontend and backend are built and pushed to GitHub Container Registry (GHCR) as private images.",
      },
      step2: {
        title: "2. Deploy (Self-hosted runner)",
        desc: "A self-hosted runner on my home server (192.168.x.x) pulls the new images from GHCR, runs database migrations with Alembic, and brings up the updated containers.",
      },
      step3: {
        title: "3. Automatic Migrations",
        desc: "Before starting services, 'alembic upgrade head' is run in a temporary container to safely apply database schema changes.",
      },
      step4: {
        title: "4. Cleanup",
        desc: "After deployment, 'docker image prune' is executed to remove obsolete images and free disk space on the production server.",
      },
      ghcrNote: "Images are hosted on GitHub Container Registry (GHCR), which allows storing private Docker images linked to the repository, eliminating the need for a self-hosted registry.",
    },
    security: {
      title: "Security and Deployment",
      desc: "Public access follows a Defense in Depth scheme with 3 layers, designed to expose the service securely.",
      layer1: {
        title: "Layer 1: Reverse Proxy",
        desc: "Nginx Proxy Manager with Let's Encrypt SSL certificates. Terminates the secure connection and redirects to the internal service.",
      },
      layer2: {
        title: "Layer 2: Isolated Network",
        desc: "Services operate in a dedicated MikroTik subnet, isolated from the home network. Traffic between VMs is managed through firewall rules.",
      },
      layer3: {
        title: "Layer 3: Docker Networks",
        desc: "Isolated Docker bridge networks (app and db). Containers communicate with each other without exposing unnecessary ports. Sensitive variables injected via GitHub Secrets.",
      },
    },
    note: "Note: This is a real production project used by a ski school. Complete documentation includes sensitive configurations that have been omitted for security.",
  },
  pisos: {
    back: "Back to Portfolio",
    title: "Portal Pisos | SaaS for landlords",
    subtitle: "It brings together in one place what a landlord with one to three rented flats keeps in Excel, on paper or in folders. It is free.",
    openApp: "Open the application",
    stats: [
      { label: "First commit", value: "9 Nov 2026" },
      { label: "First release (v0.1.0)", value: "12 Nov, three days later" },
      { label: "In production", value: "v0.5.0" },
      { label: "Commits", value: "111" },
    ],
    features: {
      title: "Features",
      items: [
        "Properties with a detail sheet and comparison between flats.",
        "Utility, internet and insurance contracts, with history.",
        "Tenants and leases with several co-holders.",
        "Income and expenses with categories, filters and CSV export.",
        "Rent collection with rent and re-billed utilities.",
        "Recurring entries.",
        "Named links to documents, without uploading files.",
        "Expiry reminders.",
        "Guided tutorial and per-page help.",
        "Sign-up with email or Google.",
        "Data export and account deletion.",
        "Optional modules.",
      ],
    },
    stack: {
      title: "Stack",
      items: [
        { name: "Next.js 16", desc: "App Router and server actions, with React 19 and TypeScript." },
        { name: "Better Auth", desc: "Authentication with email and Google." },
        { name: "Drizzle ORM and Zod", desc: "Data access and validation." },
        { name: "PostgreSQL 16", desc: "Relational database." },
        { name: "Tailwind 4, Radix UI and shadcn/ui", desc: "Interface and components." },
        { name: "PostHog", desc: "Errors and cookie-free analytics." },
        { name: "Vitest and Playwright", desc: "Unit and end-to-end tests." },
      ],
    },
    architecture: {
      title: "Architecture and security",
      desc: "A Next.js monolith organised in layers: domain (pure rules), features, server and app. Isolation is enforced by owner_id on every query, with no RBAC, and the admin panel only sees metadata.",
      items: [
        { name: "postgres", desc: "Database." },
        { name: "migrate", desc: "Runs once before the application." },
        { name: "app", desc: "Read-only filesystem, cap_drop: ALL, no-new-privileges and a non-root user." },
        { name: "gateway", desc: "Rootless nginx and the only published port: rate limit on /api/auth (30/min), HSTS, X-Frame-Options DENY and CSP with a nonce in the app." },
        { name: "backup", desc: "Daily copy to the NAS (7 daily and 4 weekly)." },
      ],
      access: "Access: VPS, reverse SSH tunnel, local proxy and gateway.",
    },
    quality: {
      title: "Quality and CI/CD",
      items: [
        { name: "Self-hosted runner", desc: "CI on every PR: structure tests, markdownlint, link checks, lint and typecheck." },
        { name: "Tests", desc: "Vitest (91 test files) and Playwright E2E (26 specs) against a real Postgres." },
        { name: "Deployment", desc: "develop deploys to dev and main to production through a signed webhook to Komodo; the production deploy checks that /api/health serves the new version." },
        { name: "Versioning", desc: "SemVer and CHANGELOG (Keep a Changelog)." },
      ],
    },
    decisions: {
      title: "Decisions",
      items: [
        "Fullstack Next.js, no separate API.",
        "Isolation per owner.",
        "Documents as links, not uploaded files.",
        "Pure business rules, with IDs cited in code and tests.",
        "HTML prototypes instead of Figma.",
        "Modules with a catalogue in the database.",
        "Hardened containers.",
        "Cookie-free analytics.",
      ],
    },
  },
  modal: {
    close: "Close",
  },
};
