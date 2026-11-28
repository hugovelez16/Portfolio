'use client';

import { useState } from 'react';
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon, SnowflakeIcon, ServerIcon, ShieldCheckIcon, DatabaseIcon,
  GitBranchIcon, ListChecksIcon, LayersIcon, ScaleIcon, NetworkIcon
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

const sectionTitle = "text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2";

export default function SkiVesotelPage() {
  const { t } = useLanguage();
  const v = t.vesotel;
  const [selectedId, setSelectedId] = useState<string>(v.database.tables[0].id);
  const selected = v.database.tables.find((tb) => tb.id === selectedId) ?? v.database.tables[0];

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {v.back}
            </Link>
          </Button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
              <SnowflakeIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              {v.title}
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-2">{v.subtitle}</p>
            <p className="text-muted-foreground mb-8">{v.users}</p>

            {/* Stats */}
            <section className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {v.stats.map((s) => (
                <div key={s.label} className="p-5 border rounded-xl bg-card text-center">
                  <p className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">{s.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </section>

            {/* Stack */}
            <section className="mb-12">
              <h2 className={sectionTitle}>
                <LayersIcon className="h-6 w-6" /> {v.stack.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {v.stack.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Architecture */}
            <section className="mb-12">
              <h2 className={sectionTitle}>
                <ServerIcon className="h-6 w-6" /> {v.architecture.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{v.architecture.desc}</p>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {v.architecture.containers.map((c) => (
                  <div key={c.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1 font-mono text-sm">{c.name}</h4>
                    <p className="text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                ))}
              </div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <NetworkIcon className="h-5 w-5" /> {v.architecture.networksTitle}
              </h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {v.architecture.networks.map((n) => (
                  <div key={n.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{n.name}</h4>
                    <p className="text-sm text-muted-foreground">{n.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic">{v.architecture.access}</p>
            </section>

            {/* Features */}
            <section className="mb-12">
              <h2 className={sectionTitle}>
                <ListChecksIcon className="h-6 w-6" /> {v.features.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {v.features.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Security */}
            <section className="mb-12">
              <h2 className={sectionTitle}>
                <ShieldCheckIcon className="h-6 w-6" /> {v.security.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {v.security.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CI/CD */}
            <section className="mb-12">
              <h2 className={sectionTitle}>
                <GitBranchIcon className="h-6 w-6" /> {v.cicd.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {v.cicd.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ADRs */}
            <section className="mb-12">
              <h2 className={sectionTitle}>
                <ScaleIcon className="h-6 w-6" /> {v.adrs.title}
              </h2>
              <ul className="space-y-2 text-muted-foreground list-none pl-0">
                {v.adrs.items.map((item) => (
                  <li key={item.id}>
                    <span className="font-mono text-sm font-semibold text-vesotel-dark dark:text-vesotel-light mr-2">{item.id}</span>
                    {item.desc}
                  </li>
                ))}
              </ul>
            </section>

            {/* Database */}
            <section className="mb-12">
              <h2 className={sectionTitle}>
                <DatabaseIcon className="h-6 w-6" /> {v.database.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{v.database.desc}</p>

              <div className="mb-8 p-4 bg-muted/30 rounded-xl border border-muted/50">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {v.database.enumsTitle}
                </h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  {v.database.enums.map((e) => (
                    <div key={e.name} className="p-3 bg-background/50 rounded-lg border text-xs">
                      <span className="font-semibold text-vesotel-dark dark:text-vesotel-light">{e.name}</span>: {e.desc}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-4 flex flex-col gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-2 mb-1">
                    {v.database.tablesTitle}
                  </h3>
                  {v.database.tables.map((tb) => {
                    const isActive = selected.id === tb.id;
                    return (
                      <button
                        key={tb.id}
                        onClick={() => setSelectedId(tb.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                          isActive
                            ? 'bg-vesotel-dark text-white border-vesotel-dark shadow-md dark:bg-vesotel-light dark:text-vesotel-dark dark:border-vesotel-light'
                            : 'bg-muted/40 hover:bg-muted/70 text-muted-foreground hover:text-foreground border-transparent'
                        }`}
                      >
                        <DatabaseIcon className="h-4 w-4 flex-shrink-0" />
                        <span className="text-sm font-medium font-mono">{tb.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="md:col-span-8 p-6 rounded-2xl border bg-muted/20 backdrop-blur-sm min-h-[350px]">
                  <div className="flex items-center gap-2 mb-3">
                    <DatabaseIcon className="h-5 w-5 text-vesotel-dark dark:text-vesotel-light" />
                    <h4 className="text-lg font-bold text-foreground font-mono">{selected.name}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{selected.desc}</p>

                  <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    {v.database.columnsLabel}
                  </h5>
                  <div className="border rounded-xl overflow-hidden bg-background/30 border-muted/50 mb-6 font-sans">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-muted/30">
                        <thead className="bg-muted/40">
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                              {v.database.columnHeader}
                            </th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                              {v.database.typeHeader}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-muted/20 bg-background/10">
                          {parseColumns(selected.columns).map((col, idx) => (
                            <tr key={idx} className="hover:bg-muted/5 transition-colors">
                              <td className="px-4 py-2 font-mono text-xs font-semibold text-foreground">{col.name}</td>
                              <td className="px-4 py-2">
                                {col.details ? (
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                                    col.isPK ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-800/30' :
                                    col.isFK ? 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400 border border-violet-200 dark:border-violet-800/30' :
                                    col.isJSONB ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800/30' :
                                    col.isUnique ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200 dark:border-rose-800/30' :
                                    'bg-muted text-muted-foreground border border-muted/50'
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

                  {selected.jsonb && (
                    <div className="mt-6 border-t pt-6 border-muted/50">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                        {v.database.jsonbLabel}
                      </h5>
                      <div className="space-y-6">
                        {selected.jsonb.map((item) => (
                          <div key={item.name} className="p-4 bg-background/50 rounded-xl border border-muted/50 space-y-3 font-sans">
                            <div className="flex items-center justify-between border-b border-muted/30 pb-2">
                              <span className="text-sm font-bold font-mono text-vesotel-dark dark:text-vesotel-light">{item.name}</span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800/30">
                                JSONB
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                            <div className="relative rounded-lg overflow-hidden border border-muted/50 bg-slate-950 p-3 shadow-inner">
                              <span className="absolute right-3 top-2 text-[9px] text-muted-foreground/60 uppercase font-sans tracking-widest select-none">
                                {v.database.exampleLabel}
                              </span>
                              <pre className="text-emerald-400 dark:text-emerald-400/90 font-mono text-[11px] leading-normal overflow-x-auto whitespace-pre">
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
            </section>

            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">{v.note}</p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
