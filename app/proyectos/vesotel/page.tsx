'use client';

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, SnowflakeIcon, ServerIcon, ShieldCheckIcon, DatabaseIcon } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
// Images
import architectureImg from "../../assets/architecture.png";
import dbSchemaImg from "../../assets/db_schema.svg";

export default function SkiVesotelPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <BlurFade inView>
          <Button asChild variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-vesotel">
            <Link href="/">
              <ArrowLeftIcon className="mr-2 h-4 w-4" /> {t.vesotel.back}
            </Link>
          </Button>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
              <SnowflakeIcon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-vesotel-dark dark:text-vesotel-light">
              {t.vesotel.title}
            </h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-xl text-muted-foreground mb-8">
              {t.vesotel.subtitle}
            </p>

            {/* Architecture Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <ServerIcon className="h-6 w-6" /> {t.vesotel.architecture.title}
            </h2>
            <p className="mb-4">{t.vesotel.architecture.desc}</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 border rounded-xl bg-card text-card-foreground shadow-sm">
                <h3 className="text-lg font-bold mb-3">{t.vesotel.architecture.frontend.title}</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>{t.vesotel.architecture.frontend.container}:</strong> <code>vesotel_frontend_container</code></li>
                  <li><strong>{t.vesotel.architecture.frontend.framework}:</strong> Next.js 14 (App Router)</li>
                  <li><strong>{t.vesotel.architecture.frontend.port}:</strong> 3000 (Expuesto vía Caddy)</li>
                  <li><strong>{t.vesotel.architecture.frontend.build}:</strong> Producción (Optimizado)</li>
                </ul>
              </div>
              <div className="p-6 border rounded-xl bg-card text-card-foreground shadow-sm">
                <h3 className="text-lg font-bold mb-3">{t.vesotel.architecture.backend.title}</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>{t.vesotel.architecture.backend.container}:</strong> <code>vesotel_backend_container</code></li>
                  <li><strong>{t.vesotel.architecture.backend.framework}:</strong> Python FastAPI / SQLAlchemy</li>
                  <li><strong>{t.vesotel.architecture.backend.db}:</strong> PostgreSQL 16</li>
                  <li><strong>{t.vesotel.architecture.backend.auth}:</strong> JWT + Soporte OIDC (Authentik)</li>
                </ul>
              </div>
            </div>

             <figure className="my-8">
              <img 
                src={architectureImg.src} 
                alt={t.vesotel.architecture.caption} 
                className="rounded-xl border shadow-lg w-full h-auto"
              />
              <figcaption className="text-center text-sm text-muted-foreground mt-2">{t.vesotel.architecture.caption}</figcaption>
            </figure>

            {/* Database Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <DatabaseIcon className="h-6 w-6" /> {t.vesotel.database.title}
            </h2>
            <p className="mb-4">
              {t.vesotel.database.desc}
            </p>
            
             <figure className="my-8">
              <img 
                src={dbSchemaImg.src} 
                alt={t.vesotel.database.caption} 
                className="rounded-xl border shadow-lg w-full h-auto bg-white p-2"
              />
              <figcaption className="text-center text-sm text-muted-foreground mt-2">{t.vesotel.database.caption}</figcaption>
            </figure>

            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-bold mb-2">{t.vesotel.database.tables.title}</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>{t.vesotel.database.tables.users}</li>
                        <li>{t.vesotel.database.tables.companies}</li>
                        <li>{t.vesotel.database.tables.pivot}</li>
                        <li>{t.vesotel.database.tables.rates}</li>
                        <li>{t.vesotel.database.tables.worklog}</li>
                    </ul>
                </div>
            </div>

            {/* Security Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <ShieldCheckIcon className="h-6 w-6" /> {t.vesotel.security.title}
            </h2>
            <p className="mb-4">
              {t.vesotel.security.desc}
            </p>

            <div className="grid gap-4 md:grid-cols-3 mb-8">
                <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">{t.vesotel.security.layer1.title}</h4>
                    <p className="text-sm text-muted-foreground">{t.vesotel.security.layer1.desc}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">{t.vesotel.security.layer2.title}</h4>
                    <p className="text-sm text-muted-foreground">{t.vesotel.security.layer2.desc}</p>
                </div>
                 <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-bold mb-2">{t.vesotel.security.layer3.title}</h4>
                    <p className="text-sm text-muted-foreground">{t.vesotel.security.layer3.desc}</p>
                </div>
            </div>
            
            <div className="mt-12 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                {t.vesotel.note}
              </p>
            </div>
          </div>
        </BlurFade>
      </div>
    </main>
  );
}
