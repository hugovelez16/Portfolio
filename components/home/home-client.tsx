'use client';

import { useEffect, useState } from "react";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import BlurFade from "@/components/magicui/blur-fade";
import WordFadeIn from "@/components/magicui/word-fade-in";
import DotPattern from "@/components/magicui/dot-pattern";
import { Button } from "@/components/ui/button";
import {
  CheckIcon, CodeIcon, CopyIcon, GraduationCapIcon, LinkedinIcon,
  MailIcon, MessageCircleIcon, GithubIcon, TerminalIcon, ServerIcon,
  DatabaseIcon, ExternalLinkIcon, SparklesIcon, HomeIcon, XIcon
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { isExternal, t as tr, visible, webText, whatsappUrl, type L, type Lang, type WebCv } from "@/lib/cv/localize";

// Estilo visual de cada tarjeta de skills, por posición.
const SKILL_STYLES = [
  { Icon: ServerIcon, icon: "text-indigo-500", tag: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800" },
  { Icon: CodeIcon, icon: "text-blue-500", tag: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800" },
  { Icon: DatabaseIcon, icon: "text-emerald-500", tag: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800" },
  { Icon: SparklesIcon, icon: "text-violet-500", tag: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800" },
];

// Estilo de cada tarjeta de experiencia, por posición.
const EXPERIENCE_STYLES = [
  { Icon: ServerIcon, box: "bg-violet-100 dark:bg-violet-900/30", icon: "text-violet-600 dark:text-violet-400" },
  { Icon: TerminalIcon, box: "bg-green-100 dark:bg-green-900/30", icon: "text-green-600 dark:text-green-400" },
  { Icon: GraduationCapIcon, box: "bg-blue-100 dark:bg-blue-900/30", icon: "text-blue-600 dark:text-blue-400" },
  { Icon: CodeIcon, box: "bg-orange-100 dark:bg-orange-900/30", icon: "text-orange-600 dark:text-orange-400" },
];

// Estilo de cada tarjeta de proyecto, por posición.
const PROJECT_STYLES = [
  { Icon: HomeIcon, className: "col-span-3 lg:col-span-2", gradient: "from-emerald-100 to-white dark:from-emerald-950/20", label: "SAAS" },
  { Icon: CodeIcon, className: "col-span-3 lg:col-span-1", gradient: "from-blue-100 to-white dark:from-blue-950/20", label: "DEV" },
  { Icon: TerminalIcon, className: "col-span-3", gradient: "from-indigo-100 to-white dark:from-indigo-950/20", label: "NET" },
];

function Highlighted({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;
  const [before, ...rest] = text.split(highlight);
  return (
    <>
      {before}
      <strong>{highlight}</strong>
      {rest.join(highlight)}
    </>
  );
}

export default function HomeClient({ cv }: { cv: WebCv }) {
  const { t, lang, cvPath } = useLanguage();
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setContactOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [contactOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cv.meta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const l = (value: L) => tr(value, lang as Lang);
  const skills = visible(cv.skills, "web");
  const webLanguages = visible(cv.languages, "web");
  const highlight = cv.summary.highlight ? l(cv.summary.highlight) : undefined;

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased selection:bg-vesotel/30">

      {/* Hero Section */}
      <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-vesotel-light dark:bg-vesotel-dark md:shadow-xl">
        <DotPattern className={cn("[mask-image:radial-gradient(300px_circle_at_center,white,transparent)]")} />

        <div className="z-10 whitespace-normal text-center text-5xl font-medium tracking-tighter text-vesotel-dark dark:text-vesotel-light px-4">
          <WordFadeIn words={cv.meta.name} />
          <BlurFade delay={0.5} inView>
            <p className="mt-4 text-xl font-medium tracking-normal text-vesotel-gray md:text-2xl">
              {l(cv.headline)}
            </p>
          </BlurFade>
          <BlurFade delay={0.7} inView>
            <div className="mt-8 flex flex-wrap justify-center gap-4 w-full">
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
                <a href={cvPath} target="_blank" download>
                  <GraduationCapIcon className="mr-2 h-4 w-4" /> {t.home.hero.cvButton}
                </a>
              </Button>
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
                <Link href={cv.meta.github} target="_blank">
                  <GithubIcon className="mr-2 h-4 w-4" /> GitHub
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
                <Link href={cv.meta.linkedin} target="_blank">
                  <LinkedinIcon className="mr-2 h-4 w-4" /> LinkedIn
                </Link>
              </Button>
              <Button
                type="button"
                onClick={() => setContactOpen(true)}
                className="bg-vesotel text-white hover:bg-vesotel/90 tracking-normal"
              >
                <MailIcon className="mr-2 h-4 w-4" /> {t.home.hero.contactButton}
              </Button>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* About / Bio Section */}
      <section className="container mx-auto py-24 px-4 md:px-6">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            {t.home.about.title}
          </h2>
          <div className="mx-auto max-w-3xl text-lg text-muted-foreground text-center space-y-6">
            {cv.summary.paragraphs.map((p, i) => (
              <p key={i}>
                <Highlighted text={l(p)} highlight={highlight} />
              </p>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* Technical Skills Section */}
      <section className="container mx-auto py-12 px-4 md:px-6">
        <BlurFade inView>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto border rounded-xl p-8 bg-background/50 backdrop-blur-sm shadow-sm">
            {skills.map((skill, i) => {
              const style = SKILL_STYLES[i % SKILL_STYLES.length];
              return (
                <div key={skill.id} className="space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <style.Icon className={cn("w-5 h-5", style.icon)} /> {l(skill.label)}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((tag) => (
                      <span key={tag} className={cn("px-2.5 py-0.5 rounded-md text-xs font-medium border", style.tag)}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {webLanguages.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
              <span className="font-semibold">{t.home.skills.languages}:</span>
              {webLanguages.map((lg) => (
                <span key={l(lg.name)} className="px-2.5 py-0.5 rounded-md text-xs font-medium border bg-muted">
                  {l(lg.web ?? lg.name)}
                </span>
              ))}
            </div>
          )}
        </BlurFade>
      </section>

      {/* Education Section */}
      <section className="container mx-auto py-24 px-4 md:px-6 bg-muted/50">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            {t.home.education.title}
          </h2>
          <div className="mx-auto max-w-3xl space-y-8">
            {visible(cv.certifications, "web").map((cert, i) => {
              const [desc, ...notes] = cert.bullets;
              return (
                <div key={cert.id} className={cn("flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-vesotel pl-6 py-4", i > 0 && "opacity-80 hover:opacity-100 transition-opacity")}>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">{cert.name}</h3>
                      <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-vesotel/10 text-vesotel border border-vesotel/20 rounded-full">{t.home.education.certification}</span>
                    </div>
                    <p className="text-muted-foreground">{cert.issuer}</p>
                    <p className="max-w-md text-sm text-muted-foreground mt-2">
                      {cert.web ? l(cert.web) : desc && l(desc)}
                      {notes.map((note, j) => (
                        <span key={j} className="block mt-1 italic font-medium text-vesotel/80">{l(note)}</span>
                      ))}
                    </p>
                    {cert.credentialUrl && (
                      <div className="mt-4">
                        <Button asChild variant="outline" size="sm" className="h-8 border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-all text-xs">
                          <Link href={cert.credentialUrl} target="_blank">
                            <ExternalLinkIcon className="mr-2 h-3.5 w-3.5" /> {t.home.education.viewCredential}
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                  <span className="text-sm font-mono text-muted-foreground mt-4 md:mt-0 bg-muted px-2 py-1 rounded">{t.home.education.issued} {l(cert.date)}</span>
                </div>
              );
            })}
            {visible(cv.education, "web").map((edu, i, all) => (
              <div key={edu.id} className={cn("flex flex-col md:flex-row justify-between items-start md:items-center border-l-2 border-muted pl-6", i === all.length - 1 ? "py-2" : "py-4 opacity-80 hover:opacity-100 transition-opacity")}>
                <div>
                  <h3 className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">{l(edu.degree)}</h3>
                  <p className="text-muted-foreground">{l(edu.institution)}</p>
                  {edu.focus && <p className="text-sm text-muted-foreground italic">{l(edu.focus)}</p>}
                </div>
                <span className="text-sm font-mono text-muted-foreground mt-2 md:mt-0">{l(edu.dates)}</span>
              </div>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="container mx-auto py-24 px-4 md:px-6 scroll-mt-4">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            {t.home.projects.title}
          </h2>
          <BentoGrid className="mx-auto max-w-4xl">
            {visible(cv.projects, "web").map((project, i) => {
              const style = PROJECT_STYLES[i % PROJECT_STYLES.length];
              return (
                <BentoCard
                  key={project.id}
                  name={l(project.name)}
                  className={style.className}
                  background={
                    <div className={cn("absolute inset-0 flex items-center justify-center bg-gradient-to-br dark:to-neutral-900", style.gradient)}>
                      <span className="text-9xl font-bold opacity-5 select-none">{style.label}</span>
                    </div>
                  }
                  Icon={style.Icon}
                  description={webText(project, lang as Lang)}
                  href={project.href ?? "#"}
                  external={project.href ? isExternal(project.href) : false}
                  cta={t.home.projects.cta}
                />
              );
            })}
          </BentoGrid>
        </BlurFade>
      </section>

      {/* Experience Section (Professional Journey) */}
      <section className="container mx-auto py-24 px-4 md:px-6 bg-muted/30">
        <BlurFade inView>
          <h2 className="mb-12 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center text-vesotel-dark dark:text-vesotel-light">
            {t.home.experience.title}
          </h2>
          <div className="mx-auto max-w-4xl grid gap-6 md:grid-cols-2">
            {visible(cv.experience, "web").map((job, i) => {
              const style = EXPERIENCE_STYLES[i % EXPERIENCE_STYLES.length];
              return (
                <div key={job.id} className="bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={cn("p-2 rounded-lg", style.box)}>
                      <style.Icon className={cn("h-6 w-6", style.icon)} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight">{l(job.title)}</h3>
                      <p className="text-xs text-muted-foreground">{job.company} | {l(job.dates)}</p>
                    </div>
                  </div>
                  {job.role && <p className="text-sm font-medium text-muted-foreground mb-2">{l(job.role)}</p>}
                  <p className="text-sm text-muted-foreground text-justify hyphens-auto">
                    {webText(job, lang as Lang)}
                  </p>
                </div>
              );
            })}
          </div>
        </BlurFade>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto py-24 px-4 md:px-6 text-center">
        <BlurFade inView>
          <h2 className="mb-6 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
            {t.home.contact.title}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            {t.home.contact.subtitle}
          </p>
          <Button
            size="lg"
            type="button"
            onClick={() => setContactOpen(true)}
            className="bg-vesotel text-white hover:bg-vesotel/90"
          >
            {t.home.contact.button}
          </Button>
        </BlurFade>
      </section>

      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p>© {new Date().getFullYear()} Hugo Vélez. {t.home.footer}</p>
      </footer>

      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setContactOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full rounded-2xl border bg-card shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b bg-muted/30">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-lg bg-vesotel/10 text-vesotel border border-vesotel/20">
                  <MailIcon className="h-4 w-4" />
                </span>
                <h2 id="contact-dialog-title" className="text-lg font-bold text-foreground">
                  {t.home.contact.dialog.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label={t.home.contact.dialog.close}
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-muted-foreground [text-wrap:pretty]">
                {t.home.contact.dialog.subtitle}
              </p>

              {/* Email card */}
              <div className="p-4 rounded-xl border bg-muted/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <MailIcon className="h-3.5 w-3.5 text-vesotel" />
                  <span>{t.home.contact.dialog.emailLabel}</span>
                </div>
                <p className="font-mono text-sm text-foreground break-all select-all">
                  {cv.meta.email}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" className="bg-vesotel text-white hover:bg-vesotel/90">
                    <a href={`mailto:${cv.meta.email}`}>
                      <MailIcon className="mr-1.5 h-3.5 w-3.5" /> {t.home.contact.dialog.sendEmail}
                    </a>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleCopyEmail}
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="mr-1.5 h-3.5 w-3.5 text-emerald-500" />
                        {t.home.contact.dialog.copied}
                      </>
                    ) : (
                      <>
                        <CopyIcon className="mr-1.5 h-3.5 w-3.5" />
                        {t.home.contact.dialog.copy}
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* WhatsApp card */}
              <div className="p-4 rounded-xl border bg-muted/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <MessageCircleIcon className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{t.home.contact.dialog.whatsappLabel}</span>
                </div>
                <p className="font-mono text-sm text-foreground tabular-nums select-all">
                  {cv.meta.phone}
                </p>
                <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  <a
                    href={whatsappUrl(cv.meta.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircleIcon className="mr-1.5 h-3.5 w-3.5" />
                    {t.home.contact.dialog.openWhatsapp}
                    <ExternalLinkIcon className="ml-1.5 h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
