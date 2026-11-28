import { z } from "zod";

export const LANGS = ["es", "en"] as const;
export const TARGETS = ["web", "cv", "linkedin"] as const;

export type Lang = (typeof LANGS)[number];
export type Target = (typeof TARGETS)[number];

const text = z.string().trim().min(1);
const L = z.object({ es: text, en: text });
export type L = z.infer<typeof L>;

const show = z.array(z.enum(TARGETS)).min(1);

export const CvSchema = z.object({
  meta: z.object({
    name: text,
    location: L,
    email: z.string().email(),
    phone: text,
    website: z.string().url(),
    linkedin: z.string().url(),
    github: z.string().url(),
    photo: text,
  }),
  headline: L,
  summary: z.object({
    paragraphs: z.array(L).min(1),
    highlight: L.optional(),
  }),
  skills: z.array(
    z.object({ id: text, label: L, items: z.array(text), show }),
  ),
  languages: z.array(z.object({ name: L, level: L, web: L.optional(), show })),
  experience: z.array(
    z.object({
      id: text,
      title: L,
      company: text,
      role: L.optional(),
      dates: L,
      bullets: z.array(L),
      web: L.optional(),
      show,
    }),
  ),
  projects: z.array(
    z.object({
      id: text,
      name: L,
      role: L.optional(),
      href: text.optional(),
      bullets: z.array(L),
      web: L.optional(),
      show,
    }),
  ),
  education: z.array(
    z.object({
      id: text,
      degree: L,
      institution: L,
      focus: L.optional(),
      dates: L,
      show,
    }),
  ),
  certifications: z.array(
    z.object({
      id: text,
      name: text,
      issuer: text,
      date: L,
      credentialUrl: z.string().url().optional(),
      bullets: z.array(L),
      web: L.optional(),
      show,
    }),
  ),
});

export type Cv = z.infer<typeof CvSchema>;
