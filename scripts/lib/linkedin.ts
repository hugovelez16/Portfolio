import type { Cv, L, Lang } from "../../lib/cv/schema";
import { t, visible } from "../../lib/cv/localize";

export const LINKEDIN_LIMITS = { headline: 220, about: 2600, experienceDescription: 2000 } as const;

const SECTIONS: Record<Lang, { title: string; labels: Record<string, string> }> = {
  es: {
    title: "Perfil principal (ES)",
    labels: { headline: "Titular", about: "Acerca de", experience: "Experiencia", projects: "Proyectos", certifications: "Licencias y certificaciones", education: "Educación", skills: "Aptitudes" },
  },
  en: {
    title: "Perfil secundario (EN)",
    labels: { headline: "Headline", about: "About", experience: "Experience", projects: "Projects", certifications: "Licenses & certifications", education: "Education", skills: "Skills" },
  },
};

const block = (text: string) => "```\n" + text + "\n```\n";
const bullets = (items: L[], lang: Lang) => items.map((b) => `- ${t(b, lang)}`).join("\n");

export function buildLinkedinGuide(cv: Cv): { markdown: string; warnings: string[] } {
  const warnings: string[] = [];
  const check = (lang: Lang, field: string, text: string, limit: number) => {
    if (text.length > limit) warnings.push(`[WARNING] ${lang} ${field}: ${text.length}/${limit} caracteres`);
  };

  const out: string[] = [
    "# Guía de actualización de LinkedIn",
    "",
    "Generada desde content/cv.yaml. Copia cada bloque en el campo indicado.",
    "",
  ];

  for (const lang of ["es", "en"] as const) {
    const { title, labels } = SECTIONS[lang];
    out.push(`## ${title}`, "");

    const headline = t(cv.headline, lang);
    check(lang, "headline", headline, LINKEDIN_LIMITS.headline);
    out.push(`### ${labels.headline}`, block(headline));

    const about = cv.summary.paragraphs.map((p) => t(p, lang)).join("\n\n");
    check(lang, "about", about, LINKEDIN_LIMITS.about);
    out.push(`### ${labels.about}`, block(about));

    out.push(`### ${labels.experience}`, "");
    for (const job of visible(cv.experience, "linkedin")) {
      const description = bullets(job.bullets, lang);
      check(lang, `experience.${job.id}`, description, LINKEDIN_LIMITS.experienceDescription);
      out.push(`#### ${t(job.title, lang)} | ${job.company} | ${t(job.dates, lang)}`, block(description));
    }

    out.push(`### ${labels.projects}`, "");
    for (const p of visible(cv.projects, "linkedin")) {
      out.push(`#### ${t(p.name, lang)}`, block(bullets(p.bullets, lang)));
    }

    out.push(`### ${labels.certifications}`, "");
    for (const c of visible(cv.certifications, "linkedin")) {
      out.push(`#### ${c.name}`, block([c.issuer, t(c.date, lang), c.credentialUrl ?? ""].filter(Boolean).join("\n")));
    }

    out.push(`### ${labels.education}`, "");
    for (const e of visible(cv.education, "linkedin")) {
      out.push(`#### ${t(e.degree, lang)}`, block(`${t(e.institution, lang)}\n${t(e.dates, lang)}`));
    }

    const skills = visible(cv.skills, "linkedin").flatMap((s) => s.items);
    out.push(`### ${labels.skills}`, block(Array.from(new Set(skills)).join("\n")));
  }

  return { markdown: out.join("\n"), warnings };
}
