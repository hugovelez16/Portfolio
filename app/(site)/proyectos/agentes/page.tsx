'use client';

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon, ArrowRightIcon, BotIcon, CheckIcon, FileTextIcon,
  FolderGit2Icon, HandIcon, LayersIcon, ShieldCheckIcon, WorkflowIcon,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const SECTION_TITLE =
  "text-2xl font-bold tracking-tight [text-wrap:balance] mb-5 text-foreground flex items-center gap-2.5";

const MODEL_BADGES: Record<string, string> = {
  Haiku: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Sonnet: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  Orca: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
};

export default function AgentsPage() {
  const { t } = useLanguage();
  const a = t.agents;

  return (
    <main className="min-h-screen bg-background text-foreground font-sans antialiased py-10 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-6 pl-0 text-muted-foreground hover:bg-transparent hover:text-violet-600 dark:hover:text-violet-400">
            <Link href="/#proyectos">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {a.back}
            </Link>
          </Button>

          {/* Header */}
          <header className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm mb-14">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 shrink-0">
                <BotIcon className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight [text-wrap:balance] sm:text-4xl text-foreground">
                  {a.title}
                </h1>
                <p className="mt-2.5 text-base md:text-lg text-muted-foreground [text-wrap:pretty] max-w-3xl">
                  {a.subtitle}
                </p>
                <Button asChild variant="outline" size="sm" className="mt-4">
                  <Link href="/proyectos/vesotel">
                    {a.projectLink} <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border rounded-xl bg-muted/40 border">
              {a.stats.map((s) => (
                <div key={s.label} className="px-4 py-3.5 text-center">
                  <p className="text-lg md:text-xl font-bold tabular-nums text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 [text-wrap:pretty]">{s.label}</p>
                </div>
              ))}
            </div>
          </header>

          <div className="space-y-14">
            {/* Rules */}
            <section>
              <h2 className={SECTION_TITLE}>
                <FileTextIcon className="h-6 w-6 text-violet-500" /> {a.rules.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{a.rules.desc}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {a.rules.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card shadow-sm">
                    <h3 className="font-semibold mb-1.5 text-foreground font-mono text-sm">{item.name}</h3>
                    <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Lifecycle */}
            <section>
              <h2 className={SECTION_TITLE}>
                <WorkflowIcon className="h-6 w-6 text-violet-500" /> {a.lifecycle.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{a.lifecycle.desc}</p>
              <ol className="grid md:grid-cols-3 gap-4 mb-4">
                {a.lifecycle.steps.map((step, i) => (
                  <li key={step.name} className="p-5 border border-t-2 border-t-violet-500/70 rounded-xl bg-card shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-[11px] font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                        {i + 1}
                      </span>
                      <h3 className="font-semibold text-foreground font-mono text-sm">{step.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground [text-wrap:pretty]">{step.desc}</p>
                  </li>
                ))}
              </ol>
              <p className="text-xs md:text-sm text-muted-foreground [text-wrap:pretty]">{a.lifecycle.note}</p>
            </section>

            {/* Delegation */}
            <section>
              <h2 className={SECTION_TITLE}>
                <LayersIcon className="h-6 w-6 text-violet-500" /> {a.delegation.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{a.delegation.desc}</p>
              <div className="flex flex-col gap-3 mb-4">
                {a.delegation.items.map((item) => (
                  <div key={item.name} className="p-4 md:p-5 border rounded-xl bg-card shadow-sm flex items-start gap-4">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 mt-0.5 ${MODEL_BADGES[item.model] ?? "bg-muted text-muted-foreground"}`}
                    >
                      {item.model}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold mb-1 text-foreground font-mono text-sm">{item.name}</h3>
                      <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs md:text-sm text-muted-foreground [text-wrap:pretty]">{a.delegation.rule}</p>
            </section>

            {/* Autonomy */}
            <section>
              <h2 className={SECTION_TITLE}>
                <HandIcon className="h-6 w-6 text-violet-500" /> {a.autonomy.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{a.autonomy.desc}</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-5 border rounded-xl bg-card shadow-sm">
                  <h3 className="font-semibold mb-3 text-foreground">{a.autonomy.allowedTitle}</h3>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {a.autonomy.allowed.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon className="h-4 w-4 mt-0.5 text-emerald-500 shrink-0" />
                        <span className="[text-wrap:pretty]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 border border-violet-500/30 rounded-xl bg-violet-500/[0.04] shadow-sm">
                  <h3 className="font-semibold mb-3 text-foreground">{a.autonomy.reservedTitle}</h3>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {a.autonomy.reserved.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <HandIcon className="h-4 w-4 mt-0.5 text-violet-500 shrink-0" />
                        <span className="[text-wrap:pretty]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Safeguards */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ShieldCheckIcon className="h-6 w-6 text-violet-500" /> {a.safeguards.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {a.safeguards.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card shadow-sm">
                    <h3 className="font-semibold mb-1.5 text-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Worktrees */}
            <section>
              <h2 className={SECTION_TITLE}>
                <FolderGit2Icon className="h-6 w-6 text-violet-500" /> {a.worktrees.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{a.worktrees.desc}</p>
              <ul className="grid md:grid-cols-2 gap-4">
                {a.worktrees.items.map((item) => (
                  <li key={item} className="p-4 border rounded-xl bg-card shadow-sm flex items-start gap-3">
                    <span className="h-1.5 w-1.5 mt-2 rounded-full bg-violet-500 shrink-0" />
                    <span className="text-sm text-muted-foreground [text-wrap:pretty]">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Limits */}
            <section>
              <h2 className={SECTION_TITLE}>
                <HandIcon className="h-6 w-6 text-violet-500" /> {a.limits.title}
              </h2>
              <ul className="space-y-3">
                {a.limits.items.map((item) => (
                  <li key={item} className="p-4 border rounded-xl bg-card shadow-sm text-sm text-muted-foreground [text-wrap:pretty]">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
