import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import BlurFade from "@/components/magicui/blur-fade";
import WordFadeIn from "@/components/magicui/word-fade-in";
import DotPattern from "@/components/magicui/dot-pattern";
import { Button } from "@/components/ui/button";
import { CodeIcon, GraduationCapIcon, LinkedinIcon, MailIcon, GithubIcon, TerminalIcon, ServerIcon, DatabaseIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased selection:bg-vesotel/30">
      
      {/* Hero Section */}
      <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-vesotel-light dark:bg-vesotel-dark md:shadow-xl">
        <DotPattern className={cn("[mask-image:radial-gradient(300px_circle_at_center,white,transparent)]")} />
        
        <div className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-vesotel-dark dark:text-vesotel-light">
          <WordFadeIn words="Hugo Vélez Gutiérrez" />
          <BlurFade delay={0.5} inView>
            <p className="mt-4 text-xl font-medium tracking-normal text-vesotel-gray md:text-2xl">
              Junior Network & Software Engineer
            </p>
            <p className="mt-4 text-lg tracking-normal text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Especializado en Infraestructura de Red, Seguridad y Desarrollo Automatizado. Potencio flujos de trabajo técnicos mediante Inteligencia Artificial.
            </p>
          </BlurFade>
          <BlurFade delay={0.7} inView>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
                <a href="/assets/cv.pdf" target="_blank" download>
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
            Sobre mí
          </h2>
          <div className="mx-auto max-w-3xl text-lg text-muted-foreground text-center space-y-6">
            <p>
              Desarrollador con mentalidad de Ingeniero de Redes. Me apasiona construir puentes entre el software y la infraestructura física.
            </p>
            <p>
                Mi enfoque combina la <strong>administración de sistemas</strong> (Linux, Docker, Redes) con el <strong>desarrollo ágil</strong>, utilizando herramientas de <strong>IA Generativa</strong> para acelerar la refactorización de código, automatizar scripts de despliegue y optimizar la resolución de incidencias (Troubleshooting). Busco un entorno donde la seguridad y la escalabilidad sean prioridad.
            </p>
          </div>
        </BlurFade>
      </section>

      {/* Technical Skills Section */}
      <section className="container mx-auto py-12 px-4 md:px-6">
        <BlurFade inView>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto border rounded-xl p-8 bg-background/50 backdrop-blur-sm shadow-sm">
            
            {/* Languages */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <CodeIcon className="w-5 h-5 text-blue-500" /> Lenguajes
              </h3>
              <div className="flex flex-wrap gap-2">
                  {["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL"].map((tag) => (
                    <span key={tag} className="px-2.5 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md text-xs font-medium border border-blue-200 dark:border-blue-800">
                      {tag}
                    </span>
                  ))}
              </div>
            </div>

            {/* Infrastructure */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <ServerIcon className="w-5 h-5 text-indigo-500" /> Infraestructura
              </h3>
              <div className="flex flex-wrap gap-2">
                  {["Docker", "Nginx", "Caddy", "Linux Admin", "Git / GitHub Actions", "Networks (VLANs)"].map((tag) => (
                    <span key={tag} className="px-2.5 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-md text-xs font-medium border border-indigo-200 dark:border-indigo-800">
                      {tag}
                    </span>
                  ))}
              </div>
            </div>

            {/* Backend/Data */}
            <div className="space-y-3">
               <h3 className="text-lg font-semibold flex items-center gap-2">
                <DatabaseIcon className="w-5 h-5 text-emerald-500" /> Backend & Data
              </h3>
              <div className="flex flex-wrap gap-2">
                  {["FastAPI", "Next.js", "PostgreSQL", "Redis", "Rest APIs", "Auth (OIDC/JWT)"].map((tag) => (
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
            Educación
          </h2>
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-vesotel pl-6 py-2">
              <div>
                <h3 className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">Grado en Ingeniería Informática</h3>
                <p className="text-muted-foreground">Universidad de Granada (ETSIIT)</p>
              </div>
              <span className="text-sm font-mono text-muted-foreground mt-2 md:mt-0">Sept 2021 - Actualidad</span>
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
            Proyectos Destacados
          </h2>
          <BentoGrid className="mx-auto max-w-4xl">
            <BentoCard
              name="Vesotel Home Lab: Infraestructura de Red Híbrida"
              className="col-span-3 lg:col-span-2"
              background={
                 <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-white dark:from-indigo-950/20 dark:to-neutral-900">
                    <span className="text-9xl font-bold opacity-5 select-none">NET</span>
                </div>
              }
              Icon={TerminalIcon}
              description="Diseño e implementación de una infraestructura de red doméstica segmentada. Orquestación de contenedores Docker tras Proxy Inverso (Nginx) y alta disponibilidad."
              href="/proyectos/server"
              cta="Ver Infraestructura"
            />
            <BentoCard
              name="Ski Vesotel SaaS: Gestión Integral Deportiva"
              className="col-span-3 lg:col-span-1"
              background={
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-white dark:from-blue-950/20 dark:to-neutral-900">
                    <span className="text-9xl font-bold opacity-5 select-none">DEV</span>
                </div>
              }
              Icon={CodeIcon}
              description="Plataforma de gestión para escuelas de esquí con arquitectura modular. Microservicios escalables, Auth OIDC y Facturación."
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
            Trayectoria Profesional & Habilidades Transversales
          </h2>
          <div className="mx-auto max-w-4xl grid gap-6 md:grid-cols-3">
             {/* Card 1 */}
             <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                      <TerminalIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                   </div>
                   <h3 className="font-bold text-lg leading-tight">Técnico de Soporte</h3>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Ayudante Servicio Técnico</p>
                <p className="text-sm text-muted-foreground">
                   Diagnóstico de averías eléctricas y mecánicas en campo. Gestión de inventario de repuestos y atención directa al cliente final para resolución de incidencias in-situ.
                </p>
             </div>

             {/* Card 2 */}
             <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <GraduationCapIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                   </div>
                   <h3 className="font-bold text-lg leading-tight">Instructor de Esquí</h3>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Instructor Deportivo</p>
                <p className="text-sm text-muted-foreground">
                   Liderazgo de grupos en entornos de alta montaña. Comunicación efectiva de instrucciones técnicas a usuarios de distintos niveles y toma de decisiones rápida bajo condiciones cambiantes.
                </p>
             </div>

             {/* Card 3 */}
             <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                      <CodeIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                   </div>
                   <h3 className="font-bold text-lg leading-tight">Liderazgo de Equipos</h3>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Coordinador de Actividades</p>
                <p className="text-sm text-muted-foreground">
                   Planificación logística y coordinación de equipos multidisciplinares para la ejecución de eventos. Fomento del trabajo colaborativo y resolución de conflictos.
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
