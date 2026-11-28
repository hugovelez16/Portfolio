'use client';

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ArrowLeftIcon, ServerIcon, LayersIcon, GitBranchIcon, ContainerIcon,
  BoxIcon, DatabaseBackupIcon, ArrowRightIcon
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function ServerVesotelPage() {
  const { t } = useLanguage();
  const s = t.server;

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {s.back}
            </Link>
          </Button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl">
              <ServerIcon className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              {s.title}
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-8">{s.subtitle}</p>

            {/* Layers */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <LayersIcon className="h-6 w-6" /> {s.layers.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{s.layers.desc}</p>
              <div className="flex flex-col gap-3">
                {[...s.layers.items].reverse().map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <h4 className="font-bold mb-1">{item.name}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* GitOps */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <GitBranchIcon className="h-6 w-6" /> {s.gitops.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{s.gitops.desc}</p>
              <h4 className="font-bold mb-3">{s.gitops.flowTitle}</h4>
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {s.gitops.flow.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="text-sm px-3 py-1.5 border rounded-lg bg-card">{step}</span>
                    {i < s.gitops.flow.length - 1 && <ArrowRightIcon className="h-4 w-4 text-muted-foreground" />}
                  </div>
                ))}
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>{s.gitops.noWebhook}</li>
                <li>{s.gitops.secrets}</li>
                <li>{s.gitops.fallback}</li>
              </ul>
            </section>

            {/* Services */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <ContainerIcon className="h-6 w-6" /> {s.services.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{s.services.desc}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {s.services.items.map((item) => (
                  <div key={item.name} className="p-5 border rounded-xl bg-card">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="font-bold">{item.name}</h4>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 bg-muted rounded">{item.tag}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Kubernetes */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <BoxIcon className="h-6 w-6" /> {s.k8s.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{s.k8s.desc}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {s.k8s.stack.map((item) => (
                  <div key={item.name} className="p-4 border rounded-xl bg-card">
                    <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="p-5 border rounded-xl bg-card">
                  <h4 className="font-bold mb-2">{s.k8s.nodesTitle}</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                    {s.k8s.nodes.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                </div>
                <div className="p-5 border rounded-xl bg-card">
                  <h4 className="font-bold mb-2">{s.k8s.nextTitle}</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                    {s.k8s.next.map((n) => <li key={n}>{n}</li>)}
                  </ul>
                </div>
              </div>
              <div className="p-5 border rounded-xl bg-card">
                <h4 className="font-bold mb-2">{s.k8s.ansibleTitle}</h4>
                <p className="text-sm text-muted-foreground">{s.k8s.ansible}</p>
              </div>
            </section>

            {/* Backups */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
                <DatabaseBackupIcon className="h-6 w-6" /> {s.backups.title}
              </h2>
              <ul className="space-y-2 text-muted-foreground">
                {s.backups.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
