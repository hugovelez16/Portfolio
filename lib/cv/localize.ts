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

// Datos que pueden llegar al navegador: sin el teléfono, que solo va en el CV.
export type WebCv = Omit<Cv, "meta"> & { meta: Omit<Cv["meta"], "phone"> };

export function toWebCv(cv: Cv): WebCv {
  const { phone: _phone, ...meta } = cv.meta;
  return { ...cv, meta };
}
