import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { loadCv } from "../../lib/cv/load";
import { buildLinkedinGuide, LINKEDIN_LIMITS } from "../lib/linkedin";

const fixture = () => loadCv(path.join(__dirname, "../../lib/cv/__tests__/fixtures/valid.yaml"));

test("guide includes both headlines", () => {
  const { markdown } = buildLinkedinGuide(fixture());
  assert.match(markdown, /## Perfil principal \(ES\)/);
  assert.match(markdown, /## Perfil secundario \(EN\)/);
  assert.ok(markdown.includes("Titular"));
  assert.ok(markdown.includes("Headline"));
});

test("guide omits items not shown on linkedin", () => {
  const cv = fixture();
  // El proyecto 'lab' del fixture tiene show: [web, cv]
  const { markdown } = buildLinkedinGuide(cv);
  assert.equal(markdown.includes("Montado"), false);
  assert.equal(markdown.includes("Hice cosas"), true);
});

test("guide warns when the headline exceeds the LinkedIn limit", () => {
  const cv = fixture();
  cv.headline.es = "x".repeat(LINKEDIN_LIMITS.headline + 1);
  const { warnings } = buildLinkedinGuide(cv);
  assert.ok(warnings.some((w) => w.includes("[WARNING] es headline: 221/220")), warnings.join("\n"));
});

test("guide has no warnings within limits", () => {
  assert.deepEqual(buildLinkedinGuide(fixture()).warnings, []);
});
