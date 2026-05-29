import { Dictionary } from "./types";

export const en: Dictionary = {
  home: {
    hero: {
      subtitle: "Junior Network Engineer | Network Automation & AI | SysAdmin & NetDevOps",
      cvButton: "Curriculum PDF",
      contactButton: "Contact Me",
    },
    about: {
      title: "Professional Profile",
      p1: "Junior Network Engineer (NetDevOps) focused on infrastructure automation and security. I combine solid network protocols (TCP/IP, Routing) with modern tools like Docker and Linux.",
      p2: "I integrate Artificial Intelligence into my workflow to accelerate scripting and optimize incident resolution. My goal is to bring efficiency to Network Engineering, NOC, or Cybersecurity teams.",
    },
    skills: {
      infrastructure: "Networking & Infrastructure",
      development: "Development & Backend",
      tools: "Tools & AI",
    },
    education: {
      title: "Education and Certifications",
      certification: "Certification",
      issued: "Issued in April 2026",
      viewCredential: "View Credential",
      cert1Desc: "Configuration of Cisco devices, IPv4 subnetting, network services (DHCP, DNS), Ethernet switching, and hierarchical network design.",
      cert1Note: "Hands-on experience with Packet Tracer.",
      cert2Desc: "Certification in networking fundamentals, IPv4/IPv6 addressing, routing, and troubleshooting.",
      cert2Note: "Active preparation for the official Cisco CCNA certification.",
      degree: "Bachelor's Degree in Computer Engineering",
      university: "University of Granada (UGR)",
      degreeFocus: "Focus: Software Engineering and Web Technologies",
      degreeDates: "Sept 2021 – July 2026 (Expected)",
      highSchool: "Scientific Baccalaureate",
      highSchoolDates: "Sept 2019 - June 2021",
    },
    projects: {
      title: "Featured Projects (Hands-on Experience)",
      cta: "View Details",
      server: {
        name: "Home Lab | Proxmox Cluster & Network Infrastructure",
        description: "Role: Network Architect & SysAdmin. 2-node Proxmox cluster with VMs and LXC, segmented network with MikroTik, and Docker orchestration for self-hosted services.",
      },
      vesotel: {
        name: "Ski Vesotel | SaaS Platform",
        description: "Role: Full Stack Developer. Multi-tenant system with automated CI/CD (GitHub Actions + Self-hosted Runner), JWT RS256 Auth with 2FA and containerized deployment.",
      },
    },
    experience: {
      title: "Professional Journey (Transferable Skills)",
      card1: {
        title: "Support Technician",
        company: "Ramilux | 2022 & 2023",
        role: "Diagnostic Assistant",
        description: "Diagnosis and repair of hardware failures. Direct customer service, developing technical communication skills under pressure.",
      },
      card2: {
        title: "Ski Instructor",
        company: "QUERKUS | Winter 24/25",
        role: "Group Management",
        description: "Leadership in high mountains, prioritizing safety. Clear communication of complex instructions to users of different levels.",
      },
      card3: {
        title: "Coordinator",
        company: "QUERKUS | 2024 & 2025",
        role: "Leisure and Free Time",
        description: "Logistics coordination and promotion of collaborative work in multidisciplinary teams to meet common goals.",
      },
    },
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
      title: "Data Structure",
      desc: "The system core is a PostgreSQL 16 database managed via SQLAlchemy ORM and Alembic for schema version control. The model uses JSONB for dynamic configurations (rates, shift definitions).",
      caption: "Entity-Relationship Diagram",
      tables: {
        title: "Main Tables",
        users: "Users — Central user table with roles (admin/user), 2FA support and default company.",
        companies: "Companies — Business entities with dynamic fiscal configuration (JSONB) and shift type definitions.",
        pivot: "CompanyMember — Many-to-Many pivot table defining each user's role per company (admin/manager/worker) including contract rate configuration (rates_config in JSONB).",
        worklog: "WorkLog — Daily shift log (hours, courses) with automatic gross/net amount calculation and historical snapshot of the configuration used in the calculation.",
        sessions: "UserSession — Advanced session management with refresh tokens, device and IP tracking, and remote revocation.",
        audit: "AuditLog — Audit log of all impersonation actions, including admin user, impersonated user, and extra data in JSONB.",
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
  modal: {
    close: "Close",
  },
};
