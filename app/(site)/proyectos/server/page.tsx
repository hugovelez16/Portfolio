'use client';

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ActivityIcon, ArrowLeftIcon, ArrowRightIcon, BookOpenIcon,
  BoxIcon, ContainerIcon, CpuIcon, DatabaseBackupIcon,
  GitBranchIcon, HardDriveIcon, HomeIcon, KeyRoundIcon,
  LayersIcon, LockIcon, NetworkIcon, ServerIcon,
  ShieldAlertIcon, TerminalIcon, WalletIcon, WrenchIcon
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const SECTION_TITLE =
  "text-2xl font-bold tracking-tight [text-wrap:balance] mb-5 text-foreground flex items-center gap-2.5";

// Capas ordenadas de abajo (L1) a arriba (L5) en el array original; al mostrarlas invertidas van L5 -> L1
const LAYER_STYLES = [
  { level: "L1", Icon: CpuIcon, accent: "border-l-emerald-500", badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  { level: "L2", Icon: NetworkIcon, accent: "border-l-cyan-500", badge: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
  { level: "L3", Icon: WrenchIcon, accent: "border-l-blue-500", badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  { level: "L4", Icon: GitBranchIcon, accent: "border-l-indigo-500", badge: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" },
  { level: "L5", Icon: BoxIcon, accent: "border-l-violet-500", badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
];

const SERVICE_STYLES = [
  { Icon: HomeIcon, badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
  { Icon: WalletIcon, badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  { Icon: LockIcon, badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  { Icon: BookOpenIcon, badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400" },
  { Icon: ActivityIcon, badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  { Icon: GitBranchIcon, badge: "bg-orange-500/10 text-orange-600 dark:text-orange-400" },
  { Icon: TerminalIcon, badge: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400" },
];

const BACKUP_ICONS = [HardDriveIcon, LockIcon, GitBranchIcon];

export default function ServerVesotelPage() {
  const { t } = useLanguage();
  const s = t.server;

  const layersReversed = s.layers.items
    .map((item, idx) => ({ item, style: LAYER_STYLES[idx % LAYER_STYLES.length] }))
    .reverse();

  return (
    <main className="min-h-screen bg-background text-foreground font-sans antialiased py-10 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-6 pl-0 text-muted-foreground hover:bg-transparent hover:text-indigo-600 dark:hover:text-indigo-400">
            <Link href="/#proyectos">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {s.back}
            </Link>
          </Button>

          {/* Header */}
          <header className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm mb-14">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shrink-0">
                <ServerIcon className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight [text-wrap:balance] sm:text-4xl text-foreground">
                  {s.title}
                </h1>
                <p className="mt-2.5 text-base md:text-lg text-muted-foreground [text-wrap:pretty] max-w-3xl">
                  {s.subtitle}
                </p>
              </div>
            </div>
          </header>

          <div className="space-y-14">
            {/* Layers */}
            <section>
              <h2 className={SECTION_TITLE}>
                <LayersIcon className="h-6 w-6 text-indigo-500" /> {s.layers.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{s.layers.desc}</p>
              <div className="flex flex-col gap-3">
                {layersReversed.map(({ item, style }) => (
                  <div
                    key={item.name}
                    className={`p-4 md:p-5 border border-l-4 ${style.accent} rounded-xl bg-card shadow-sm flex items-start gap-4`}
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${style.badge}`}>
                      <style.Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                          {style.level}
                        </span>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* GitOps */}
            <section>
              <h2 className={SECTION_TITLE}>
                <GitBranchIcon className="h-6 w-6 text-indigo-500" /> {s.gitops.title}
              </h2>
              <div className="rounded-2xl border bg-gradient-to-br from-indigo-500/[0.06] to-transparent bg-card p-6 shadow-sm">
                <p className="mb-6 text-sm md:text-base text-muted-foreground [text-wrap:pretty]">{s.gitops.desc}</p>

                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {s.gitops.flowTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {s.gitops.flow.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-2 text-xs md:text-sm px-3 py-1.5 border rounded-lg bg-background shadow-sm">
                        <span className="font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                          {i + 1}
                        </span>
                        <span className="text-foreground font-medium">{step}</span>
                      </span>
                      {i < s.gitops.flow.length - 1 && (
                        <ArrowRightIcon className="h-4 w-4 text-muted-foreground shrink-0" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl border bg-background/60 flex items-start gap-2.5">
                    <ShieldAlertIcon className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                    <p className="text-xs md:text-sm text-muted-foreground [text-wrap:pretty]">{s.gitops.noWebhook}</p>
                  </div>
                  <div className="p-4 rounded-xl border bg-background/60 flex items-start gap-2.5">
                    <KeyRoundIcon className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                    <p className="text-xs md:text-sm text-muted-foreground [text-wrap:pretty]">{s.gitops.secrets}</p>
                  </div>
                  <div className="p-4 rounded-xl border bg-background/60 flex items-start gap-2.5">
                    <TerminalIcon className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                    <p className="text-xs md:text-sm text-muted-foreground [text-wrap:pretty]">{s.gitops.fallback}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Services */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ContainerIcon className="h-6 w-6 text-indigo-500" /> {s.services.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{s.services.desc}</p>
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                {s.services.items.map((item, i) => {
                  const style = SERVICE_STYLES[i % SERVICE_STYLES.length];
                  const spanClass = i < 3 ? "md:col-span-2" : "md:col-span-3";
                  return (
                    <div
                      key={item.name}
                      className={`p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-indigo-500/40 ${spanClass}`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                          <span className={`p-1.5 rounded-lg shrink-0 ${style.badge}`}>
                            <style.Icon className="h-4 w-4" />
                          </span>
                          <h3 className="font-semibold text-foreground">{item.name}</h3>
                        </div>
                        <span className="text-[11px] font-mono px-2 py-0.5 bg-muted text-muted-foreground rounded-md shrink-0">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Kubernetes */}
            <section>
              <h2 className={`${SECTION_TITLE} flex-wrap`}>
                <BoxIcon className="h-6 w-6 text-indigo-500" /> {s.k8s.title}
                <span className="text-xs font-medium tracking-normal px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                  {s.k8s.statusBadge}
                </span>
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{s.k8s.desc}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                {s.k8s.stack.map((item) => (
                  <div key={item.name} className="p-4 border border-t-2 border-t-indigo-500/70 rounded-xl bg-card shadow-sm">
                    <h3 className="font-semibold text-sm mb-1 text-foreground">{item.name}</h3>
                    <p className="text-xs text-muted-foreground [text-wrap:pretty]">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="p-5 border rounded-xl bg-card shadow-sm">
                  <h3 className="font-semibold mb-3 text-foreground">{s.k8s.nodesTitle}</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {s.k8s.nodes.map((n) => (
                      <li key={n} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 border rounded-xl bg-card shadow-sm">
                  <h3 className="font-semibold mb-3 text-foreground">{s.k8s.nextTitle}</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {s.k8s.next.map((n) => (
                      <li key={n} className="flex items-center gap-2.5">
                        <ArrowRightIcon className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 border rounded-xl bg-card shadow-sm flex items-start gap-3">
                <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5">
                  <TerminalIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-semibold mb-1 text-foreground">{s.k8s.ansibleTitle}</h3>
                  <p className="text-sm text-muted-foreground [text-wrap:pretty]">{s.k8s.ansible}</p>
                </div>
              </div>
            </section>

            {/* Backups */}
            <section>
              <h2 className={SECTION_TITLE}>
                <DatabaseBackupIcon className="h-6 w-6 text-indigo-500" /> {s.backups.title}
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {s.backups.items.map((item, i) => {
                  const Icon = BACKUP_ICONS[i % BACKUP_ICONS.length];
                  return (
                    <div key={item} className="p-4 border rounded-xl bg-card shadow-sm flex items-start gap-3">
                      <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
                        <Icon className="h-4 w-4" />
                      </span>
                      <p className="text-sm text-muted-foreground [text-wrap:pretty]">{item}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* MikroTik */}
            <section>
              <h2 className={SECTION_TITLE}>
                <NetworkIcon className="h-6 w-6 text-indigo-500" /> {s.mikrotik.title}
              </h2>
              <p className="text-muted-foreground mb-5 [text-wrap:pretty]">{s.mikrotik.desc}</p>
              <figure>
                <Image
                  src="/images/server/ansible-panel.png"
                  alt={s.mikrotik.imageAlt}
                  width={1600}
                  height={777}
                  className="w-full h-auto rounded-xl border shadow-sm"
                />
                <figcaption className="mt-2 text-xs text-muted-foreground">{s.mikrotik.caption}</figcaption>
              </figure>
            </section>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
