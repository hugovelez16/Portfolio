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
      button: "Contact Me",
      dialog: {
        title: "Contact",
        subtitle: "You can reach me by email or directly on WhatsApp.",
        emailLabel: "Email",
        sendEmail: "Send email",
        copy: "Copy",
        copied: "Copied",
        whatsappLabel: "WhatsApp",
        openWhatsapp: "Open WhatsApp",
        close: "Close",
      },
    },
    footer: "Designed and Developed by me.",
  },
  server: {
    back: "Back to Portfolio",
    title: "Homelab | Proxmox, GitOps & Kubernetes",
    subtitle: "My home lab: a Proxmox cluster with a segmented network, services deployed with GitOps from a repository, and a separate Kubernetes cluster to practice on.",
    layers: {
      title: "Infrastructure layers",
      desc: "From the bottom up, each layer builds on the previous one.",
      items: [
        { name: "Hypervisor", desc: "Proxmox VE in a cluster, with cloud-init templates to spin up machines quickly and weekly vzdump backups." },
        { name: "Segmented network", desc: "MikroTik with VLANs: the lab subnets are isolated from the home network." },
        { name: "Hand-managed base", desc: "Komodo Core in its own LXC with FerretDB on Postgres 17, Nginx Proxy Manager with TLS, and an access tunnel." },
        { name: "GitOps", desc: "Docker stacks deployed by Komodo from a Git repository." },
        { name: "Kubernetes lab", desc: "A separate cluster, not managed by Komodo; a paused learning project with nothing deployed on it." },
      ],
    },
    gitops: {
      title: "GitOps with Komodo",
      desc: "A Resource Sync reads the stacks file from the repository, which declares the repo and one stack per service. The repository is the source of truth.",
      flowTitle: "Change flow",
      flow: ["Commit and push", "Refresh the Sync", "Review the diff", "Execute Change", "Deploy"],
      noWebhook: "No webhook: nothing is applied on its own, and the Sync's automatic deletion is disabled.",
      secrets: "Secrets stay out of git: the compose files use variables and Komodo fills them from variables marked as secret.",
      fallback: "Plan B without Komodo: docker compose up -d with a local .env.",
    },
    services: {
      title: "Services",
      desc: "The services running today as stacks.",
      items: [
        { name: "Home Assistant", tag: "Home automation", desc: "Home automation." },
        { name: "Firefly III", tag: "MariaDB", desc: "Personal finance." },
        { name: "Vaultwarden", tag: "Passwords", desc: "Password manager, with a daily backup to the NAS." },
        { name: "Docmost", tag: "Postgres + Redis", desc: "Wiki." },
        { name: "Monitoring", tag: "Grafana, Prometheus, Loki", desc: "Grafana, Prometheus, Loki, Alloy, node-exporter and cAdvisor." },
        { name: "Forgejo", tag: "Postgres", desc: "Self-hosted Git." },
        { name: "Semaphore", tag: "Postgres", desc: "Web interface to run Ansible." },
      ],
    },
    k8s: {
      title: "Kubernetes lab",
      statusBadge: "Paused · learning",
      desc: "Paused learning project: a cluster built with kubeadm and automated with Ansible, separate from the rest of the homelab. Nothing is deployed on it yet.",
      stack: [
        { name: "Kubernetes 1.37", desc: "Installed with kubeadm." },
        { name: "containerd 2.4", desc: "Container runtime." },
        { name: "Calico 3.33", desc: "Pod network in VXLAN mode." },
        { name: "local-path", desc: "Default StorageClass." },
      ],
      nodesTitle: "Nodes (Debian 13)",
      nodes: [
        "1 control plane.",
        "Worker apps.",
        "Worker monitoring, with a dedicated taint.",
        "An AI worker is planned.",
      ],
      ansibleTitle: "Automation with Ansible",
      ansible: "The site.yml playbook is idempotent and applies the roles common, containerd, kube_packages (with pinned versions), control_plane, workers (join, labels and taints) and addons. reset.yml requires confirmation before acting.",
      nextTitle: "Next steps",
      next: ["kube-prometheus-stack", "Ingress", "A test application", "A minor cluster upgrade"],
    },
    backups: {
      title: "Backups",
      items: [
        "Weekly vzdump in Proxmox.",
        "Daily Vaultwarden backup to the NAS.",
        "Stack data is not in git.",
      ],
    },
    mikrotik: {
      title: "MikroTik router management",
      desc: "In-house web panel to manage the Ansible inventory of about 90 MikroTik routers: RouterOS and RouterBOOT version status, updates, running playbooks and commands on all of them at once, and inventory editing.",
      imageAlt: "Ansible management panel showing the version status of the MikroTik routers",
      caption: "Panel dashboard. Router and group names are replaced with generic ones.",
    },
  },
  vesotel: {
    back: "Back to Portfolio",
    title: "Ski Vesotel | Workday management SaaS",
    subtitle: "Multi-company SaaS to record workdays and work logs, built for ski schools, private lessons and working days.",
    users: "Three kinds of user: platform administrators, company managers and workers.",
    openApp: "Open the application",
    repoLink: "View the repository",
    agentsLink: "Agent workflow",
    stats: [
      { value: "Mar 2026", label: "Project start" },
      { value: "1,103", label: "Commits" },
      { value: "1.0.0", label: "First stable release (10 Dec 2026)" },
      { value: "14", label: "ADRs" },
      { value: "3,000+", label: "Automated tests (pytest and Vitest)" },
    ],
    stack: {
      title: "Stack",
      items: [
        { name: "Backend", desc: "Python 3.12, FastAPI 0.135, SQLAlchemy 2.0, Pydantic 2 and Alembic." },
        { name: "Frontend", desc: "Next.js 16, React 19, TypeScript, Tailwind 4 and TanStack Query." },
        { name: "Data", desc: "PostgreSQL 16 and Redis 7." },
        { name: "Gateway", desc: "nginx 1.25 as the single entry point." },
      ],
    },
    architecture: {
      title: "Architecture",
      desc: "Docker Compose deployment with seven containers and two networks.",
      containers: [
        { name: "postgres", desc: "Main database." },
        { name: "redis", desc: "Temporary state and caches." },
        { name: "migrate", desc: "Runs once with alembic upgrade head. The backend only starts if it finishes successfully." },
        { name: "backend", desc: "FastAPI API with a /health healthcheck." },
        { name: "frontend", desc: "Next.js application." },
        { name: "gateway", desc: "Routes /api to the backend and everything else to the frontend." },
        { name: "pgbackups", desc: "Scheduled PostgreSQL backups." },
      ],
      networksTitle: "Networks",
      networks: [
        { name: "Application network", desc: "Connects gateway, frontend and backend." },
        { name: "Database network (internal)", desc: "Postgres, Redis and backups cannot reach the application network. The backend sits on both." },
      ],
      access: "Public access: public proxy, reverse SSH tunnel, local reverse proxy and gateway.",
    },
    features: {
      title: "Features",
      items: [
        { name: "Switch company without logging out", desc: "The active company comes from the token's cid claim, validated against membership, never from the URL." },
        { name: "Workdays and rates", desc: "Per-member and per-type rates, taxes and Decimal arithmetic with ROUND_HALF_UP rounding, with recalculation and preview." },
        { name: "Email invitations", desc: "SHA-256 hashed token that expires after 7 days." },
        { name: "Plans and modules", desc: "Subscription by slope (green, blue, red or custom) with limits." },
        { name: "Reports", desc: "Dashboard, company PDF report and daily summary." },
        { name: "Platform administration", desc: "Companies, memberships, users, modules and audit." },
        { name: "Read-only impersonation", desc: "A 10-minute audited session for support." },
      ],
    },
    security: {
      title: "Security",
      items: [
        { name: "RS256 JWT in an HttpOnly cookie", desc: "Minimal token (sub, cid, scope, exp) and the role read from the database on every request. Fixed RSA keys are mandatory in production." },
        { name: "TOTP 2FA", desc: "5-minute intermediate token and Fernet-encrypted secrets." },
        { name: "Sessions", desc: "SHA-256 hash of the refresh token and revocation." },
        { name: "Audit", desc: "Action log, including impersonation." },
        { name: "Real IP and rate limiting", desc: "Real IP behind trusted proxies (rejects 0.0.0.0/0) and per-IP limits at the gateway: auth 10/min, refresh 60/min, API 600/min, answered with 429." },
      ],
    },
    cicd: {
      title: "CI/CD and releases",
      items: [
        { name: "CI on every PR", desc: "Backend: Ruff, migrations on Postgres 16 and parallel pytest. Frontend: lint, tsc, Vitest and next build. Path-based filtering." },
        { name: "develop branch", desc: "Publishes X.Y.Z-dev.N images to GHCR, creates the tag and deploys to dev through an HMAC-SHA256 signed webhook to Komodo." },
        { name: "main branch", desc: "Publishes vX.Y.Z and the git tag. Production is deployed by changing IMAGE_TAG in Komodo (mandatory, no latest)." },
        { name: "Rollback", desc: "Go back to the previous IMAGE_TAG." },
        { name: "Risky migrations", desc: "Prior backup, a repair script that defaults to --dry-run, and a rehearsal on an anonymised copy." },
        { name: "Backups", desc: "Daily pg_dump kept as 7 daily, 4 weekly and 3 monthly copies on the NAS." },
      ],
    },
    adrs: {
      title: "Architecture decisions (ADRs)",
      items: [
        { id: "0001", desc: "SemVer versioning with -dev.N versions during development." },
        { id: "0002", desc: "main (production) and develop (integration) branches with PRs." },
        { id: "0003", desc: "RS256 JWT in an HttpOnly cookie, minimal token and roles from the database." },
        { id: "0004", desc: "Multi-company isolation through the cid claim." },
        { id: "0005", desc: "A single permission matrix in code." },
        { id: "0006", desc: "Backend organised by context instead of by layer." },
        { id: "0007", desc: "Limit of 300 lines per file and 120 per use case, checked in CI." },
        { id: "0008", desc: "snake_case API v2 living alongside v1 during the migration." },
        { id: "0009", desc: "Managed or self-managed company mode." },
        { id: "0010", desc: "Migrations with a pre-step and an idempotent repair script." },
        { id: "0011", desc: "Per-IP rate limiting at the gateway (per-account pending)." },
        { id: "0012", desc: "Audited read-only impersonation for support." },
      ],
    },
    database: {
      title: "Data structure (PostgreSQL 16)",
      desc: "Schema managed with SQLAlchemy and Alembic. JSONB columns let each company configure taxes, workday types and settings without changing the schema. The examples are fictional.",
      enumsTitle: "Enumerated types",
      enums: [
        { name: "userrole", desc: "Global user role: admin (platform administrator) or user." },
        { name: "companyrole", desc: "Role inside a company: admin, manager or worker." },
        { name: "subscriptionstatus", desc: "Module subscription status: active, trial, cancelled or expired." },
      ],
      tablesTitle: "Entity-relationship diagram",
      hint: "Click any table to inspect its columns, relations and JSONB examples.",
      columnsCount: "columns",
      relationsLabel: "Relations",
      coreLabel: "Core",
      closeLabel: "Close",
      columnsLabel: "Schema columns",
      columnHeader: "Column",
      typeHeader: "Constraints / Type",
      jsonbLabel: "JSONB columns usage",
      exampleLabel: "JSON example",
      tables: [
        {
          id: "users",
          name: "users",
          desc: "Registered users. Stores credentials, global role and 2FA state. The email is unique and case-insensitive. The active company is no longer stored here: it comes from the token.",
          columns: "id (PK, uuid) • email (unique, lower) • hashed_password • first_name • last_name • role (userrole enum) • is_active • must_change_password • is_2fa_enabled • otp_secret (Fernet encrypted) • created_at • updated_at",
        },
        {
          id: "companies",
          name: "companies",
          desc: "Companies (ski schools and other businesses). Tax configuration, workday types and settings live in JSONB columns. is_managed tells a managed company from a self-managed one.",
          columns: "id (PK, uuid) • name (varchar 120) • tax_config (JSONB) • worklog_definitions (JSONB) • settings (JSONB) • is_active • is_managed • created_at • updated_at",
          jsonb: [
            {
              name: "tax_config",
              desc: "Company taxes: a free name (1 to 50 characters) and a rate between 0 and 1, up to 20 entries. Empty or NULL means no taxes.",
              example: `{
  "IRPF": 0.15,
  "Seguridad Social": 0.0648
}`,
            },
            {
              name: "worklog_definitions",
              desc: "The company's workday types. Each one defines its unit (hours, days or fixed), label, options and whether it is active.",
              example: `{
  "particular": {
    "unit": "hours",
    "label": "Private lesson",
    "options": ["Coordination"],
    "is_active": true
  },
  "cursillo": {
    "unit": "days",
    "label": "Group course",
    "options": [],
    "is_active": true
  }
}`,
            },
            {
              name: "settings",
              desc: "Company settings: the default gross or net value for new members. The _platform block, editable only by the platform administrator, holds the plan, limits and enabled modules.",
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
          desc: "Many-to-many link between users and companies, with a composite primary key (user_id + company_id). Defines the role in the company, the listing order and the member's contract rates.",
          columns: "user_id (PK, FK → users) • company_id (PK, FK → companies) • role (companyrole enum, default: worker) • is_active • sort_order (default: 1000) • rates_config (JSONB) • settings (JSONB) • joined_at • updated_at",
          jsonb: [
            {
              name: "rates_config",
              desc: "Member rates per workday type: base rate, whether it is gross, tax overrides by name (a null value does not override) and extras with an amount and per-unit mode.",
              example: `{
  "particular": {
    "base_rate": 24.0,
    "is_gross": true,
    "tax_overrides": { "IRPF": 0.02 },
    "extras": {
      "Coordination": { "value": 5.0, "per_unit": false }
    }
  }
}`,
            },
            {
              name: "settings",
              desc: "Member preferences inside the company. Only an allow-list of keys is accepted (notifications, ui_preferences, allow_tutorial and allow_coordination) with a maximum size.",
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
          desc: "Recorded workdays. Each row stores dates, times, duration and the computed gross and net amounts, plus a calculation snapshot so changing rates never alters old records. Indexed by company and date and by user and date.",
          columns: "id (PK, uuid) • user_id (FK → users) • company_id (FK → companies) • type • start_date • end_date (>= start_date) • start_time • end_time • duration (numeric) • net_amount (numeric) • gross_amount (numeric) • extra_data (JSONB) • description • calculation_snapshot (JSONB) • created_at • updated_at",
          jsonb: [
            {
              name: "extra_data",
              desc: "Additional workday data. The selected options (rate extras) are stored under the opciones key.",
              example: `{
  "opciones": {
    "Coordination": true
  }
}`,
            },
            {
              name: "calculation_snapshot",
              desc: "Immutable copy of the calculation: breakdown lines, unit, gross or net mode and the effective taxes applied.",
              example: `{
  "version": "2.3-free-taxes",
  "lines": [
    { "type": "income", "label": "Private lesson", "value": 108.0 },
    { "type": "subtotal", "label": "Total Gross", "value": 108.0 },
    { "type": "tax", "code": "IRPF", "label": "IRPF (15.0%)", "value": -16.2 },
    { "type": "tax", "code": "Seguridad Social", "label": "Seguridad Social (6.48%)", "value": -7.0 },
    { "type": "total", "label": "Total Net", "value": 84.8 }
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
          desc: "Active sessions. Only the SHA-256 hash of the refresh token is stored, with expiry and individual revocation.",
          columns: "id (PK, uuid) • user_id (FK → users) • refresh_token_hash (unique) • expires_at • revoked_at • device_name • ip_address • is_active • last_active • created_at",
        },
        {
          id: "auditLogs",
          name: "audit_logs",
          desc: "Audit of platform and company actions (configuration changes, members, impersonation). Records who acted, on whom, and the previous and new values.",
          columns: "id (PK, uuid) • action • actor_user_id (FK → users) • company_id • target_user_id • old_value (JSONB) • new_value (JSONB) • reason • extra_data (JSONB) • created_at",
          jsonb: [
            {
              name: "old_value / new_value",
              desc: "State before and after the modified data, for example in a company.tax_config_changed action.",
              example: `{
  "old_value": { "IRPF": 0.15 },
  "new_value": { "IRPF": 0.16 }
}`,
            },
            {
              name: "extra_data",
              desc: "Additional context for the action, for example the target of an impersonation.",
              example: `{
  "target_email": "worker@example.test"
}`,
            },
          ],
        },
        {
          id: "appModules",
          name: "app_modules",
          desc: "Catalogue of platform modules. Only the platform administrator creates or edits modules.",
          columns: "id (PK, uuid) • code_name (unique) • name • description • is_active • created_at • updated_at",
        },
        {
          id: "moduleSubscriptions",
          name: "module_subscriptions",
          desc: "A company's subscription to a catalogue module, with a status and optional expiry. A partial unique index prevents two active subscriptions to the same module in the same company.",
          columns: "id (PK, uuid) • module_id (FK → app_modules) • company_id (FK → companies) • status (subscriptionstatus enum) • expires_at • notes • created_at • updated_at",
        },
        {
          id: "companyInvitations",
          name: "company_invitations",
          desc: "Single-use email invitations to join a company. Only the token hash is stored. A partial unique index prevents two pending invitations for the same email in the same company.",
          columns: "id (PK, uuid) • company_id (FK → companies) • email • token_hash (unique) • invited_by_user_id (FK → users) • expires_at • accepted_at • accepted_by_user_id (FK → users) • cancelled_at • created_at • updated_at",
        },
      ],
    },
    note: "Production project. The full documentation includes sensitive configuration that has been deliberately left out.",
  },
  pisos: {
    back: "Back to Portfolio",
    title: "Portal Pisos | SaaS for landlords",
    subtitle: "It brings together in one place what a landlord with one to three rented flats keeps in Excel, on paper or in folders. It is free.",
    openApp: "Open the application",
    stats: [
      { label: "First commit", value: "9 Nov 2026" },
      { label: "v0.1.0 (3 days later)", value: "12 Nov 2026" },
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
  agents: {
    back: "Back to Portfolio",
    title: "Agent workflow | Autonomous implementation with limits",
    subtitle: "How I work with AI agents on Ski Vesotel: every task is an issue, implemented with TDD in an isolated environment and reviewed by other agents, while I keep the decision on what reaches production.",
    projectLink: "See the Ski Vesotel project",
    stats: [
      { value: "1,103", label: "Repository commits" },
      { value: "6", label: "Subagents with a defined role and model" },
      { value: "14", label: "Skills that automate the cycle" },
      { value: "2", label: "Issues in progress at most" },
    ],
    rules: {
      title: "A single source of rules",
      desc: "Agents do not guess how to work: they read it. One versioned file in the repository sets the rules and everything else points to it.",
      items: [
        { name: "CLAUDE.md", desc: "Mandatory rules for Git, style, versioning and secrets, plus the description of the workflow. It is the only source of truth." },
        { name: "AGENTS.md", desc: "A short file for external agents, which do not read CLAUDE.md by default. It only points to it and repeats the key prohibitions; rules are never duplicated." },
        { name: "Documentation", desc: "Decisions (ADRs), domain, workflow, operations and product, with an index that says what to read for each task." },
        { name: "Hooks and permissions", desc: "Critical rules do not depend on the agent remembering them: hooks and permissions enforce them." },
      ],
    },
    lifecycle: {
      title: "Life of a task",
      desc: "Every task lives as an issue and goes through the same steps, each with its own skill.",
      steps: [
        { name: "/issue-create", desc: "The idea or finding becomes an issue in the backlog." },
        { name: "/issue-triage", desc: "Context, applicable rules and acceptance criteria are completed. Once everything is clear, the issue gets the ready label." },
        { name: "/issue-start", desc: "Creates an isolated worktree from origin/develop and launches an agent with the task." },
        { name: "/issue-work", desc: "Plan, TDD, verification, reviewers, commit, PR and merge to develop when it applies." },
        { name: "Archive", desc: "The worktree is archived and its Docker stack is brought down." },
        { name: "/release", desc: "PR from develop to main. I do the merge." },
      ],
      note: "At most 2 issues in progress at a time, sharing no files and with a single active migration.",
    },
    delegation: {
      title: "Tiered delegation",
      desc: "The orchestrator decides, verifies with a short command and talks to me. Mechanical work goes to a cheap model and anything that needs judgement goes to a more capable one.",
      items: [
        { name: "backend-dev and frontend-dev", model: "Haiku", desc: "They implement a closed brief without widening the scope. If it is ambiguous, they send the question back." },
        { name: "tester", model: "Haiku", desc: "Writes the tests first (TDD), runs them and quotes the real result." },
        { name: "code-reviewer", model: "Sonnet", desc: "Always reviews and issues VERDICT: APTO or NO APTO, based on criteria, scope, multi-tenant isolation and CHANGELOG." },
        { name: "security-reviewer", model: "Sonnet", desc: "Joins when the change touches authentication, permissions, endpoints, the gateway or secrets." },
        { name: "database-reviewer", model: "Sonnet", desc: "Joins when the change touches models, queries or migrations." },
        { name: "External agents", model: "Orca", desc: "Codex, Cursor, Grok and Antigravity run one per worktree. The first three only get narrow, mechanical tasks." },
      ],
      rule: "Subagents never invoke other subagents and each returns a short, verifiable result. When delegating I pass exact paths, the acceptance criterion and the verification command, never a plain \"read the docs\".",
    },
    autonomy: {
      title: "Autonomy with limits",
      desc: "An architecture decision (ADR) defines how far the agent can go. Inside /issue-work it can close the full cycle; outside it, only through the intended paths.",
      allowedTitle: "The agent can",
      allowed: [
        "Commit, push its branch and open the PR to develop.",
        "Merge to develop with a merge commit, only when checks are green and the reviewers' verdict is APTO.",
        "Run the commit, push and PR skills on its own initiative, and only that way.",
      ],
      reservedTitle: "Always stays with me",
      reserved: [
        "The merge to main, that is, what reaches production.",
        "Changing hooks, skills and agent definitions.",
        "Squash, rebase and force-push, forbidden for everyone.",
      ],
    },
    safeguards: {
      title: "Safeguards",
      items: [
        { name: "Protected branches", desc: "main and develop accept neither direct pushes nor edits: hooks block them. Each issue lives in its own branch and worktree." },
        { name: "Secrets out of reach", desc: "A hook prevents reading .env and keys. Tests generate their credentials at run time instead of carrying them in the code." },
        { name: "Protected configuration", desc: ".claude/ and .githooks/ are denied for editing: an agent cannot relax its own rules." },
        { name: "Independent review", desc: "Whoever implements does not review. On NO APTO the work is repeated, with at most 3 rounds before the issue is marked as blocked." },
        { name: "Orderly versioning", desc: "PRs do not touch the version: they only add their line to the CHANGELOG. The release skill bumps the version." },
        { name: "Own verification", desc: "The main session checks the result with git diff and the tests before accepting it." },
      ],
    },
    worktrees: {
      title: "One worktree per issue",
      desc: "Each task runs in its own environment, outside the main checkout, which always stays on develop.",
      items: [
        "A branch named type/number-description, one worktree, one issue and one PR.",
        "A setup script generates the worktree's .env with its own ports and project name, so several Docker stacks can coexist.",
        "When archiving, another script brings the stack down and deletes its volumes.",
        "If the agent stops, it leaves local wip commits and picks up where it left off.",
      ],
    },
    limits: {
      title: "What I do not delegate",
      items: [
        "The decision to publish: the merge to main is always mine.",
        "Judgement without review: design, security and migrations always go through a reviewer.",
        "Lower-tier external agents only get mechanical, narrow work, with limited quota.",
      ],
    },
  },
};
