import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import BlurFade from "@/components/magicui/blur-fade";
import WordFadeIn from "@/components/magicui/word-fade-in";
import { Button } from "@/components/ui/button";
import { CodeIcon, GraduationCapIcon, LinkedinIcon, MailIcon, GithubIcon, TerminalIcon } from "lucide-react";
import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-screen bg-background font-sans antialiased selection:bg-blue-500/30">

            {/* Hero Section */}
            <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background md:shadow-xl">
                <div className="z-10 whitespace-pre-wrap text-center text-5xl font-medium tracking-tighter text-black dark:text-white">
                    <WordFadeIn words="Hugo Vélez Gutiérrez" />
                    <BlurFade delay={0.5} inView>
                        <p className="mt-4 text-xl font-light text-muted-foreground md:text-2xl">
                            Ingeniería Informática @ UGR
                        </p>
                    </BlurFade>
                    <BlurFade delay={0.7} inView>
                        <div className="mt-8 flex justify-center gap-4">
                            <Button asChild variant="outline">
                                <Link href="https://github.com/hugovelez16" target="_blank">
                                    <GithubIcon className="mr-2 h-4 w-4" /> GitHub
                                </Link>
                            </Button>
                            <Button asChild variant="outline">
                                <Link href="https://www.linkedin.com/in/hugovelezgutierrez" target="_blank">
                                    <LinkedinIcon className="mr-2 h-4 w-4" /> LinkedIn
                                </Link>
                            </Button>
                            <Button asChild>
                                <Link href="mailto:velezgutierrezhugo@gmail.com">
                                    <MailIcon className="mr-2 h-4 w-4" /> Contactar
                                </Link>
                            </Button>
                        </div>
                    </BlurFade>
                </div>
            </section>

            {/* About / Bio Section */}
            <section className="container mx-auto py-24 px-4 md:px-6">
                <BlurFade inView>
                    <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">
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
                    <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">
                        Educación
                    </h2>
                    <div className="mx-auto max-w-3xl space-y-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-primary pl-6 py-2">
                            <div>
                                <h3 className="text-xl font-bold">Grado en Ingeniería Informática</h3>
                                <p className="text-muted-foreground">Universidad de Granada (ETSIIT)</p>
                            </div>
                            <span className="text-sm font-mono text-muted-foreground mt-2 md:mt-0">Sept 2021 - Actualidad</span>
                        </div>
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-muted pl-6 py-2">
                            <div>
                                <h3 className="text-xl font-bold">Bachillerato</h3>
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
                    <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">
                        Proyectos Destacados
                    </h2>
                    <BentoGrid className="mx-auto max-w-4xl">
                        <BentoCard
                            name="Vesotel - Gestor de Jornadas"
                            className="col-span-3 lg:col-span-3"
                            background={
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 opacity-50 dark:from-blue-900/20 dark:to-indigo-900/20" />
                            }
                            Icon={TerminalIcon}
                            description="Aplicación Web multiusuario para la gestión de jornadas laborales. Conexión en tiempo real con base de datos Firebase."
                            href="https://github.com/hugovelez16/Vesotel-Gestor-Jornada"
                            cta="Ver Código"
                        />
                        {/* Placeholder for future projects */}
                        <BentoCard
                            name="Próximamente"
                            className="col-span-3 lg:col-span-1"
                            background={<div className="absolute inset-0 bg-gray-100 dark:bg-gray-800/50" />}
                            Icon={CodeIcon}
                            description="Más proyectos en desarrollo..."
                            href="https://github.com/hugovelez16"
                            cta="Ver GitHub"
                        />
                        <BentoCard
                            name="Portfolio Personal"
                            className="col-span-3 lg:col-span-2"
                            background={<div className="absolute inset-0 bg-gradient-to-br from-green-100 to-emerald-100 opacity-50 dark:from-green-900/20 dark:to-emerald-900/20" />}
                            Icon={GraduationCapIcon}
                            description="Este portfolio, construido con Next.js, Tailwind CSS y Magic UI."
                            href="https://github.com/hugovelez16"
                            cta="Ver Repositorio"
                        />
                    </BentoGrid>
                </BlurFade>
            </section>

            {/* Contact Section */}
            <section className="container mx-auto py-24 px-4 md:px-6 text-center">
                <BlurFade inView>
                    <h2 className="mb-6 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        ¿Hablamos?
                    </h2>
                    <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
                        Estoy disponible para nuevas oportunidades y colaboraciones.
                        No dudes en contactarme.
                    </p>
                    <Button size="lg" asChild>
                        <Link href="mailto:velezgutierrezhugo@gmail.com">
                            Enviar Email
                        </Link>
                    </Button>
                </BlurFade>
            </section>

            <footer className="py-6 text-center text-sm text-muted-foreground border-t">
                <p>© {new Date().getFullYear()} Hugo Vélez Gutiérrez. Casi Ingeniero.</p>
            </footer>
        </main>
    );
}
