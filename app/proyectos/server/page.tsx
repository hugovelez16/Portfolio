import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, ServerIcon, Share2Icon, BoxIcon } from "lucide-react";
import Link from "next/link";

export default function ServerVesotelPage() {
  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> Volver al Portfolio
            </Link>
          </Button>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
              <ServerIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              Servidor Vesotel - Home Lab
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-8">
              Ecosistema de contenedores Docker orquestados, divididos en Stacks y gestionados a través de un único punto de entrada (Reverse Proxy).
            </p>

            {/* Networks Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <Share2Icon className="h-6 w-6" /> Redes y Conectividad
            </h2>
            <div className="overflow-x-auto rounded-lg border shadow-sm">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted text-muted-foreground uppercase">
                  <tr>
                    <th className="px-6 py-3">Red</th>
                    <th className="px-6 py-3">Tipo</th>
                    <th className="px-6 py-3">Descripción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-6 py-4 font-mono font-medium">proxy_network</td>
                    <td className="px-6 py-4">bridge (ext)</td>
                    <td className="px-6 py-4">Pública. Conecta el Proxy con cualquier servicio web.</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-mono font-medium">vesotel_network</td>
                    <td className="px-6 py-4">bridge</td>
                    <td className="px-6 py-4">Privada para Ski Vesotel (Front &lt;-&gt; Back &lt;-&gt; DB).</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-mono font-medium">authentik_network</td>
                    <td className="px-6 py-4">bridge</td>
                    <td className="px-6 py-4">Infraestructura de identidad y autenticación.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Services Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <BoxIcon className="h-6 w-6" /> Catálogo de Servicios
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
                
                {/* Infraestructura */}
                <div className="col-span-1 md:col-span-2 space-y-4">
                     <h3 className="text-xl font-bold border-b pb-2">Infraestructura Base</h3>
                     <div className="grid gap-4 md:grid-cols-3">
                         <div className="p-4 bg-card border rounded-lg">
                           <h4 className="font-bold text-indigo-600 dark:text-indigo-400">Reverse Proxy (Caddy)</h4>
                           <p className="text-sm text-muted-foreground mt-2">Gestiona SSL automático y enruta todo el tráfico entrante.</p>
                         </div>
                         <div className="p-4 bg-card border rounded-lg">
                           <h4 className="font-bold text-indigo-600 dark:text-indigo-400">Pi-hole</h4>
                           <p className="text-sm text-muted-foreground mt-2">DNS Sinkhole para bloqueo de publicidad en toda la red.</p>
                         </div>
                         <div className="p-4 bg-card border rounded-lg">
                           <h4 className="font-bold text-indigo-600 dark:text-indigo-400">Authentik (SSO)</h4>
                           <p className="text-sm text-muted-foreground mt-2">Proveer identidad unificada (OIDC/SAML) para todos los servicios.</p>
                         </div>
                     </div>
                </div>

                 {/* Media Stack */}
                 <div className="p-6 bg-muted/30 rounded-xl border">
                    <h3 className="text-lg font-bold mb-3">Media Automation (*Arr)</h3>
                     <p className="text-sm text-muted-foreground mb-4">Suite completa de entretenimiento automatizado.</p>
                     <div className="flex flex-wrap gap-2">
                         {["Jellyfin", "Plex", "Radarr", "Sonarr", "Prowlarr", "Qbittorrent"].map((tag) => (
                             <span key={tag} className="px-2 py-1 bg-background border rounded text-xs font-mono">{tag}</span>
                         ))}
                     </div>
                 </div>

                 {/* Gestion */}
                 <div className="p-6 bg-muted/30 rounded-xl border">
                    <h3 className="text-lg font-bold mb-3">Gestión y Monitorización</h3>
                     <ul className="space-y-2 text-sm text-muted-foreground">
                         <li><strong>Homepage:</strong> Dashboard centralizado.</li>
                         <li><strong>Portainer:</strong> GUI para gestión de Docker.</li>
                         <li><strong>Uptime Kuma:</strong> Monitorización de estado de servicios.</li>
                         <li><strong>Vaultwarden:</strong> Gestor de contraseñas self-hosted.</li>
                      </ul>
                 </div>

                 {/* Desarrollo */}
                 <div className="p-6 bg-muted/30 rounded-xl border">
                    <h3 className="text-lg font-bold mb-3">Entornos de Desarrollo</h3>
                     <ul className="space-y-2 text-sm text-muted-foreground">
                         <li><strong>JupyterLab:</strong> Notebooks para análisis de datos.</li>
                         <li><strong>DAI Stack:</strong> Mongo + Express + Node para docencia.</li>
                         <li><strong>Odoo ERP:</strong> Gestión empresarial (v18).</li>
                     </ul>
                 </div>

            </div>

             <div className="mt-12 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Servidor Vesotel</strong> demuestra la capacidad de orquestar y mantener una infraestructura compleja con múltiples dependencias, redes aisladas y servicios críticos funcionando 24/7.
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
