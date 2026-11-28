'use client';

import { useState } from 'react';
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ServiceModal } from "@/components/ui/service-modal";
import {
  ArrowLeftIcon, ServerIcon, NetworkIcon, MonitorIcon, HardDriveIcon,
  ContainerIcon, ShieldCheckIcon, DatabaseIcon, BarChart3Icon,
  GlobeIcon, KeyIcon, LayoutDashboardIcon, ActivityIcon,
  LockIcon, BookOpenIcon, DollarSignIcon, WrenchIcon,
  CloudIcon, BoxIcon, FilmIcon, InfoIcon
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

type ModalId = 'nginx' | 'media' | 'docker' | 'floci' | 'firefly' | 'pgadmin' | 'odoo' | 'legacy' | null;

export default function ServerVesotelPage() {
  const { t } = useLanguage();
  const [activeModal, setActiveModal] = useState<ModalId>(null);

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {t.server.back}
            </Link>
          </Button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
              <ServerIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              {t.server.title}
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-8">
              {t.server.subtitle}
            </p>

            {/* Overview Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <InfoIcon className="h-6 w-6" /> {t.server.overview.title}
              </h2>
              <div className="p-6 rounded-xl border bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/20 dark:to-purple-950/20 space-y-4">
                <p className="text-muted-foreground">{t.server.overview.desc}</p>
                <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                  <ActivityIcon className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-amber-800 dark:text-amber-200">{t.server.overview.migration}</p>
                </div>
              </div>
            </section>

            {/* Proxmox Cluster Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <MonitorIcon className="h-6 w-6" /> {t.server.proxmox.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{t.server.proxmox.desc}</p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="p-5 border rounded-xl bg-card hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                      <ServerIcon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h4 className="font-bold">Node 1</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{t.server.proxmox.node1}</p>
                </div>
                <div className="p-5 border rounded-xl bg-card hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-1.5 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                      <ServerIcon className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <h4 className="font-bold">Node 2</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{t.server.proxmox.node2}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground italic">{t.server.proxmox.clusterNote}</p>
            </section>

            {/* Network Architecture */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <NetworkIcon className="h-6 w-6" /> {t.server.networking.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{t.server.networking.desc}</p>
              <div className="grid gap-4">
                <div className="p-5 border rounded-xl bg-gradient-to-r from-blue-50/50 to-cyan-50/50 dark:from-blue-950/20 dark:to-cyan-950/20">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex-shrink-0">
                      <GlobeIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">MikroTik Router</h4>
                      <p className="text-sm text-muted-foreground">{t.server.networking.mikrotik}</p>
                    </div>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-5 border rounded-xl bg-card">
                    <div className="flex items-start gap-3">
                      <ShieldCheckIcon className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold mb-1 text-sm">Subnet</h4>
                        <p className="text-sm text-muted-foreground">{t.server.networking.subnet}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-5 border rounded-xl bg-card">
                    <div className="flex items-start gap-3">
                      <LockIcon className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold mb-1 text-sm">Isolation</h4>
                        <p className="text-sm text-muted-foreground">{t.server.networking.isolation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Virtual Machines Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <HardDriveIcon className="h-6 w-6" /> {t.server.vms.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{t.server.vms.desc}</p>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Nginx Proxy Manager Card */}
                <button
                  onClick={() => setActiveModal('nginx')}
                  className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                        <GlobeIcon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <h4 className="font-bold">{t.server.vms.nginxProxy.name}</h4>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full">LXC</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.server.vms.nginxProxy.desc}</p>
                  <span className="mt-3 inline-block text-xs font-medium text-indigo-500 group-hover:text-indigo-600 dark:text-indigo-400 transition-colors">
                    + info →
                  </span>
                </button>

                {/* Media Server Card */}
                <button
                  onClick={() => setActiveModal('media')}
                  className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-violet-300 dark:hover:border-violet-700 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-violet-100 dark:bg-violet-900/30 rounded-lg">
                        <FilmIcon className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                      </div>
                      <h4 className="font-bold">{t.server.vms.mediaServer.name}</h4>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full animate-pulse">
                      {t.server.vms.mediaServer.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.server.vms.mediaServer.desc}</p>
                  <span className="mt-3 inline-block text-xs font-medium text-violet-500 group-hover:text-violet-600 dark:text-violet-400 transition-colors">
                    + info →
                  </span>
                </button>

                {/* Docker Services Card */}
                <button
                  onClick={() => setActiveModal('docker')}
                  className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <ContainerIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h4 className="font-bold">{t.server.vms.dockerServices.name}</h4>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">VM</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.server.vms.dockerServices.desc}</p>
                  <div className="mt-3 flex items-center gap-2 flex-wrap">
                    {['Firefly III', 'pgAdmin', 'Odoo'].map(s => (
                      <span key={s} className="text-[10px] font-mono px-1.5 py-0.5 bg-muted rounded">{s}</span>
                    ))}
                    <span className="text-xs font-medium text-blue-500 group-hover:text-blue-600 dark:text-blue-400 transition-colors ml-auto">
                      + info →
                    </span>
                  </div>
                </button>

                {/* Floci Card */}
                <button
                  onClick={() => setActiveModal('floci')}
                  className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                        <CloudIcon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      </div>
                      <h4 className="font-bold">{t.server.vms.floci.name}</h4>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full">VM</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t.server.vms.floci.desc}</p>
                  <span className="mt-3 inline-block text-xs font-medium text-amber-500 group-hover:text-amber-600 dark:text-amber-400 transition-colors">
                    + info →
                  </span>
                </button>
              </div>
            </section>

            {/* LXC Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <BoxIcon className="h-6 w-6" /> {t.server.lxc.title}
              </h2>
              <div className="p-5 border rounded-xl bg-gradient-to-r from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20">
                <p className="text-sm text-muted-foreground">{t.server.lxc.desc}</p>
              </div>
            </section>

            {/* Legacy Server Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <ServerIcon className="h-6 w-6" /> {t.server.legacy.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{t.server.legacy.desc}</p>

              <button
                onClick={() => setActiveModal('legacy')}
                className="w-full text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-rose-300 dark:hover:border-rose-700 transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-rose-100 dark:bg-rose-900/30 rounded-lg">
                      <ContainerIcon className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                    </div>
                    <h4 className="font-bold">Docker Services (Legacy)</h4>
                  </div>
                  <span className="text-xs font-medium text-rose-500 group-hover:text-rose-600 dark:text-rose-400 transition-colors">
                    + info →
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Pi-hole', 'Authentik', 'Homepage', 'Portainer', 'Uptime Kuma', 'Vaultwarden', 'JupyterLab'].map(s => (
                    <span key={s} className="text-[11px] font-mono px-2 py-0.5 bg-muted rounded">{s}</span>
                  ))}
                </div>
              </button>
            </section>

            {/* Final Note */}
            <div className="mt-12 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {t.server.note}
              </p>
            </div>
          </div>
        </BlurFade>
      </div>

      {/* ========== MODALS ========== */}

      {/* Nginx Proxy Manager Modal */}
      <ServiceModal
        isOpen={activeModal === 'nginx'}
        onClose={() => setActiveModal(null)}
        title={t.server.vms.nginxProxy.name}
        icon={<GlobeIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />}
        accentColor="indigo"
      >
        <p className="text-muted-foreground">{t.server.vms.nginxProxy.desc}</p>
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="text-center p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg">
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">SSL</p>
            <p className="text-[10px] text-muted-foreground mt-1">Let&apos;s Encrypt</p>
          </div>
          <div className="text-center p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg">
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">LXC</p>
            <p className="text-[10px] text-muted-foreground mt-1">Proxmox</p>
          </div>
          <div className="text-center p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-lg">
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">GUI</p>
            <p className="text-[10px] text-muted-foreground mt-1">Web UI</p>
          </div>
        </div>
      </ServiceModal>

      {/* Media Server Modal */}
      <ServiceModal
        isOpen={activeModal === 'media'}
        onClose={() => setActiveModal(null)}
        title={t.server.vms.mediaServer.name}
        icon={<FilmIcon className="h-5 w-5 text-violet-600 dark:text-violet-400" />}
        accentColor="violet"
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-mono px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full animate-pulse">
            {t.server.vms.mediaServer.status}
          </span>
        </div>
        <p className="text-muted-foreground">{t.server.vms.mediaServer.desc}</p>
        <div className="mt-4 space-y-2">
          {t.server.vms.mediaServer.services.map((service) => (
            <div key={service} className="flex items-center gap-2 p-2 bg-violet-50 dark:bg-violet-950/30 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-violet-500" />
              <span className="text-sm font-mono font-medium">{service}</span>
            </div>
          ))}
        </div>
      </ServiceModal>

      {/* Docker Services Modal */}
      <ServiceModal
        isOpen={activeModal === 'docker'}
        onClose={() => setActiveModal(null)}
        title={t.server.vms.dockerServices.name}
        icon={<ContainerIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />}
        accentColor="blue"
      >
        <p className="text-muted-foreground mb-4">{t.server.vms.dockerServices.desc}</p>

        {/* Firefly */}
        <div className="p-4 border rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 space-y-2">
          <div className="flex items-center gap-2">
            <DollarSignIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <h4 className="font-bold text-sm">{t.server.vms.dockerServices.firefly.name}</h4>
          </div>
          <p className="text-sm text-muted-foreground">{t.server.vms.dockerServices.firefly.desc}</p>
        </div>

        {/* pgAdmin */}
        <div className="p-4 border rounded-xl bg-blue-50/50 dark:bg-blue-950/20 space-y-2">
          <div className="flex items-center gap-2">
            <DatabaseIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h4 className="font-bold text-sm">{t.server.vms.dockerServices.pgadmin.name}</h4>
          </div>
          <p className="text-sm text-muted-foreground">{t.server.vms.dockerServices.pgadmin.desc}</p>
        </div>

        {/* Odoo */}
        <div className="p-4 border rounded-xl bg-amber-50/50 dark:bg-amber-950/20 space-y-2">
          <div className="flex items-center gap-2">
            <BarChart3Icon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h4 className="font-bold text-sm">{t.server.vms.dockerServices.odoo.name}</h4>
          </div>
          <p className="text-sm text-muted-foreground">{t.server.vms.dockerServices.odoo.desc}</p>
        </div>
      </ServiceModal>

      {/* Floci Modal */}
      <ServiceModal
        isOpen={activeModal === 'floci'}
        onClose={() => setActiveModal(null)}
        title={t.server.vms.floci.name}
        icon={<CloudIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />}
        accentColor="amber"
      >
        <p className="text-muted-foreground">{t.server.vms.floci.desc}</p>
        <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg">
          <p className="text-sm text-amber-800 dark:text-amber-200">{t.server.vms.floci.detail}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {['S3', 'Lambda', 'DynamoDB', 'SQS', 'SNS', 'IAM'].map(svc => (
            <span key={svc} className="text-xs font-mono px-2 py-1 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-md border border-amber-200 dark:border-amber-800">
              {svc}
            </span>
          ))}
        </div>
      </ServiceModal>

      {/* Legacy Services Modal */}
      <ServiceModal
        isOpen={activeModal === 'legacy'}
        onClose={() => setActiveModal(null)}
        title={t.server.legacy.title}
        icon={<ServerIcon className="h-5 w-5 text-rose-600 dark:text-rose-400" />}
        accentColor="rose"
      >
        <p className="text-muted-foreground mb-4">{t.server.legacy.desc}</p>
        <div className="space-y-3">
          {[
            { icon: <ShieldCheckIcon className="h-4 w-4" />, text: t.server.legacy.services.pihole },
            { icon: <KeyIcon className="h-4 w-4" />, text: t.server.legacy.services.authentik },
            { icon: <LayoutDashboardIcon className="h-4 w-4" />, text: t.server.legacy.services.homepage },
            { icon: <ContainerIcon className="h-4 w-4" />, text: t.server.legacy.services.portainer },
            { icon: <ActivityIcon className="h-4 w-4" />, text: t.server.legacy.services.uptimeKuma },
            { icon: <LockIcon className="h-4 w-4" />, text: t.server.legacy.services.vaultwarden },
            { icon: <BookOpenIcon className="h-4 w-4" />, text: t.server.legacy.services.jupyter },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="mt-0.5 text-rose-500 flex-shrink-0">{item.icon}</div>
              <p className="text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </ServiceModal>
    </main>
  );
}
