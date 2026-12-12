import { test } from "node:test";
import assert from "node:assert/strict";
import { es } from "../es";
import { en } from "../en";

test("agents page has the same structure in es and en", () => {
  assert.equal(es.agents.stats.length, en.agents.stats.length);
  assert.equal(es.agents.rules.items.length, en.agents.rules.items.length);
  assert.equal(es.agents.lifecycle.steps.length, en.agents.lifecycle.steps.length);
  assert.equal(es.agents.delegation.items.length, en.agents.delegation.items.length);
  assert.equal(es.agents.autonomy.allowed.length, en.agents.autonomy.allowed.length);
  assert.equal(es.agents.autonomy.reserved.length, en.agents.autonomy.reserved.length);
  assert.equal(es.agents.safeguards.items.length, en.agents.safeguards.items.length);
  assert.equal(es.agents.worktrees.items.length, en.agents.worktrees.items.length);
  assert.equal(es.agents.limits.items.length, en.agents.limits.items.length);
});

test("agents page keeps skill names and models identical across languages", () => {
  assert.deepEqual(
    es.agents.lifecycle.steps.map((s) => s.name.startsWith("/") ? s.name : ""),
    en.agents.lifecycle.steps.map((s) => s.name.startsWith("/") ? s.name : ""),
  );
  assert.deepEqual(
    es.agents.delegation.items.map((i) => i.model),
    en.agents.delegation.items.map((i) => i.model),
  );
});

test("agents page has no empty text", () => {
  for (const dict of [es.agents, en.agents]) {
    assert.ok(dict.title && dict.subtitle && dict.projectLink);
    for (const s of dict.stats) assert.ok(s.value && s.label);
    for (const s of dict.lifecycle.steps) assert.ok(s.name && s.desc);
    for (const i of dict.delegation.items) assert.ok(i.name && i.model && i.desc);
  }
});

test("vesotel page links to the agents page and keeps stats in sync", () => {
  assert.ok(es.vesotel.agentsLink && en.vesotel.agentsLink);
  assert.equal(es.vesotel.stats.length, en.vesotel.stats.length);
});
