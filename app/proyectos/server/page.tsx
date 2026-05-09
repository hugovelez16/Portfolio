'use client';

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, ServerIcon, Share2Icon, BoxIcon } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function ServerVesotelPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {t.server.back}
            </Link>
          </Button>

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

            {/* Networks Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <Share2Icon className="h-6 w-6" /> {t.server.networks.title}
            </h2>
            <div className="overflow-x-auto rounded-lg border shadow-sm">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted text-muted-foreground uppercase">
                  <tr>
                    <th className="px-6 py-3">{t.server.networks.table.network}</th>
                    <th className="px-6 py-3">{t.server.networks.table.type}</th>
                    <th className="px-6 py-3">{t.server.networks.table.description}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-6 py-4 font-mono font-medium">proxy_network</td>
                    <td className="px-6 py-4">bridge (ext)</td>
                    <td className="px-6 py-4">{t.server.networks.proxyDesc}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-mono font-medium">vesotel_network</td>
                    <td className="px-6 py-4">bridge</td>
                    <td className="px-6 py-4">{t.server.networks.vesotelDesc}</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-mono font-medium">authentik_network</td>
                    <td className="px-6 py-4">bridge</td>
                    <td className="px-6 py-4">{t.server.networks.authentikDesc}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Services Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <BoxIcon className="h-6 w-6" /> {t.server.services.title}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
                
                {/* Infraestructura */}
                <div className="col-span-1 md:col-span-2 space-y-4">
                     <h3 className="text-xl font-bold border-b pb-2">{t.server.services.infra.title}</h3>
                     <div className="grid gap-4 md:grid-cols-3">
                         <div className="p-4 bg-card border rounded-lg">
                           <h4 className="font-bold text-indigo-600 dark:text-indigo-400">Reverse Proxy (Caddy)</h4>
                           <p className="text-sm text-muted-foreground mt-2">{t.server.services.infra.caddy}</p>
                         </div>
                         <div className="p-4 bg-card border rounded-lg">
                           <h4 className="font-bold text-indigo-600 dark:text-indigo-400">Pi-hole</h4>
                           <p className="text-sm text-muted-foreground mt-2">{t.server.services.infra.pihole}</p>
                         </div>
                         <div className="p-4 bg-card border rounded-lg">
                           <h4 className="font-bold text-indigo-600 dark:text-indigo-400">Authentik (SSO)</h4>
                           <p className="text-sm text-muted-foreground mt-2">{t.server.services.infra.authentik}</p>
                         </div>
                     </div>
                </div>

                 {/* Media Stack */}
                 <div className="p-6 bg-muted/30 rounded-xl border">
                    <h3 className="text-lg font-bold mb-3">{t.server.services.media.title}</h3>
                     <p className="text-sm text-muted-foreground mb-4">{t.server.services.media.desc}</p>
                     <div className="flex flex-wrap gap-2">
                         {["Jellyfin", "Plex", "Radarr", "Sonarr", "Prowlarr", "Qbittorrent"].map((tag) => (
                             <span key={tag} className="px-2 py-1 bg-background border rounded text-xs font-mono">{tag}</span>
                         ))}
                     </div>
                 </div>

                 {/* Gestion */}
                 <div className="p-6 bg-muted/30 rounded-xl border">
                    <h3 className="text-lg font-bold mb-3">{t.server.services.mgmt.title}</h3>
                     <ul className="space-y-2 text-sm text-muted-foreground">
                         <li><strong>Homepage:</strong> {t.server.services.mgmt.homepage}</li>
                         <li><strong>Portainer:</strong> {t.server.services.mgmt.portainer}</li>
                         <li><strong>Uptime Kuma:</strong> {t.server.services.mgmt.uptime}</li>
                         <li><strong>Vaultwarden:</strong> {t.server.services.mgmt.vaultwarden}</li>
                      </ul>
                 </div>

                 {/* Desarrollo */}
                 <div className="p-6 bg-muted/30 rounded-xl border">
                    <h3 className="text-lg font-bold mb-3">{t.server.services.dev.title}</h3>
                     <ul className="space-y-2 text-sm text-muted-foreground">
                         <li><strong>JupyterLab:</strong> {t.server.services.dev.jupyter}</li>
                         <li><strong>DAI Stack:</strong> {t.server.services.dev.dai}</li>
                         <li><strong>Odoo ERP:</strong> {t.server.services.dev.odoo}</li>
                     </ul>
                 </div>

            </div>

             <div className="mt-12 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {t.server.note}
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
