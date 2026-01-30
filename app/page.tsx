import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import BlurFade from "@/components/magicui/blur-fade";
import WordFadeIn from "@/components/magicui/word-fade-in";
import DotPattern from "@/components/magicui/dot-pattern";
import { Button } from "@/components/ui/button";
import { CodeIcon, GraduationCapIcon, LinkedinIcon, MailIcon, GithubIcon, TerminalIcon } from "lucide-react";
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
            <p className="mt-4 text-xl font-light text-vesotel-gray md:text-2xl">
              Ingeniería Informática @ UGR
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
          <div className="mx-auto max-w-3xl text-lg text-muted-foreground text-center">
            <p>
              Estudiante apasionado de Ingeniería Informática en la Universidad de Granada (ETSIIT). 
              Enfocado en el desarrollo de software y tecnologías web. 
              Siempre buscando aprender y resolver problemas complejos.
            </p>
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
              name="Ski Vesotel - Gestor Integral"
              className="col-span-3 lg:col-span-2"
              background={
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-white dark:from-blue-950/20 dark:to-neutral-900">
                    <span className="text-9xl font-bold opacity-5 select-none">SKI</span>
                </div>
              }
              Icon={TerminalIcon}
              description="Plataforma completa para gestión de escuelas de esquí. Microservicios, Auth OIDC y Facturación."
              href="/proyectos/vesotel"
              cta="Ver Detalles"
            />
            <BentoCard
              name="Servidor Vesotel - Infraestructura"
              className="col-span-3 lg:col-span-1"
              background={
                 <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-white dark:from-indigo-950/20 dark:to-neutral-900">
                    <span className="text-9xl font-bold opacity-5 select-none">SRV</span>
                </div>
              }
              Icon={TerminalIcon}
              description="Home Lab con orquestación Docker, redes aisladas, Proxy, SSO y Media Stack."
              href="/proyectos/server"
              cta="Ver Infraestructura"
            />
          </BentoGrid>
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
        <p>© {new Date().getFullYear()} Hugo Vélez Gutiérrez. Casi Ingeniero.</p>
      </footer>
    </main>
  );
}
