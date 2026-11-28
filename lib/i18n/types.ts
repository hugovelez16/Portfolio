export type Dictionary = {
  home: {
    hero: { cvButton: string; contactButton: string };
    about: { title: string };
    skills: { languages: string };
    education: { title: string; certification: string; issued: string; viewCredential: string };
    projects: { title: string; cta: string };
    experience: { title: string };
    contact: { title: string; subtitle: string; button: string };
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
  };
  vesotel: {
    back: string;
    title: string;
    subtitle: string;
    architecture: {
      title: string;
      desc: string;
      frontend: {
        title: string;
        container: string;
        framework: string;
        port: string;
        build: string;
      };
      backend: {
        title: string;
        container: string;
        framework: string;
        db: string;
        auth: string;
      };
      redis: {
        title: string;
        desc: string;
      };
      caption: string;
    };
    saas: {
      title: string;
      desc: string;
      dynamicScoping: {
        title: string;
        desc: string;
      };
      impersonation: {
        title: string;
        desc: string;
      };
      twoFactor: {
        title: string;
        desc: string;
      };
      sessionMgmt: {
        title: string;
        desc: string;
      };
    };
    database: {
      title: string;
      desc: string;
      enums: {
        title: string;
        userrole: string;
        companyrole: string;
      };
      tables: {
        title: string;
        users: {
          name: string;
          desc: string;
          columns: string;
        };
        companies: {
          name: string;
          desc: string;
          columns: string;
          jsonb: {
            taxConfig: { name: string; desc: string; example: string };
            worklogDefinitions: { name: string; desc: string; example: string };
            settings: { name: string; desc: string; example: string };
          };
        };
        companyMembers: {
          name: string;
          desc: string;
          columns: string;
          jsonb: {
            ratesConfig: { name: string; desc: string; example: string };
            settings: { name: string; desc: string; example: string };
          };
        };
        workLogs: {
          name: string;
          desc: string;
          columns: string;
          jsonb: {
            extraData: { name: string; desc: string; example: string };
            calculationSnapshot: { name: string; desc: string; example: string };
          };
        };
        userSessions: {
          name: string;
          desc: string;
          columns: string;
        };
        auditLogs: {
          name: string;
          desc: string;
          columns: string;
          jsonb: {
            extraData: { name: string; desc: string; example: string };
          };
        };
      };
    };
    cicd: {
      title: string;
      desc: string;
      step1: {
        title: string;
        desc: string;
      };
      step2: {
        title: string;
        desc: string;
      };
      step3: {
        title: string;
        desc: string;
      };
      step4: {
        title: string;
        desc: string;
      };
      ghcrNote: string;
    };
    security: {
      title: string;
      desc: string;
      layer1: {
        title: string;
        desc: string;
      };
      layer2: {
        title: string;
        desc: string;
      };
      layer3: {
        title: string;
        desc: string;
      };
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
  modal: {
    close: string;
  };
};
