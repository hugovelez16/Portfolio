'use client';

import { useState } from 'react';
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { ServiceModal } from "@/components/ui/service-modal";
import {
  ArrowLeftIcon, SnowflakeIcon, ServerIcon, ShieldCheckIcon, DatabaseIcon,
  GitBranchIcon, RocketIcon, KeyIcon, UsersIcon, ShuffleIcon,
  UserCheckIcon, SmartphoneIcon, RefreshCwIcon, PackageIcon,
  WrenchIcon, TrashIcon, InfoIcon
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import architectureImg from "../../../assets/architecture.png";

type ModalId = 'scoping' | 'impersonation' | 'twofa' | 'sessions' | null;
type TableId = 'users' | 'companies' | 'companyMembers' | 'workLogs' | 'userSessions' | 'auditLogs';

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

export default function SkiVesotelPage() {
  const { t, lang } = useLanguage();
  const [activeModal, setActiveModal] = useState<ModalId>(null);
  const [selectedTable, setSelectedTable] = useState<TableId>('users');

  return (
    <main className="min-h-screen bg-vesotel-light dark:bg-vesotel-dark font-sans antialiased py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-5xl">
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

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="p-5 border rounded-xl bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <PackageIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  {t.vesotel.architecture.frontend.title}
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>{t.vesotel.architecture.frontend.framework}:</strong> Next.js 14 (App Router)</li>
                  <li><strong>{t.vesotel.architecture.frontend.port}:</strong> 3000 → 3010</li>
                  <li><strong>{t.vesotel.architecture.frontend.build}:</strong> GHCR Image</li>
                </ul>
              </div>
              <div className="p-5 border rounded-xl bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <ServerIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  {t.vesotel.architecture.backend.title}
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><strong>{t.vesotel.architecture.backend.framework}:</strong> FastAPI + SQLAlchemy</li>
                  <li><strong>{t.vesotel.architecture.backend.db}:</strong> PostgreSQL 16</li>
                  <li><strong>{t.vesotel.architecture.backend.auth}:</strong> JWT RS256 + 2FA</li>
                </ul>
              </div>
              <div className="p-5 border rounded-xl bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                  <div className="p-1.5 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <DatabaseIcon className="h-4 w-4 text-red-600 dark:text-red-400" />
                  </div>
                  {t.vesotel.architecture.redis.title}
                </h3>
                <p className="text-sm text-muted-foreground">{t.vesotel.architecture.redis.desc}</p>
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

            {/* SaaS Features Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <RocketIcon className="h-6 w-6" /> {t.vesotel.saas.title}
            </h2>
            <p className="mb-6 text-muted-foreground">{t.vesotel.saas.desc}</p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {/* Dynamic Scoping */}
              <button
                onClick={() => setActiveModal('scoping')}
                className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <ShuffleIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="font-bold">{t.vesotel.saas.dynamicScoping.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">{t.vesotel.saas.dynamicScoping.desc}</p>
                <span className="mt-3 inline-block text-xs font-medium text-blue-500 group-hover:text-blue-600 dark:text-blue-400 transition-colors">
                  + info →
                </span>
              </button>

              {/* Impersonation */}
              <button
                onClick={() => setActiveModal('impersonation')}
                className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-violet-300 dark:hover:border-violet-700 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-violet-100 dark:bg-violet-900/30 rounded-lg">
                    <UserCheckIcon className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  </div>
                  <h4 className="font-bold">{t.vesotel.saas.impersonation.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">{t.vesotel.saas.impersonation.desc}</p>
                <span className="mt-3 inline-block text-xs font-medium text-violet-500 group-hover:text-violet-600 dark:text-violet-400 transition-colors">
                  + info →
                </span>
              </button>

              {/* 2FA */}
              <button
                onClick={() => setActiveModal('twofa')}
                className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-700 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <SmartphoneIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h4 className="font-bold">{t.vesotel.saas.twoFactor.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">{t.vesotel.saas.twoFactor.desc}</p>
                <span className="mt-3 inline-block text-xs font-medium text-emerald-500 group-hover:text-emerald-600 dark:text-emerald-400 transition-colors">
                  + info →
                </span>
              </button>

              {/* Session Management */}
              <button
                onClick={() => setActiveModal('sessions')}
                className="text-left p-5 border rounded-xl bg-card hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-700 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                    <KeyIcon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <h4 className="font-bold">{t.vesotel.saas.sessionMgmt.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">{t.vesotel.saas.sessionMgmt.desc}</p>
                <span className="mt-3 inline-block text-xs font-medium text-amber-500 group-hover:text-amber-600 dark:text-amber-400 transition-colors">
                  + info →
                </span>
              </button>
            </div>

            {/* Database Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <DatabaseIcon className="h-6 w-6" /> {t.vesotel.database.title}
            </h2>
            <p className="mb-6 text-muted-foreground">
              {t.vesotel.database.desc}
            </p>

            {/* Enums Row */}
            <div className="mb-8 p-4 bg-muted/30 rounded-xl border border-muted/50">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                {t.vesotel.database.enums.title}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="p-3 bg-background/50 rounded-lg border text-xs">
                  <span className="font-semibold text-vesotel-dark dark:text-vesotel-light">userrole</span>: {t.vesotel.database.enums.userrole}
                </div>
                <div className="p-3 bg-background/50 rounded-lg border text-xs">
                  <span className="font-semibold text-vesotel-dark dark:text-vesotel-light">companyrole</span>: {t.vesotel.database.enums.companyrole}
                </div>
              </div>
            </div>

            {/* Interactive Schema Tables */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Tables Navigation List */}
              <div className="md:col-span-4 flex flex-col gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-2 mb-1">
                  {t.vesotel.database.tables.title}
                </h3>
                {(['users', 'companies', 'companyMembers', 'workLogs', 'userSessions', 'auditLogs'] as TableId[]).map((tab) => {
                  const tableData = t.vesotel.database.tables[tab];
                  const isActive = selectedTable === tab;
                  let Icon = UsersIcon;
                  if (tab === 'companies') Icon = ServerIcon;
                  if (tab === 'companyMembers') Icon = ShuffleIcon;
                  if (tab === 'workLogs') Icon = DatabaseIcon;
                  if (tab === 'userSessions') Icon = KeyIcon;
                  if (tab === 'auditLogs') Icon = ShieldCheckIcon;

                  return (
                    <button
                      key={tab}
                      onClick={() => setSelectedTable(tab)}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                        isActive
                          ? 'bg-vesotel-dark text-white border-vesotel-dark shadow-md dark:bg-vesotel-light dark:text-vesotel-dark dark:border-vesotel-light'
                          : 'bg-muted/40 hover:bg-muted/70 text-muted-foreground hover:text-foreground border-transparent'
                      }`}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      <span className="text-sm font-medium">{tableData.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Table Detail Card */}
              <div className="md:col-span-8 p-6 rounded-2xl border bg-muted/20 backdrop-blur-sm min-h-[350px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <DatabaseIcon className="h-5 w-5 text-vesotel-dark dark:text-vesotel-light" />
                    <h4 className="text-lg font-bold text-foreground">
                      {t.vesotel.database.tables[selectedTable].name}
                    </h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    {t.vesotel.database.tables[selectedTable].desc}
                  </p>

                  <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    {lang === 'es' ? 'Columnas del Esquema' : 'Schema Columns'}
                  </h5>
                  <div className="border rounded-xl overflow-hidden bg-background/30 border-muted/50 mb-6 font-sans">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-muted/30">
                        <thead className="bg-muted/40">
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                              {lang === 'es' ? 'Columna' : 'Column'}
                            </th>
                            <th className="px-4 py-2 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                              {lang === 'es' ? 'Restricciones / Tipo' : 'Constraints / Type'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-muted/20 bg-background/10">
                          {parseColumns(t.vesotel.database.tables[selectedTable].columns).map((col, idx) => (
                            <tr key={idx} className="hover:bg-muted/5 transition-colors">
                              <td className="px-4 py-2 font-mono text-xs font-semibold text-foreground">
                                {col.name}
                              </td>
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
                                  <span className="text-xs text-muted-foreground/40 font-mono">—</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* JSONB Columns Details (if present) */}
                  {('jsonb' in t.vesotel.database.tables[selectedTable]) && (
                    <div className="mt-6 border-t pt-6 border-muted/50">
                      <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                        {lang === 'es' ? 'Uso de Columnas JSONB' : 'JSONB Columns Usage'}
                      </h5>
                      <div className="space-y-6">
                        {Object.entries((t.vesotel.database.tables[selectedTable] as any).jsonb).map(([key, item]: any) => (
                          <div key={key} className="p-4 bg-background/50 rounded-xl border border-muted/50 space-y-3 font-sans">
                            <div className="flex items-center justify-between border-b border-muted/30 pb-2">
                              <span className="text-sm font-bold font-mono text-vesotel-dark dark:text-vesotel-light">
                                {item.name}
                              </span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800/30">
                                JSONB
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {item.desc}
                            </p>
                            {item.example && (
                              <div className="relative rounded-lg overflow-hidden border border-muted/50 bg-slate-950 p-3 shadow-inner">
                                <span className="absolute right-3 top-2 text-[9px] text-muted-foreground/60 uppercase font-sans tracking-widest select-none">
                                  JSON Example
                                </span>
                                <pre className="text-emerald-400 dark:text-emerald-400/90 font-mono text-[11px] leading-normal overflow-x-auto whitespace-pre">
                                  {item.example}
                                </pre>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* CI/CD Pipeline Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <GitBranchIcon className="h-6 w-6" /> {t.vesotel.cicd.title}
            </h2>
            <p className="mb-6 text-muted-foreground">{t.vesotel.cicd.desc}</p>

            <div>
              <div className="relative">
                {/* Pipeline Timeline */}
                <div className="absolute left-[15px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-500 via-emerald-500 to-amber-500 hidden md:block" />

                <div className="space-y-4">
                  {[
                    {
                      step: t.vesotel.cicd.step1,
                      icon: <PackageIcon className="h-4 w-4" />,
                      color: 'blue',
                      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
                      textColor: 'text-blue-600 dark:text-blue-400',
                    },
                    {
                      step: t.vesotel.cicd.step2,
                      icon: <RocketIcon className="h-4 w-4" />,
                      color: 'emerald',
                      bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
                      textColor: 'text-emerald-600 dark:text-emerald-400',
                    },
                    {
                      step: t.vesotel.cicd.step3,
                      icon: <RefreshCwIcon className="h-4 w-4" />,
                      color: 'violet',
                      bgColor: 'bg-violet-100 dark:bg-violet-900/30',
                      textColor: 'text-violet-600 dark:text-violet-400',
                    },
                    {
                      step: t.vesotel.cicd.step4,
                      icon: <TrashIcon className="h-4 w-4" />,
                      color: 'amber',
                      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
                      textColor: 'text-amber-600 dark:text-amber-400',
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 items-start md:ml-0">
                      <div className={`p-2 rounded-lg ${item.bgColor} flex-shrink-0 z-10`}>
                        <div className={item.textColor}>{item.icon}</div>
                      </div>
                      <div className="p-4 border rounded-xl bg-card flex-1 hover:shadow-md transition-shadow">
                        <h4 className="font-bold mb-1">{item.step.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
                <div className="flex items-start gap-2">
                  <InfoIcon className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-indigo-800 dark:text-indigo-200">{t.vesotel.cicd.ghcrNote}</p>
                </div>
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
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 p-5 rounded-xl border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">1</div>
                  <h4 className="font-bold">{t.vesotel.security.layer1.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{t.vesotel.security.layer1.desc}</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 p-5 rounded-xl border border-emerald-200 dark:border-emerald-800">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-sm font-bold">2</div>
                  <h4 className="font-bold">{t.vesotel.security.layer2.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{t.vesotel.security.layer2.desc}</p>
              </div>
              <div className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 p-5 rounded-xl border border-violet-200 dark:border-violet-800">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-violet-500 text-white flex items-center justify-center text-sm font-bold">3</div>
                  <h4 className="font-bold">{t.vesotel.security.layer3.title}</h4>
                </div>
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

      {/* ========== MODALS ========== */}

      {/* Dynamic Scoping Modal */}
      <ServiceModal
        isOpen={activeModal === 'scoping'}
        onClose={() => setActiveModal(null)}
        title={t.vesotel.saas.dynamicScoping.title}
        icon={<ShuffleIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />}
        accentColor="blue"
      >
        <p className="text-muted-foreground">{t.vesotel.saas.dynamicScoping.desc}</p>
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
          <code className="text-xs font-mono text-blue-700 dark:text-blue-300 block">
            POST /auth/switch-scope<br />
            {`{ "company_id": "uuid", "role": "manager" }`}
          </code>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {['JWT Claims', 'company_id', 'role', 'scope'].map(tag => (
            <span key={tag} className="text-xs font-mono px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md">
              {tag}
            </span>
          ))}
        </div>
      </ServiceModal>

      {/* Impersonation Modal */}
      <ServiceModal
        isOpen={activeModal === 'impersonation'}
        onClose={() => setActiveModal(null)}
        title={t.vesotel.saas.impersonation.title}
        icon={<UserCheckIcon className="h-5 w-5 text-violet-600 dark:text-violet-400" />}
        accentColor="violet"
      >
        <p className="text-muted-foreground">{t.vesotel.saas.impersonation.desc}</p>
        <div className="mt-4 space-y-2">
          {['Backup Cookies', 'AuditLog', 'Admin Restore'].map((step, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-violet-50 dark:bg-violet-950/30 rounded-lg">
              <div className="w-6 h-6 rounded-full bg-violet-500 text-white flex items-center justify-center text-xs font-bold">{i + 1}</div>
              <span className="text-sm font-medium">{step}</span>
            </div>
          ))}
        </div>
      </ServiceModal>

      {/* 2FA Modal */}
      <ServiceModal
        isOpen={activeModal === 'twofa'}
        onClose={() => setActiveModal(null)}
        title={t.vesotel.saas.twoFactor.title}
        icon={<SmartphoneIcon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />}
        accentColor="emerald"
      >
        <p className="text-muted-foreground">{t.vesotel.saas.twoFactor.desc}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {['TOTP', 'PyOTP', 'AES Fernet', 'Google Authenticator'].map(tag => (
            <span key={tag} className="text-xs font-mono px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-md border border-emerald-200 dark:border-emerald-800">
              {tag}
            </span>
          ))}
        </div>
      </ServiceModal>

      {/* Session Management Modal */}
      <ServiceModal
        isOpen={activeModal === 'sessions'}
        onClose={() => setActiveModal(null)}
        title={t.vesotel.saas.sessionMgmt.title}
        icon={<KeyIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />}
        accentColor="amber"
      >
        <p className="text-muted-foreground">{t.vesotel.saas.sessionMgmt.desc}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="text-center p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
            <p className="text-lg font-bold text-amber-600 dark:text-amber-400">RS256</p>
            <p className="text-[10px] text-muted-foreground">Asymmetric JWT</p>
          </div>
          <div className="text-center p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
            <p className="text-lg font-bold text-amber-600 dark:text-amber-400">30d</p>
            <p className="text-[10px] text-muted-foreground">Refresh Token</p>
          </div>
        </div>
      </ServiceModal>
    </main>
  );
}
