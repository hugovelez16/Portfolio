import type { Metadata } from "next";
import { loadCv } from "@/lib/cv/load";
import { cvLabels } from "@/lib/cv/labels";
import { splitExperience, t, visible } from "@/lib/cv/localize";
import { LANGS, type L, type Lang } from "@/lib/cv/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  title: "CV | Hugo Vélez Gutiérrez",
  robots: { index: false, follow: false },
};

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export default async function CvPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const cv = loadCv();
  const l = (value: L) => t(value, lang);
  const labels = cvLabels[lang];
  const { meta } = cv;
  const experience = splitExperience(visible(cv.experience, "cv"));

  return (
    <div className="cv" data-cv-ready lang={lang}>
      <header className="cv-header">
        <div>
          <h1>{meta.name}</h1>
          <p className="cv-headline">{l(cv.headline)}</p>
          <p className="cv-contact">
            {l(meta.location)} | {meta.phone} | <a href={`mailto:${meta.email}`}>{meta.email}</a>
          </p>
          <p className="cv-contact">
            <a href={meta.website}>{host(meta.website)}</a> | <a href={meta.linkedin}>{host(meta.linkedin).replace(/^www\./, "")}</a> | <a href={meta.github}>{host(meta.github)}</a>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cv-photo" src={meta.photo} alt={meta.name} />
      </header>

      <section>
        <h2>{labels.summary}</h2>
        {cv.summary.paragraphs.map((p, i) => (
          <p key={i}>{l(p)}</p>
        ))}
      </section>

      <section>
        <h2>{labels.skills}</h2>
        <ul>
          {visible(cv.skills, "cv").map((s) => (
            <li key={s.id}>
              <strong>{l(s.label)}:</strong> {s.items.join(", ")}
            </li>
          ))}
          <li>
            <strong>{labels.languages}:</strong>{" "}
            {visible(cv.languages, "cv").map((lg) => `${l(lg.name)} (${l(lg.level)})`).join(", ")}
          </li>
        </ul>
      </section>

      <section>
        <h2>{labels.experience}</h2>
        {experience.main.map((job) => (
          <div className="cv-entry" key={job.id}>
            <h3>
              {l(job.title)}
              {job.role && ` (${l(job.role)})`} <span className="cv-meta">| {job.company} | {l(job.dates)}</span>
            </h3>
            <ul>
              {job.bullets.map((b, i) => (
                <li key={i}>{l(b)}</li>
              ))}
            </ul>
          </div>
        ))}
        {experience.compact.length > 0 && (
          <div className="cv-entry">
            <h3>{labels.otherExperience}</h3>
            <ul className="cv-compact">
              {experience.compact.map((job) => (
                <li key={job.id}>
                  {l(job.title)} <span className="cv-meta">| {job.company} | {l(job.dates)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section>
        <h2>{labels.projects}</h2>
        {visible(cv.projects, "cv").map((p) => (
          <div className="cv-entry" key={p.id}>
            <h3>{l(p.name)}</h3>
            <ul>
              {p.role && (
                <li>
                  <strong>{labels.role}:</strong> {l(p.role)}
                </li>
              )}
              {p.bullets.map((b, i) => (
                <li key={i}>{l(b)}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>{labels.education}</h2>
        {visible(cv.education, "cv").map((edu) => (
          <div className="cv-entry" key={edu.id}>
            <h3>
              {l(edu.degree)} <span className="cv-meta">| {l(edu.institution)} | {l(edu.dates)}</span>
            </h3>
          </div>
        ))}
        {visible(cv.certifications, "cv").map((c) => (
          <div className="cv-entry" key={c.id}>
            <h3>
              {c.credentialUrl ? <a href={c.credentialUrl}>{c.name}</a> : c.name}{" "}
              <span className="cv-meta">| {c.issuer} | {l(c.date)}</span>
            </h3>
            <ul>
              {c.bullets.map((b, i) => (
                <li key={i}>{l(b)}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
