import { test } from "node:test";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { assertMaxPages } from "../lib/pdf-checks";

async function pdfWithPages(n: number): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < n; i++) doc.addPage();
  return doc.save();
}

test("assertMaxPages rejects a PDF longer than the limit", async () => {
  await assert.rejects(assertMaxPages(await pdfWithPages(3), 2, "CV ES"), /CV ES: 3 páginas \(máximo 2\)/);
});

test("assertMaxPages accepts a PDF within the limit", async () => {
  assert.equal(await assertMaxPages(await pdfWithPages(2), 2, "CV ES"), 2);
});
