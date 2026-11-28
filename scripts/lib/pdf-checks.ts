import { PDFDocument } from "pdf-lib";

// Devuelve el número de páginas; lanza si supera el máximo.
export async function assertMaxPages(pdf: Uint8Array, max: number, label: string): Promise<number> {
  const pages = (await PDFDocument.load(pdf)).getPageCount();
  if (pages > max) {
    throw new Error(`[ERROR] ${label}: ${pages} páginas (máximo ${max})`);
  }
  return pages;
}
