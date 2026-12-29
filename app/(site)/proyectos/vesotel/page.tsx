'use client';

import { useEffect, useState } from 'react';
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ActivityIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpCircleIcon,
  CheckSquareIcon, DatabaseIcon, ExternalLinkIcon, FileTextIcon, GitBranchIcon,
  GlobeIcon, HardDriveIcon, InfoIcon, KeyRoundIcon, LayersIcon,
  LayoutIcon, ListChecksIcon, LockIcon, MailIcon, NetworkIcon,
  PackageIcon, RotateCcwIcon, ScaleIcon, ServerIcon,
  ShieldAlertIcon, ShieldCheckIcon, ShuffleIcon, SmartphoneIcon,
  SnowflakeIcon, TagIcon, UserCheckIcon, UsersIcon, XIcon
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

function parseColumns(columnsStr: string) {
  return columnsStr.split(' • ').map(col => {
    const match = col.match(/^([a-z0-9_]+)\s*\(([^)]+)\)$/i);
    if (match) {
      const details = match[2];
      return {
        name: match[1],
        details: details,
        isPK: details.includes('PK'),
        isFK: details.includes('FK'),
        isJSONB: details.includes('JSONB'),
        isUnique: details.includes('unique'),
      };
    }
    return {
      name: col,
      details: '',
      isPK: false,
      isFK: false,
      isJSONB: false,
      isUnique: false,
    };
  });
}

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

const SECTION_TITLE =
  "text-2xl font-bold tracking-tight [text-wrap:balance] mb-5 text-foreground flex items-center gap-2.5";

const STACK_ICONS = [ServerIcon, LayoutIcon, DatabaseIcon, GlobeIcon];
const FEATURE_ICONS = [ShuffleIcon, ActivityIcon, MailIcon, PackageIcon, FileTextIcon, ShieldCheckIcon, UserCheckIcon];
const SECURITY_ICONS = [KeyRoundIcon, SmartphoneIcon, LockIcon, FileTextIcon, NetworkIcon];
const CICD_ICONS = [CheckSquareIcon, GitBranchIcon, TagIcon, RotateCcwIcon, ShieldAlertIcon, HardDriveIcon];

const APP_CONTAINER_NAMES = new Set(["gateway", "frontend", "backend"]);
const DB_CONTAINER_NAMES = new Set(["postgres", "redis", "migrate", "pgbackups"]);

// Posición en matriz 3×3 (900×444) para evitar cruces entre aristas FK principales
const ER_NODES: { id: string; x: number; y: number; core?: boolean }[] = [
  { id: "userSessions", x: 135, y: 58 },
  { id: "companyMembers", x: 450, y: 58 },
  { id: "companyInvitations", x: 765, y: 58 },
  { id: "users", x: 135, y: 222, core: true },
  { id: "companies", x: 450, y: 222, core: true },
  { id: "appModules", x: 765, y: 222 },
  { id: "auditLogs", x: 135, y: 386 },
  { id: "workLogs", x: 450, y: 386 },
  { id: "moduleSubscriptions", x: 765, y: 386 },
];

const ER_EDGES: { from: string; to: string; fk: string }[] = [
  { from: "userSessions", to: "users", fk: "user_id" },
  { from: "companyMembers", to: "users", fk: "user_id" },
  { from: "companyMembers", to: "companies", fk: "company_id" },
  { from: "companyInvitations", to: "companies", fk: "company_id" },
  { from: "auditLogs", to: "users", fk: "actor_user_id" },
  { from: "workLogs", to: "users", fk: "user_id" },
  { from: "workLogs", to: "companies", fk: "company_id" },
  { from: "moduleSubscriptions", to: "companies", fk: "company_id" },
  { from: "moduleSubscriptions", to: "appModules", fk: "module_id" },
];

export default function SkiVesotelPage() {
  const { t } = useLanguage();
  const v = t.vesotel;
  const [openTableId, setOpenTableId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const openTable = openTableId
    ? v.database.tables.find((tb) => tb.id === openTableId) ?? null
    : null;

  useEffect(() => {
    if (!openTableId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenTableId(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openTableId]);

  const appContainers = v.architecture.containers.filter((c) => APP_CONTAINER_NAMES.has(c.name));
  const dbContainers = v.architecture.containers.filter((c) => DB_CONTAINER_NAMES.has(c.name));
  const fallbackContainers = v.architecture.containers.filter(
    (c) => !APP_CONTAINER_NAMES.has(c.name) && !DB_CONTAINER_NAMES.has(c.name)
  );
  const accessFlow = parseAccessSteps(v.architecture.access);

  return (
    <main className="min-h-screen bg-background text-foreground font-sans antialiased py-10 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-6 pl-0 text-muted-foreground hover:bg-transparent hover:text-blue-600 dark:hover:text-blue-400">
            <Link href="/#proyectos">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {v.back}
            </Link>
          </Button>

          {/* Hero Card */}
          <header className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm mb-14">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 shrink-0">
                  <SnowflakeIcon className="h-7 w-7" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight [text-wrap:balance] sm:text-4xl text-foreground">
                    {v.title}
                  </h1>
                  <p className="mt-2.5 text-base md:text-lg text-muted-foreground [text-wrap:pretty] max-w-3xl">
                    {v.subtitle}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/60 border text-xs md:text-sm text-muted-foreground">
                    <UsersIcon className="h-4 w-4 text-blue-500 shrink-0" />
                    <span>{v.users}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 shrink-0 self-start">
                <Button
                  asChild
                  className="bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-150"
                >
                  <a href="https://clases.vesotel.com" target="_blank" rel="noopener noreferrer">
                    {v.openApp} <ExternalLinkIcon className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="https://github.com/hugovelez16/saas-ski-portal" target="_blank" rel="noopener noreferrer">
                    {v.repoLink} <GitBranchIcon className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/proyectos/agentes">
                    {v.agentsLink} <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Integrated Stats Strip */}
            <div className={`grid grid-cols-2 ${v.stats.length >= 5 ? "md:grid-cols-5" : "md:grid-cols-4"} divide-y md:divide-y-0 md:divide-x divide-border rounded-xl bg-muted/40 border`}>
              {v.stats.map((s) => (
                <div key={s.label} className="px-4 py-3.5 text-center">
                  <p className="text-lg md:text-xl font-bold tabular-nums text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 [text-wrap:pretty]">{s.label}</p>
                </div>
              ))}
            </div>
          </header>

          <div className="space-y-14">
            {/* Stack */}
            <section>
              <h2 className={SECTION_TITLE}>
                <LayersIcon className="h-6 w-6 text-blue-500" /> {v.stack.title}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {v.stack.items.map((item, i) => {
                  const Icon = STACK_ICONS[i % STACK_ICONS.length];
                  return (
                    <div
                      key={item.name}
                      className="p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-blue-500/40"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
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

            {/* Architecture grouped by Network */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ServerIcon className="h-6 w-6 text-blue-500" /> {v.architecture.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{v.architecture.desc}</p>

              <div className="grid md:grid-cols-2 gap-5 mb-5">
                {/* Application network */}
                <div className="rounded-2xl border border-blue-500/25 bg-blue-500/[0.04] p-5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <NetworkIcon className="h-4 w-4 text-blue-500" />
                    <h3 className="font-semibold text-foreground">{v.architecture.networks[0]?.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4 [text-wrap:pretty]">
                    {v.architecture.networks[0]?.desc}
                  </p>
                  <div className="space-y-2.5">
                    {appContainers.map((c) => (
                      <div key={c.name} className="p-3.5 rounded-xl border bg-card shadow-sm">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-xs font-semibold text-foreground">{c.name}</span>
                          {c.name === "backend" && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400">
                              bridge
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground [text-wrap:pretty]">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internal DB network */}
                <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] p-5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <LockIcon className="h-4 w-4 text-amber-500" />
                    <h3 className="font-semibold text-foreground">{v.architecture.networks[1]?.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground mb-4 [text-wrap:pretty]">
                    {v.architecture.networks[1]?.desc}
                  </p>
                  <div className="space-y-2.5">
                    {[...dbContainers, ...fallbackContainers].map((c) => (
                      <div key={c.name} className="p-3.5 rounded-xl border bg-card shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                          {c.name === "migrate" && <ArrowUpCircleIcon className="h-3.5 w-3.5 text-amber-500 shrink-0" />}
                          <span className="font-mono text-xs font-semibold text-foreground">{c.name}</span>
                        </div>
                        <p className="text-xs text-muted-foreground [text-wrap:pretty]">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Public access flow */}
              <div className="rounded-xl border bg-muted/40 px-5 py-3.5 flex flex-wrap items-center gap-2 text-sm">
                <GlobeIcon className="h-4 w-4 text-blue-500 shrink-0" />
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

            {/* Features */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ListChecksIcon className="h-6 w-6 text-blue-500" /> {v.features.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {v.features.items.map((item, i) => {
                  const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
                  return (
                    <div
                      key={item.name}
                      className={`p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-blue-500/40 ${
                        i === 0 ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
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

            {/* Security */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ShieldCheckIcon className="h-6 w-6 text-emerald-500" /> {v.security.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {v.security.items.map((item, i) => {
                  const Icon = SECURITY_ICONS[i % SECURITY_ICONS.length];
                  return (
                    <div
                      key={item.name}
                      className={`p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-emerald-500/40 ${
                        i === 0 ? "md:col-span-2" : ""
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

            {/* CI/CD */}
            <section>
              <h2 className={SECTION_TITLE}>
                <GitBranchIcon className="h-6 w-6 text-indigo-500" /> {v.cicd.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {v.cicd.items.map((item, i) => {
                  const Icon = CICD_ICONS[i % CICD_ICONS.length];
                  return (
                    <div
                      key={item.name}
                      className="p-5 border rounded-xl bg-card shadow-sm transition-colors duration-150 hover:border-indigo-500/40"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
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

            {/* ADRs */}
            <section>
              <h2 className={SECTION_TITLE}>
                <ScaleIcon className="h-6 w-6 text-blue-500" /> {v.adrs.title}
              </h2>
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                  {v.adrs.items.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 text-sm text-muted-foreground [text-wrap:pretty]">
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0 tabular-nums">
                        {item.id}
                      </span>
                      <span className="pt-0.5">{item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Database */}
            <section>
              <h2 className={SECTION_TITLE}>
                <DatabaseIcon className="h-6 w-6 text-blue-500" /> {v.database.title}
              </h2>
              <p className="mb-5 text-sm text-muted-foreground [text-wrap:pretty]">{v.database.desc}</p>

              <div className="mb-6 p-4 bg-card rounded-xl border shadow-sm">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {v.database.enumsTitle}
                </h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  {v.database.enums.map((e) => (
                    <div key={e.name} className="p-3 bg-muted/50 rounded-lg border text-xs text-muted-foreground">
                      <span className="font-mono font-semibold text-foreground">{e.name}</span>: {e.desc}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border bg-card/50 p-5 md:p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {v.database.tablesTitle}
                  </h3>
                  <p className="text-xs text-muted-foreground">{v.database.hint}</p>
                </div>

                <div className="relative">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 900 444"
                    preserveAspectRatio="none"
                    className="hidden md:block pointer-events-none absolute inset-0 h-full w-full z-0"
                  >
                    {ER_EDGES.map((edge) => {
                      const a = ER_NODES.find((n) => n.id === edge.from);
                      const b = ER_NODES.find((n) => n.id === edge.to);
                      if (!a || !b) return null;
                      const isConnected = hoveredId === edge.from || hoveredId === edge.to;
                      const dimmed = hoveredId !== null && !isConnected;
                      return (
                        <line
                          key={`${edge.from}-${edge.to}`}
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          vectorEffect="non-scaling-stroke"
                          strokeWidth={isConnected ? 2.2 : 1.5}
                          className={`transition-opacity duration-150 ${
                            isConnected
                              ? "stroke-blue-500 opacity-100"
                              : dimmed
                                ? "stroke-border opacity-30"
                                : "stroke-muted-foreground/40 opacity-80"
                          }`}
                        />
                      );
                    })}
                  </svg>

                  <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-x-10 md:gap-y-12">
                    {ER_NODES.map((node) => {
                      const tb = v.database.tables.find((item) => item.id === node.id);
                      if (!tb) return null;
                      const cols = parseColumns(tb.columns);
                      const fks = ER_EDGES.filter((e) => e.from === tb.id).map(
                        (e) => v.database.tables.find((tItem) => tItem.id === e.to)?.name
                      ).filter(Boolean);
                      const isHighlighted =
                        hoveredId === tb.id ||
                        (hoveredId !== null &&
                          ER_EDGES.some(
                            (e) =>
                              (e.from === hoveredId && e.to === tb.id) ||
                              (e.to === hoveredId && e.from === tb.id)
                          ));

                      return (
                        <button
                          key={tb.id}
                          type="button"
                          onClick={() => setOpenTableId(tb.id)}
                          onMouseEnter={() => setHoveredId(tb.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          className={`md:h-[116px] p-4 rounded-xl border bg-card text-left flex flex-col justify-between shadow-sm transition-colors duration-150 cursor-pointer ${
                            isHighlighted
                              ? "border-blue-500/70 bg-accent/40"
                              : node.core
                                ? "border-blue-500/35 hover:border-blue-500/70"
                                : "border-border hover:border-blue-500/50"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 w-full">
                            <span className="inline-flex items-center gap-2 min-w-0">
                              <DatabaseIcon
                                className={`h-4 w-4 shrink-0 ${
                                  node.core ? "text-blue-500" : "text-muted-foreground"
                                }`}
                              />
                              <span className="font-mono text-sm font-semibold text-foreground truncate">
                                {tb.name}
                              </span>
                            </span>
                            {node.core && (
                              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 shrink-0">
                                {v.database.coreLabel}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 mt-3">
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground tabular-nums">
                              {cols.length} {v.database.columnsCount}
                            </span>
                            {tb.jsonb && tb.jsonb.length > 0 && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                                JSONB
                              </span>
                            )}
                            {fks.length > 0 && (
                              <span className="text-[10px] font-mono text-muted-foreground truncate">
                                → {fks.join(", ")}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* Note */}
            <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-start gap-3">
              <InfoIcon className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-900 dark:text-amber-200 [text-wrap:pretty]">{v.note}</p>
            </div>
          </div>
        </BlurFade>
      </div>

      {/* Table Detail Dialog */}
      {openTable && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpenTableId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="db-dialog-title"
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full max-h-[85vh] flex flex-col rounded-2xl border bg-card shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b bg-muted/30 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <DatabaseIcon className="h-5 w-5 text-blue-500 shrink-0" />
                <h3 id="db-dialog-title" className="text-lg font-bold font-mono text-foreground truncate">
                  {openTable.name}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground tabular-nums shrink-0">
                  {parseColumns(openTable.columns).length} {v.database.columnsCount}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenTableId(null)}
                aria-label={v.database.closeLabel}
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150 shrink-0"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              <p className="text-sm text-muted-foreground leading-relaxed [text-wrap:pretty]">
                {openTable.desc}
              </p>

              {/* Navigable relations */}
              {(() => {
                const relatedIds = Array.from(
                  new Set([
                    ...ER_EDGES.filter((e) => e.from === openTable.id).map((e) => e.to),
                    ...ER_EDGES.filter((e) => e.to === openTable.id).map((e) => e.from),
                  ])
                );
                if (relatedIds.length === 0) return null;
                return (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                      {v.database.relationsLabel}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {relatedIds.map((relId) => {
                        const relTable = v.database.tables.find((tb) => tb.id === relId);
                        if (!relTable) return null;
                        return (
                          <button
                            key={relId}
                            type="button"
                            onClick={() => setOpenTableId(relId)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border bg-muted/40 hover:bg-blue-500/10 hover:border-blue-500/40 text-xs font-mono text-foreground transition-colors duration-150"
                          >
                            <NetworkIcon className="h-3.5 w-3.5 text-blue-500" />
                            {relTable.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {v.database.columnsLabel}
                </h4>
                <div className="border rounded-xl overflow-hidden bg-muted/20 font-sans">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-border">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            {v.database.columnHeader}
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            {v.database.typeHeader}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {parseColumns(openTable.columns).map((col, idx) => (
                          <tr key={idx} className="hover:bg-muted/30 transition-colors duration-150">
                            <td className="px-4 py-2 font-mono text-xs font-semibold text-foreground">{col.name}</td>
                            <td className="px-4 py-2">
                              {col.details ? (
                                <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                                  col.isPK ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30' :
                                  col.isFK ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/30' :
                                  col.isJSONB ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30' :
                                  col.isUnique ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30' :
                                  'bg-muted text-muted-foreground border border-border'
                                }`}>
                                  {col.details}
                                </span>
                              ) : (
                                <span className="text-xs text-muted-foreground/40 font-mono">-</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {openTable.jsonb && (
                <div className="border-t pt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    {v.database.jsonbLabel}
                  </h4>
                  <div className="space-y-4">
                    {openTable.jsonb.map((item) => (
                      <div key={item.name} className="p-4 bg-muted/20 rounded-xl border space-y-3 font-sans">
                        <div className="flex items-center justify-between border-b pb-2">
                          <span className="text-sm font-bold font-mono text-foreground">{item.name}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                            JSONB
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed [text-wrap:pretty]">{item.desc}</p>
                        <div className="relative rounded-lg overflow-hidden border border-neutral-800 bg-neutral-950 p-3 shadow-inner">
                          <span className="absolute right-3 top-2 text-[9px] text-neutral-400 uppercase font-sans tracking-widest select-none">
                            {v.database.exampleLabel}
                          </span>
                          <pre className="text-emerald-400 font-mono text-[11px] leading-normal overflow-x-auto whitespace-pre">
                            {item.example}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
