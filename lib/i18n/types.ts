export type Dictionary = {
  home: {
    hero: {
      subtitle: string;
      cvButton: string;
      contactButton: string;
    };
    about: {
      title: string;
      p1: string;
      p2: string;
    };
    skills: {
      infrastructure: string;
      development: string;
      tools: string;
    };
    education: {
      title: string;
      certification: string;
      issued: string;
      viewCredential: string;
      cert1Desc: string;
      cert1Note: string;
      cert2Desc: string;
      cert2Note: string;
      degree: string;
      university: string;
      degreeFocus: string;
      degreeDates: string;
      highSchool: string;
      highSchoolDates: string;
    };
    projects: {
      title: string;
      cta: string;
      server: {
        name: string;
        description: string;
      };
      vesotel: {
        name: string;
        description: string;
      };
    };
    experience: {
      title: string;
      card1: {
        title: string;
        company: string;
        role: string;
        description: string;
      };
      card2: {
        title: string;
        company: string;
        role: string;
        description: string;
      };
      card3: {
        title: string;
        company: string;
        role: string;
        description: string;
      };
    };
    contact: {
      title: string;
      subtitle: string;
      button: string;
    };
    footer: string;
  };
  server: {
    back: string;
    title: string;
    subtitle: string;
    overview: {
      title: string;
      desc: string;
      migration: string;
    };
    proxmox: {
      title: string;
      desc: string;
      node1: string;
      node2: string;
      clusterNote: string;
    };
    networking: {
      title: string;
      desc: string;
      mikrotik: string;
      subnet: string;
      isolation: string;
    };
    vms: {
      title: string;
      desc: string;
      nginxProxy: {
        name: string;
        desc: string;
      };
      mediaServer: {
        name: string;
        desc: string;
        status: string;
        services: string[];
      };
      dockerServices: {
        name: string;
        desc: string;
        firefly: {
          name: string;
          desc: string;
        };
        pgadmin: {
          name: string;
          desc: string;
        };
        odoo: {
          name: string;
          desc: string;
        };
      };
      floci: {
        name: string;
        desc: string;
        detail: string;
      };
    };
    lxc: {
      title: string;
      desc: string;
    };
    legacy: {
      title: string;
      desc: string;
      services: {
        pihole: string;
        authentik: string;
        homepage: string;
        portainer: string;
        uptimeKuma: string;
        vaultwarden: string;
        jupyter: string;
      };
    };
    note: string;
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
  modal: {
    close: string;
  };
};
