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
              Junior Network & Automation Engineer
            </p>
            <p className="mt-4 text-lg tracking-normal text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Diseño infraestructuras de red seguras y escalables, optimizadas mediante desarrollo de software e Inteligencia Artificial.
            </p>
          </BlurFade>
          <BlurFade delay={0.7} inView>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors">
                <Link href="https://github.com/hugovelez16" target="_blank">
                  <GithubIcon className="mr-2 h-4 w-4" /> GitHub
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors">
                <Link href="https://www.linkedin.com/in/hugovelezgutierrez" target="_blank">
                  <LinkedinIcon className="mr-2 h-4 w-4" /> LinkedIn
                </Link>
              </Button>
              <Button asChild className="bg-vesotel text-white hover:bg-vesotel/90">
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
              Soy un ingeniero que construye puentes entre el desarrollo de software y la infraestructura de redes, acelerado por IA.
            </p>
            
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-left">
              <h3 className="font-bold text-blue-800 dark:text-blue-300 mb-2 flex items-center gap-2">
                <TerminalIcon className="h-5 w-5" /> AI-Driven Workflow
              </h3>
              <p className="text-base text-blue-700 dark:text-blue-200 italic">
                "Integro herramientas de IA (LLMs) en mi flujo de desarrollo para acelerar el refactoring de código y automatizar scripts de despliegue, reduciendo tiempos de debug en un 30%."
              </p>
            </div>
          </div>
        </BlurFade>
      </section>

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
              name="Infraestructura de Red Híbrida & Home Lab"
              className="col-span-3 lg:col-span-2"
              background={
                 <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-white dark:from-indigo-950/20 dark:to-neutral-900">
                    <span className="text-9xl font-bold opacity-5 select-none">NET</span>
                </div>
              }
              Icon={TerminalIcon}
              description="Home Lab Enterprise-Grade. Segmentación de redes, Seguridad Perimetral y Alta Disponibilidad."
              href="/proyectos/server"
              cta="Ver Infraestructura"
            />
            <BentoCard
              name="Ski Vesotel - SaaS Platform"
              className="col-span-3 lg:col-span-1"
              background={
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-white dark:from-blue-950/20 dark:to-neutral-900">
                    <span className="text-9xl font-bold opacity-5 select-none">DEV</span>
                </div>
              }
              Icon={CodeIcon}
              description="Plataforma SaaS para gestión deportiva. Arquitectura de microservicios escalable para facturación y auth."
              href="/proyectos/vesotel"
              cta="Ver Detalles"
            />
          </BentoGrid>
        </BlurFade>
      </section>

      {/* Experience Section (Transferable Skills) */}
      <section className="container mx-auto py-24 px-4 md:px-6 bg-muted/30">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            Experiencia Profesional y Liderazgo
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
                <ul className="text-sm space-y-2 text-muted-foreground list-disc pl-4">
                   <li>Diagnóstico y resolución de incidencias técnicas bajo presión.</li>
                   <li>Mantenimiento correctivo y trato directo con cliente final.</li>
                </ul>
             </div>

             {/* Card 2 */}
             <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <GraduationCapIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                   </div>
                   <h3 className="font-bold text-lg leading-tight">Instructor de Esquí</h3>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Gestión de Grupos</p>
                <ul className="text-sm space-y-2 text-muted-foreground list-disc pl-4">
                   <li>Comunicación efectiva de conceptos complejos a usuarios no expertos.</li>
                   <li>Gestión de riesgos y toma de decisiones en entornos dinámicos.</li>
                </ul>
             </div>

             {/* Card 3 */}
             <div className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                      <CodeIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                   </div>
                   <h3 className="font-bold text-lg leading-tight">Liderazgo de Equipos</h3>
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Monitor de Ocio</p>
                <ul className="text-sm space-y-2 text-muted-foreground list-disc pl-4">
                   <li>Organización logística y trabajo colaborativo para cumplimiento de objetivos.</li>
                   <li>Coordinación de equipos multidisciplinares.</li>
                </ul>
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
        <p>© {new Date().getFullYear()} Hugo Vélez Gutiérrez. Network & Automation Engineer.</p>
      </footer>
    </main>
  );
}
