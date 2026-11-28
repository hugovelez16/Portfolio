import { test } from "node:test";
import assert from "node:assert/strict";
import { isExternal } from "../localize";

test("isExternal detects absolute http(s) links", () => {
  assert.equal(isExternal("https://pisos.vesotel.com"), true);
  assert.equal(isExternal("http://example.com"), true);
  assert.equal(isExternal("/proyectos/server"), false);
});
