import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import BlurFade from "@/components/magicui/blur-fade";
import WordFadeIn from "@/components/magicui/word-fade-in";
import DotPattern from "@/components/magicui/dot-pattern";
import { Button } from "@/components/ui/button";
import { CodeIcon, GraduationCapIcon, LinkedinIcon, MailIcon, GithubIcon, TerminalIcon, ServerIcon, DatabaseIcon, ExternalLinkIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased selection:bg-vesotel/30">

      {/* Hero Section */}
      <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-vesotel-light dark:bg-vesotel-dark md:shadow-xl">
        <DotPattern className={cn("[mask-image:radial-gradient(300px_circle_at_center,white,transparent)]")} />

        <div className="z-10 whitespace-normal text-center text-5xl font-medium tracking-tighter text-vesotel-dark dark:text-vesotel-light px-4">
          <WordFadeIn words="Hugo Vélez Gutiérrez" />
          <BlurFade delay={0.5} inView>
            <p className="mt-4 text-xl font-medium tracking-normal text-vesotel-gray md:text-2xl">
              Junior Network Engineer | Network Automation & IA | SysAdmin & NetDevOps
            </p>
          </BlurFade>
          <BlurFade delay={0.7} inView>
            <div className="mt-8 flex flex-wrap justify-center gap-4 w-full">
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
                <a href="/assets/CV_Hugo_Velez_Network_Engineer.pdf" target="_blank" download>
                  <GraduationCapIcon className="mr-2 h-4 w-4" /> Curriculum PDF
                </a>
              </Button>
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
                <Link href="https://github.com/hugovelez16" target="_blank">
                  <GithubIcon className="mr-2 h-4 w-4" /> GitHub
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
                <Link href="https://www.linkedin.com/in/hugovelezgutierrez" target="_blank">
                  <LinkedinIcon className="mr-2 h-4 w-4" /> LinkedIn
                </Link>
              </Button>
              <Button asChild className="bg-vesotel text-white hover:bg-vesotel/90 tracking-normal">
                <a href="mailto:velezgutierrezhugo@gmail.com">
                  <MailIcon className="mr-2 h-4 w-4" /> Contactar
                </a>
              </Button>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* About / Bio Section */}
      <section className="container mx-auto py-24 px-4 md:px-6">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            Perfil Profesional
          </h2>
          <div className="mx-auto max-w-3xl text-lg text-muted-foreground text-center space-y-6">
            <p>
              Ingeniero de Redes Junior (NetDevOps) enfocado en la automatización de infraestructuras y seguridad. Combino protocolos de red sólidos (TCP/IP, Routing) con herramientas modernas como Docker y Linux.
            </p>
            <p>
              Integro <strong>Inteligencia Artificial</strong> en mi flujo de trabajo para acelerar el scripting y optimizar la resolución de incidencias. Mi objetivo es aportar eficiencia en equipos de Ingeniería de Redes, NOC o Ciberseguridad.
            </p>
          </div>
        </BlurFade>
      </section>

      {/* Technical Skills Section */}
      <section className="container mx-auto py-12 px-4 md:px-6">
        <BlurFade inView>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto border rounded-xl p-8 bg-background/50 backdrop-blur-sm shadow-sm">

            {/* Infrastructure */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <ServerIcon className="w-5 h-5 text-indigo-500" /> Redes & Infraestructura
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Docker", "Docker Compose", "Nginx (Proxy)", "VLANs", "VPNs", "SSH", "DNS", "Linux Admin (Ubuntu/Debian)"].map((tag) => (
                  <span key={tag} className="px-2.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-md text-xs font-medium border border-indigo-200 dark:border-indigo-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Development */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <CodeIcon className="w-5 h-5 text-blue-500" /> Desarrollo & Backend
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Java", "Python", "Node.js", "Microservicios", "REST APIs", "Auth (OIDC/OAuth2)", "SQL"].map((tag) => (
                  <span key={tag} className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-xs font-medium border border-blue-200 dark:border-blue-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools & AI */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <DatabaseIcon className="w-5 h-5 text-emerald-500" /> Herramientas & IA
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Git / GitHub", "VS Code", "Prompt Engineering", "Scripting", "Refactoring con LLMs", "Inglés (B2)"].map((tag) => (
                  <span key={tag} className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-md text-xs font-medium border border-emerald-200 dark:border-emerald-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </BlurFade>
      </section>

      {/* Education Section */}
      <section className="container mx-auto py-24 px-4 md:px-6 bg-muted/50">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            Formación y Certificaciones
          </h2>
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-vesotel pl-6 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">Networking Devices and Basic Configuration</h3>
                  <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-vesotel/10 text-vesotel border border-vesotel/20 rounded-full">Certificación</span>
                </div>
                <p className="text-muted-foreground">Cisco Networking Academy</p>
                <p className="max-w-md text-sm text-muted-foreground mt-2">
                  Configuración de dispositivos Cisco IOS, subredes IPv4, servicios de red (DHCP, DNS), Ethernet switching y diseño de red jerárquico.
                  <span className="block mt-1 italic font-medium text-vesotel/80">Hands-on experience con hardware real y Packet Tracer.</span>
                </p>
                <div className="mt-4">
                  <Button asChild variant="outline" size="sm" className="h-8 border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-all text-xs">
                    <Link href="https://www.credly.com/badges/444ca017-07e5-466f-a782-75dcf1c33930/public_url" target="_blank">
                      <ExternalLinkIcon className="mr-2 h-3.5 w-3.5" /> Ver Credencial
                    </Link>
                  </Button>
                </div>
              </div>
              <span className="text-sm font-mono text-muted-foreground mt-4 md:mt-0 bg-muted px-2 py-1 rounded">Emitida en Abr 2026</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-muted pl-6 py-4 opacity-80 hover:opacity-100 transition-opacity">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">Networking Basics</h3>
                  <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-vesotel/10 text-vesotel border border-vesotel/20 rounded-full">Certificación</span>
                </div>
                <p className="text-muted-foreground">Cisco Networking Academy</p>
                <p className="max-w-md text-sm text-muted-foreground mt-2">
                  Certificación en fundamentos de red, direccionamiento IPv4/IPv6, routing y troubleshooting. 
                  <span className="block mt-1 italic font-medium text-vesotel/80">Preparación activa para la certificación oficial Cisco CCNA.</span>
                </p>
                <div className="mt-4">
                  <Button asChild variant="outline" size="sm" className="h-8 border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-all text-xs">
                    <Link href="https://www.credly.com/badges/e12ea693-4264-4ea6-8750-ec24028331a1/public_url" target="_blank">
                      <ExternalLinkIcon className="mr-2 h-3.5 w-3.5" /> Ver Credencial
                    </Link>
                  </Button>
                </div>
              </div>
              <span className="text-sm font-mono text-muted-foreground mt-4 md:mt-0 bg-muted px-2 py-1 rounded">Emitida en 2026</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-muted pl-6 py-4 opacity-80 hover:opacity-100 transition-opacity">
              <div>
                <h3 className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">Grado en Ingeniería Informática</h3>
                <p className="text-muted-foreground">Universidad de Granada (UGR)</p>
                <p className="text-sm text-muted-foreground italic">Enfoque: Ingeniería del Software y Tecnologías Web</p>
              </div>
              <span className="text-sm font-mono text-muted-foreground mt-2 md:mt-0">Sept 2021 – Julio 2026 (Previsto)</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-muted pl-6 py-2">
              <div>
                <h3 className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">Bachillerato Científico</h3>
                <p className="text-muted-foreground">IES Generalife (Granada)</p>
              </div>
              <span className="text-sm font-mono text-muted-foreground mt-2 md:mt-0">Sept 2019 - Junio 2021</span>
            </div>
          </div>
        </BlurFade>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto py-24 px-4 md:px-6">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            Proyectos Destacados (Hands-on Experience)
          </h2>
          <BentoGrid className="mx-auto max-w-4xl">
            <BentoCard
              name="Vesotel Home Lab | Infraestructura de Red & Self-Hosting"
              className="col-span-3 lg:col-span-2"
              background={
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-white dark:from-indigo-950/20 dark:to-neutral-900">
                  <span className="text-9xl font-bold opacity-5 select-none">NET</span>
                </div>
              }
              Icon={TerminalIcon}
              description="Rol: Network Architect & SysAdmin. Diseño de infraestructura segmentada, seguridad perimetral con Nginx Proxy Manager y orquestación Docker para alta disponibilidad."
              href="/proyectos/server"
              cta="Ver Detalles"
            />
            <BentoCard
              name="Ski Vesotel | Plataforma SaaS"
              className="col-span-3 lg:col-span-1"
              background={
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-white dark:from-blue-950/20 dark:to-neutral-900">
                  <span className="text-9xl font-bold opacity-5 select-none">DEV</span>
                </div>
              }
              Icon={CodeIcon}
              description="Rol: Full Stack Developer. Sistema de microservicios, Auth OIDC y automatización de procesos de facturación."
              href="/proyectos/vesotel"
              cta="Ver Detalles"
            />
          </BentoGrid>
        </BlurFade>
      </section>

      {/* Experience Section (Professional Journey) */}
      <section className="container mx-auto py-24 px-4 md:px-6 bg-muted/30">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            Trayectoria Profesional (Transferable Skills)
          </h2>
          <div className="mx-auto max-w-4xl grid gap-6 md:grid-cols-3">
            {/* Card 1 */}
            <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <TerminalIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Técnico de Soporte</h3>
                  <p className="text-xs text-muted-foreground">Ramilux | 2022 & 2023</p>
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Ayudante Diagnóstico</p>
              <p className="text-sm text-muted-foreground text-justify hyphens-auto">
                Diagnóstico y reparación de averías hardware. Atención directa al cliente final, desarrollando habilidades de comunicación técnica bajo presión.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <GraduationCapIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Instructor de Esquí</h3>
                  <p className="text-xs text-muted-foreground">QUERKUS | Invierno 24/25</p>
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Gestión de Grupos</p>
              <p className="text-sm text-muted-foreground text-justify hyphens-auto">
                Liderazgo en alta montaña, priorizando seguridad. Comunicación clara de instrucciones complejas a usuarios de distintos niveles.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                  <CodeIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Coordinador</h3>
                  <p className="text-xs text-muted-foreground">QUERKUS | 2024 & 2025</p>
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Ocio y Tiempo Libre</p>
              <p className="text-sm text-muted-foreground text-justify hyphens-auto">
                Coordinación logística y fomento del trabajo colaborativo en equipos multidisciplinares para cumplir objetivos comunes.
              </p>
            </div>
          </div>
        </BlurFade>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto py-24 px-4 md:px-6 text-center">
        <BlurFade inView>
          <h2 className="mb-6 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
            ¿Hablamos?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            Estoy disponible para nuevas oportunidades y colaboraciones.
            No dudes en contactarme.
          </p>
          <Button size="lg" asChild className="bg-vesotel text-white hover:bg-vesotel/90">
            <a href="mailto:velezgutierrezhugo@gmail.com">
              Enviar Email
            </a>
          </Button>
        </BlurFade>
      </section>

      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p>© {new Date().getFullYear()} Hugo Vélez. Diseñado y Desarrollado por mí.</p>
      </footer>
    </main>
  );
}
