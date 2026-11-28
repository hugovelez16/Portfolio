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

test("web shows the migrated sections", () => {
  assert.equal(visible(cv.experience, "web").length, 3);
  assert.equal(visible(cv.projects, "web").length, 2);
  assert.equal(visible(cv.certifications, "web").length, 2);
  assert.ok(visible(cv.education, "web").length >= 1);
});

test("known typo is fixed", () => {
  assert.doesNotMatch(JSON.stringify(cv), /(^|[^C])onfiguración/);
});
