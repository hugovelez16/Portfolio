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
        name: "Vesotel Home Lab | Network Infrastructure & Self-Hosting",
        description: "Role: Network Architect & SysAdmin. Design of segmented infrastructure, perimeter security with Nginx Proxy Manager, and Docker orchestration for high availability.",
      },
      vesotel: {
        name: "Ski Vesotel | SaaS Platform",
        description: "Role: Full Stack Developer. Microservices system, OIDC Auth, and billing process automation.",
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
    title: "Vesotel Server - Home Lab",
    subtitle: "Ecosystem of orchestrated Docker containers, divided into Stacks and managed through a single entry point (Reverse Proxy).",
    networks: {
      title: "Networks and Connectivity",
      table: {
        network: "Network",
        type: "Type",
        description: "Description",
      },
      proxyDesc: "Public. Connects the Proxy with any web service.",
      vesotelDesc: "Private for Ski Vesotel (Front <-> Back <-> DB).",
      authentikDesc: "Identity and authentication infrastructure.",
    },
    services: {
      title: "Services Catalog",
      infra: {
        title: "Core Infrastructure",
        caddy: "Manages automatic SSL and routes all incoming traffic.",
        pihole: "DNS Sinkhole for network-wide ad blocking.",
        authentik: "Provides unified identity (OIDC/SAML) for all services.",
      },
      media: {
        title: "Media Automation (*Arr)",
        desc: "Complete automated entertainment suite.",
      },
      mgmt: {
        title: "Management and Monitoring",
        homepage: "Centralized dashboard.",
        portainer: "GUI for Docker management.",
        uptime: "Service status monitoring.",
        vaultwarden: "Self-hosted password manager.",
      },
      dev: {
        title: "Development Environments",
        jupyter: "Notebooks for data analysis.",
        dai: "Mongo + Express + Node for teaching.",
        odoo: "Enterprise management (v18).",
      },
    },
    note: "Vesotel Server demonstrates the ability to orchestrate and maintain a complex infrastructure with multiple dependencies, isolated networks, and critical services running 24/7.",
  },
  vesotel: {
    back: "Back to Portfolio",
    title: "Ski Vesotel",
    subtitle: "Comprehensive management platform for a ski school. It allows teachers to register their hours (private lessons, courses) and the administration to manage payroll, rates, and users.",
    architecture: {
      title: "System Architecture",
      desc: "The system follows a containerized microservices architecture:",
      frontend: {
        title: "1. Frontend",
        container: "Container",
        framework: "Framework",
        port: "Port",
        build: "Build",
      },
      backend: {
        title: "2. Backend",
        container: "Container",
        framework: "Framework",
        db: "Database",
        auth: "Auth",
      },
      caption: "Architecture Diagram and Data Flow",
    },
    database: {
      title: "Data Structure",
      desc: "The core of the system is a PostgreSQL relational database that manages users, companies, and work logs.",
      caption: "Entity-Relationship Diagram",
      tables: {
        title: "Main Tables",
        users: "Users: Central table with roles and profiles.",
        companies: "Companies: Ski schools or legal entities.",
        pivot: "CompanyMember: Pivot table (Many-to-Many) that defines roles per company.",
        rates: "UserCompanyRate: Specific rates and withholdings per user and company.",
        worklog: "WorkLog: Daily log (hours or days), with automatic calculation of gross and net amounts.",
      },
    },
    security: {
      title: "Security and Deployment",
      desc: "Public access follows a Defense in Depth scheme with 3 layers, designed to expose the service safely.",
      layer1: {
        title: "Layer 1: Reverse Proxy",
        desc: "Plesk + Let's Encrypt SSL. Terminates the secure connection and redirects to the tunnel.",
      },
      layer2: {
        title: "Layer 2: SSH Tunnel",
        desc: "Persistent encrypted connection (SystemD) between the public VPS and the local server.",
      },
      layer3: {
        title: "Layer 3: Docker",
        desc: "Isolated private network. Containers with non-privileged users (UID 1000).",
      },
    },
    note: "Note: This is a real production project. Complete documentation includes sensitive deployment configurations that have been omitted for security.",
  },
};
