export type Dictionary = {
  home: {
    hero: { cvButton: string; contactButton: string };
    about: { title: string };
    skills: { languages: string };
    education: { title: string; certification: string; issued: string; viewCredential: string };
    projects: { title: string; cta: string };
    experience: { title: string };
    contact: {
      title: string;
      subtitle: string;
      button: string;
      dialog: {
        title: string;
        subtitle: string;
        emailLabel: string;
        sendEmail: string;
        copy: string;
        copied: string;
        whatsappLabel: string;
        openWhatsapp: string;
        close: string;
      };
    };
    footer: string;
  };
  server: {
    back: string;
    title: string;
    subtitle: string;
    layers: {
      title: string;
      desc: string;
      items: { name: string; desc: string }[];
    };
    gitops: {
      title: string;
      desc: string;
      flowTitle: string;
      flow: string[];
      noWebhook: string;
      secrets: string;
      fallback: string;
    };
    services: {
      title: string;
      desc: string;
      items: { name: string; tag: string; desc: string }[];
    };
    k8s: {
      title: string;
      statusBadge: string;
      desc: string;
      stack: { name: string; desc: string }[];
      nodesTitle: string;
      nodes: string[];
      ansibleTitle: string;
      ansible: string;
      nextTitle: string;
      next: string[];
    };
    backups: {
      title: string;
      items: string[];
    };
    mikrotik: {
      title: string;
      desc: string;
      imageAlt: string;
      caption: string;
    };
  };
  vesotel: {
    back: string;
    title: string;
    subtitle: string;
    users: string;
    openApp: string;
    repoLink: string;
    agentsLink: string;
    stats: { label: string; value: string }[];
    stack: { title: string; items: { name: string; desc: string }[] };
    architecture: {
      title: string;
      desc: string;
      containers: { name: string; desc: string }[];
      networksTitle: string;
      networks: { name: string; desc: string }[];
      access: string;
    };
    features: { title: string; items: { name: string; desc: string }[] };
    security: { title: string; items: { name: string; desc: string }[]; };
    cicd: { title: string; items: { name: string; desc: string }[] };
    adrs: { title: string; items: { id: string; desc: string }[] };
    database: {
      title: string;
      desc: string;
      enumsTitle: string;
      enums: { name: string; desc: string }[];
      tablesTitle: string;
      hint: string;
      columnsCount: string;
      relationsLabel: string;
      coreLabel: string;
      closeLabel: string;
      columnsLabel: string;
      columnHeader: string;
      typeHeader: string;
      jsonbLabel: string;
      exampleLabel: string;
      tables: {
        id: string;
        name: string;
        desc: string;
        columns: string;
        jsonb?: { name: string; desc: string; example: string }[];
      }[];
    };
    note: string;
  };
  pisos: {
    back: string;
    title: string;
    subtitle: string;
    openApp: string;
    stats: { label: string; value: string }[];
    features: { title: string; items: string[] };
    stack: { title: string; items: { name: string; desc: string }[] };
    architecture: { title: string; desc: string; items: { name: string; desc: string }[]; access: string };
    quality: { title: string; items: { name: string; desc: string }[] };
    decisions: { title: string; items: string[] };
  };
  agents: {
    back: string;
    title: string;
    subtitle: string;
    projectLink: string;
    stats: { label: string; value: string }[];
    rules: { title: string; desc: string; items: { name: string; desc: string }[] };
    lifecycle: { title: string; desc: string; steps: { name: string; desc: string }[]; note: string };
    delegation: {
      title: string;
      desc: string;
      items: { name: string; model: string; desc: string }[];
      rule: string;
    };
    autonomy: {
      title: string;
      desc: string;
      allowedTitle: string;
      allowed: string[];
      reservedTitle: string;
      reserved: string[];
    };
    safeguards: { title: string; items: { name: string; desc: string }[] };
    worktrees: { title: string; desc: string; items: string[] };
    limits: { title: string; items: string[] };
  };
};
