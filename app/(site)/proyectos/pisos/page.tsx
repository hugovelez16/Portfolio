'use client';

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon, ArrowRightIcon, ArrowUpCircleIcon, BuildingIcon,
  CheckCircle2Icon, CheckSquareIcon, CpuIcon, DatabaseIcon,
  ExternalLinkIcon, GitBranchIcon, GlobeIcon, HardDriveIcon,
  LayersIcon, ListChecksIcon, NetworkIcon, RocketIcon,
  ScaleIcon, ShieldCheckIcon, TagIcon
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const SECTION_TITLE =
  "text-2xl font-bold tracking-tight [text-wrap:balance] mb-5 text-foreground flex items-center gap-2.5";

const STACK_ICONS = [
  LayersIcon,
  ShieldCheckIcon,
  DatabaseIcon,
  DatabaseIcon,
  CpuIcon,
  GitBranchIcon,
  CheckSquareIcon,
];

const ARCH_ICONS = [
  DatabaseIcon,
  ArrowUpCircleIcon,
  ShieldCheckIcon,
  GlobeIcon,
  HardDriveIcon,
];

const QUALITY_ICONS = [
  CpuIcon,
  CheckSquareIcon,
  RocketIcon,
  TagIcon,
];

function parseAccessSteps(access: string) {
  const colonIdx = access.indexOf(":");
  if (colonIdx === -1) return { label: "", steps: [access] };
  const label = access.slice(0, colonIdx).trim();
  const rest = access.slice(colonIdx + 1).replace(/\.$/, "").trim();
  const steps = rest
    .split(/,| y | and /i)
    .map((s) => s.trim())
    .filter(Boolean);
  return { label, steps };
}

export default function PisosPage() {
  const { t } = useLanguage();
  const p = t.pisos;
  const accessFlow = parseAccessSteps(p.architecture.access);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans antialiased py-10 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-6 pl-0 text-muted-foreground hover:bg-transparent hover:text-emerald-600 dark:hover:text-emerald-400">
            <Link href="/#proyectos">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {p.back}
            </Link>
          </Button>

          {/* Hero Card */}
          <header className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm mb-14">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                  <BuildingIcon className="h-7 w-7" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight [text-wrap:balance] sm:text-4xl text-foreground">
                    {p.title}
                  </h1>
                  <p className="mt-2.5 text-base md:text-lg text-muted-foreground [text-wrap:pretty] max-w-2xl">
                    {p.subtitle}
                  </p>
                </div>
              </div>
              <Button
                asChild
                className="bg-emerald-600 hover:bg-emerald-700 text-white shrink-0 self-start transition-colors duration-150"
              >
                <a href="https://pisos.vesotel.com" target="_blank" rel="noopener noreferrer">
                  {p.openApp} <ExternalLinkIcon className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>

            {/* Integrated Stats Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border rounded-xl bg-muted/40 border">
              {p.stats.map((s) => (
                <div key={s.label} className="px-4 py-3.5 text-center">
                  <p className="text-lg md:text-xl font-bold tabular-nums text-foreground">
                    {s.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </header>

          <div className="space-y-14">
            {/* Features */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ListChecksIcon className="h-6 w-6 text-emerald-500" /> {p.features.title}
              </h2>
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
                  {p.features.items.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground [text-wrap:pretty]">
                      <CheckCircle2Icon className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Stack */}
            <section>
              <h2 className={SECTION_TITLE}>
                <LayersIcon className="h-6 w-6 text-emerald-500" /> {p.stack.title}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {p.stack.items.map((item, i) => {
                  const Icon = STACK_ICONS[i % STACK_ICONS.length];
                  return (
                    <div
                      key={item.name}
                      className={`p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-emerald-500/40 ${
                        i === 0 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Architecture & Security */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ShieldCheckIcon className="h-6 w-6 text-emerald-500" /> {p.architecture.title}
              </h2>
              <div className="rounded-xl border bg-card p-5 mb-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {["domain", "features", "server", "app"].map((layer, idx, arr) => (
                    <div key={layer} className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-mono text-xs font-medium">
                        {layer}
                      </span>
                      {idx < arr.length - 1 && (
                        <ArrowRightIcon className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground [text-wrap:pretty]">{p.architecture.desc}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-5">
                {p.architecture.items.map((item, i) => {
                  const Icon = ARCH_ICONS[i % ARCH_ICONS.length];
                  const spanClass = i < 3 ? "md:col-span-2" : "md:col-span-3";
                  return (
                    <div
                      key={item.name}
                      className={`p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-emerald-500/40 ${spanClass}`}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="p-1.5 rounded-lg bg-muted text-emerald-600 dark:text-emerald-400">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-mono text-sm font-semibold text-foreground">{item.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              {/* Access flow banner */}
              <div className="rounded-xl border bg-muted/40 px-5 py-3.5 flex flex-wrap items-center gap-2 text-sm">
                <NetworkIcon className="h-4 w-4 text-emerald-500 shrink-0" />
                {accessFlow.label && (
                  <span className="font-medium text-foreground mr-1">{accessFlow.label}:</span>
                )}
                {accessFlow.steps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-card border text-xs text-muted-foreground">
                      {step}
                    </span>
                    {i < accessFlow.steps.length - 1 && (
                      <ArrowRightIcon className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Quality & CI/CD */}
            <section>
              <h2 className={SECTION_TITLE}>
                <GitBranchIcon className="h-6 w-6 text-emerald-500" /> {p.quality.title}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {p.quality.items.map((item, i) => {
                  const Icon = QUALITY_ICONS[i % QUALITY_ICONS.length];
                  return (
                    <div
                      key={item.name}
                      className="p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-emerald-500/40"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Decisions */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ScaleIcon className="h-6 w-6 text-emerald-500" /> {p.decisions.title}
              </h2>
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
                  {p.decisions.items.map((item, i) => (
                    <div key={item} className="flex items-start gap-3 text-sm text-muted-foreground [text-wrap:pretty]">
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="pt-0.5">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
