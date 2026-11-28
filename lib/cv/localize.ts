import type { Cv, L, Lang, Target } from "./schema";

export type { Cv, L, Lang, Target } from "./schema";

export function t(value: L, lang: Lang): string {
  return value[lang];
}

export function visible<T extends { show: Target[] }>(items: T[], target: Target): T[] {
  return items.filter((item) => item.show.includes(target));
}

export function webText(item: { web?: L; bullets: L[] }, lang: Lang): string {
  if (item.web) return item.web[lang];
  return item.bullets.map((b) => b[lang]).join(" ");
}

// Datos que llegan al navegador (incluye teléfono para el diálogo de contacto).
export type WebCv = Cv;

export function toWebCv(cv: Cv): WebCv {
  return cv;
}

export function whatsappUrl(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

// Separa las entradas compactas (una línea en el CV) conservando el orden.
export function splitExperience<T extends { compact?: boolean }>(items: T[]): { main: T[]; compact: T[] } {
  return { main: items.filter((i) => !i.compact), compact: items.filter((i) => i.compact) };
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
