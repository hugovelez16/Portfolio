import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { loadCv } from "../load";
import { CvSchema } from "../schema";
import { visible, webText } from "../localize";

const fx = (f: string) => path.join(__dirname, "fixtures", f);

test("loadCv parses a valid file", () => {
  assert.equal(loadCv(fx("valid.yaml")).meta.name, "Hugo Vélez Gutiérrez");
});

test("loadCv reports the path of a missing translation", () => {
  assert.throws(() => loadCv(fx("missing-en.yaml")), /experience\.0\.bullets\.0\.en/);
});

test("loadCv reports the line of a YAML syntax error", () => {
  assert.throws(() => loadCv(fx("broken.yaml")), /línea/);
});

test("visible filters by target", () => {
  assert.equal(visible([{ show: ["web"] as const }, { show: ["cv", "web"] as const }].map((x) => ({ show: [...x.show] })), "cv").length, 1);
});

test("webText falls back to joined bullets", () => {
  assert.equal(webText({ bullets: [{ es: "a", en: "A" }, { es: "b", en: "B" }] }, "en"), "A B");
  assert.equal(webText({ web: { es: "w", en: "W" }, bullets: [] }, "es"), "w");
});

test("schema rejects empty or unknown show targets", () => {
  const skill = (show: unknown) => CvSchema.shape.skills.element.safeParse({ id: "x", label: { es: "a", en: "a" }, items: [], show });
  assert.equal(skill([]).success, false);
  assert.equal(skill(["print"]).success, false);
  assert.equal(skill(["web"]).success, true);
});

test("languages accept an optional short web label", () => {
  const lang = CvSchema.shape.languages.element.safeParse({
    name: { es: "Inglés", en: "English" },
    level: { es: "B2", en: "B2" },
    web: { es: "Inglés (B2)", en: "English (B2)" },
    show: ["web"],
  });
  assert.equal(lang.success, true);
  assert.deepEqual((lang.data as { web?: unknown }).web, { es: "Inglés (B2)", en: "English (B2)" });
});

test("toWebCv preserves contact fields for the web dialog and whatsappUrl formats digits", async () => {
  const { toWebCv, whatsappUrl } = await import("../localize");
  const web = toWebCv(loadCv(fx("valid.yaml")));
  assert.equal(typeof web.meta.email, "string");
  assert.equal(typeof web.meta.phone, "string");
  assert.equal(whatsappUrl("+34 685 71 01 17"), "https://wa.me/34685710117");
});

test("schema rejects a web item with neither web text nor bullets", () => {
  const job = (extra: object) =>
    CvSchema.shape.experience.element.safeParse({
      id: "x", title: { es: "a", en: "a" }, company: "c", dates: { es: "d", en: "d" }, bullets: [], show: ["web"], ...extra,
    });
  assert.equal(job({}).success, false);
  assert.equal(job({ web: { es: "w", en: "w" } }).success, true);
  assert.equal(job({ web: { es: "w", en: "w" }, show: ["cv"] }).success, false);
});

test("splitExperience separates compact entries keeping order", async () => {
  const { splitExperience } = await import("../localize");
  const { main, compact } = splitExperience([{ id: "a" }, { id: "b", compact: true }, { id: "c" }]);
  assert.deepEqual(main.map((x) => x.id), ["a", "c"]);
  assert.deepEqual(compact.map((x) => x.id), ["b"]);
});

test("schema accepts compact experience", () => {
  const r = CvSchema.shape.experience.element.safeParse({
    id: "x", title: { es: "a", en: "a" }, company: "c", dates: { es: "d", en: "d" },
    bullets: [{ es: "b", en: "b" }], compact: true, show: ["cv"],
  });
  assert.equal(r.success, true);
  assert.equal((r.data as { compact?: boolean }).compact, true);
});
