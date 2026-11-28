import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCv } from "../load";
import { visible } from "../localize";

const cv = loadCv();

test("content/cv.yaml is valid", () => {
  assert.equal(cv.meta.name, "Hugo Vélez Gutiérrez");
});

test("every CV experience and project has at least one bullet", () => {
  for (const item of [...visible(cv.experience, "cv"), ...visible(cv.projects, "cv")]) {
    assert.ok(item.bullets.length > 0, item.id);
  }
});

test("web shows the current sections in order", () => {
  const exp = visible(cv.experience, "web");
  assert.equal(exp.length, 4);
  assert.equal(exp[0].id, "civica");
  assert.deepEqual(visible(cv.projects, "web").map((p) => p.id), ["pisos", "vesotel", "server"]);
  assert.equal(visible(cv.certifications, "web").length, 2);
  assert.ok(visible(cv.education, "web").length >= 1);
});

test("skills are unified across web and cv", () => {
  assert.deepEqual(cv.skills.map((s) => s.id), ["networking", "devops", "development", "ai"]);
  for (const s of cv.skills) assert.ok(s.show.includes("web") && s.show.includes("cv"), s.id);
});

test("old jobs are compact in the CV", () => {
  for (const id of ["ramilux", "querkus-ski", "querkus-coordinator"]) {
    assert.equal(cv.experience.find((e) => e.id === id)?.compact, true, id);
  }
});

test("no unverified or beta-only data", () => {
  assert.doesNotMatch(JSON.stringify(cv), /Recibos|Receipts/);
});

test("known typo is fixed", () => {
  assert.doesNotMatch(JSON.stringify(cv), /(^|[^C])onfiguración/);
});

test("pisos project links to its internal detail page", () => {
  assert.equal(cv.projects.find((p) => p.id === "pisos")?.href, "/proyectos/pisos");
});
