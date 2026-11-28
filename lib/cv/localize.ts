import type { L, Lang, Target } from "./schema";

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
