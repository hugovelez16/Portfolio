'use client';

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon, BuildingIcon, ExternalLinkIcon, ListChecksIcon, LayersIcon,
  ShieldCheckIcon, GitBranchIcon, ScaleIcon
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function PisosPage() {
  const { t } = useLanguage();
  const p = t.pisos;

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {p.back}
            </Link>
          </Button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
              <BuildingIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              {p.title}
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-6">{p.subtitle}</p>
            <Button asChild variant="outline" className="mb-10 border-vesotel text-vesotel hover:bg-vesotel hover:text-white transition-colors tracking-normal">
              <a href="https://pisos.vesotel.com" target="_blank" rel="noopener noreferrer">
                {p.openApp} <ExternalLinkIcon className="ml-2 h-4 w-4" />
              </a>
            </Button>

            {/* Stats */}
            <section className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {p.stats.map((s) => (
                <div key={s.label} className="p-5 border rounded-xl bg-card text-center">
                  <p className="text-xl font-bold text-vesotel-dark dark:text-vesotel-light">{s.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                </div>
              ))}
            </section>

            {/* Features */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <ListChecksIcon className="h-6 w-6" /> {p.features.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-3">
                {p.features.items.map((item) => (
                  <div key={item} className="p-4 border rounded-xl bg-card text-sm text-muted-foreground">
                    {item}
                  </div>
                ))}
              </div>
            </section>

            {/* Stack */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <LayersIcon className="h-6 w-6" /> {p.stack.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {p.stack.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Architecture */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <ShieldCheckIcon className="h-6 w-6" /> {p.architecture.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{p.architecture.desc}</p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {p.architecture.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1 font-mono text-sm">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic">{p.architecture.access}</p>
            </section>

            {/* Quality */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <GitBranchIcon className="h-6 w-6" /> {p.quality.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {p.quality.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Decisions */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <ScaleIcon className="h-6 w-6" /> {p.decisions.title}
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                {p.decisions.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
