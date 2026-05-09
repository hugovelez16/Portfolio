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
    networks: {
      title: string;
      table: {
        network: string;
        type: string;
        description: string;
      };
      proxyDesc: string;
      vesotelDesc: string;
      authentikDesc: string;
    };
    services: {
      title: string;
      infra: {
        title: string;
        caddy: string;
        pihole: string;
        authentik: string;
      };
      media: {
        title: string;
        desc: string;
      };
      mgmt: {
        title: string;
        homepage: string;
        portainer: string;
        uptime: string;
        vaultwarden: string;
      };
      dev: {
        title: string;
        jupyter: string;
        dai: string;
        odoo: string;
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
      caption: string;
    };
    database: {
      title: string;
      desc: string;
      caption: string;
      tables: {
        title: string;
        users: string;
        companies: string;
        pivot: string;
        rates: string;
        worklog: string;
      };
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
};
