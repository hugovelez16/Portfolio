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
// Images
import architectureImg from "../../assets/architecture.png";
import dbSchemaImg from "../../assets/db_schema.svg";

type ModalId = 'scoping' | 'impersonation' | 'twofa' | 'sessions' | null;

export default function SkiVesotelPage() {
  const { t } = useLanguage();
  const [activeModal, setActiveModal] = useState<ModalId>(null);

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
                <h3 className="text-lg font-bold mb-3">{t.vesotel.database.tables.title}</h3>
                <div className="grid gap-2">
                  {[
                    { icon: <UsersIcon className="h-4 w-4" />, text: t.vesotel.database.tables.users, color: 'blue' },
                    { icon: <ServerIcon className="h-4 w-4" />, text: t.vesotel.database.tables.companies, color: 'emerald' },
                    { icon: <ShuffleIcon className="h-4 w-4" />, text: t.vesotel.database.tables.pivot, color: 'violet' },
                    { icon: <DatabaseIcon className="h-4 w-4" />, text: t.vesotel.database.tables.worklog, color: 'amber' },
                    { icon: <KeyIcon className="h-4 w-4" />, text: t.vesotel.database.tables.sessions, color: 'rose' },
                    { icon: <ShieldCheckIcon className="h-4 w-4" />, text: t.vesotel.database.tables.audit, color: 'indigo' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg hover:bg-muted/80 transition-colors">
                      <div className="mt-0.5 text-muted-foreground flex-shrink-0">{item.icon}</div>
                      <p className="text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CI/CD Pipeline Section */}
            <h2 className="text-2xl font-bold mt-12 mb-6 text-vesotel-dark dark:text-vesotel-light flex items-center gap-2">
              <GitBranchIcon className="h-6 w-6" /> {t.vesotel.cicd.title}
            </h2>
            <p className="mb-6 text-muted-foreground">{t.vesotel.cicd.desc}</p>

            <div className="relative">
              {/* Pipeline Timeline */}
              <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-500 via-emerald-500 to-amber-500 hidden md:block" />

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
