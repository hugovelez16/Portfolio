// Imprime /cv/es/ y /cv/en/ de out/ a PDF con Chromium (Playwright).
// Se ejecuta después de `next build` (ver script "build" de package.json).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { loadCv } from "../lib/cv/load";
import { assertMaxPages } from "./lib/pdf-checks";
import { startStaticServer } from "./lib/static-server";

const OUT = path.join(process.cwd(), "out");
const MAX_PAGES = 2;
const TARGETS = [
  { lang: "es", file: "CV_Hugo_Velez.pdf" },
  { lang: "en", file: "CV_Hugo_Velez_EN.pdf" },
] as const;

// En entornos sin navegador (p. ej. el build de Amplify) lo descarga y reintenta.
// En CI y en Docker ya viene en la imagen de Playwright, así que no se ejecuta.
async function launchBrowser() {
  try {
    return await chromium.launch();
  } catch (err) {
    if (!(err instanceof Error) || !err.message.includes("Executable doesn't exist")) throw err;
    console.warn("[WARNING] Chromium no está instalado: ejecutando `playwright install chromium`");
    execFileSync("npx", ["playwright", "install", "chromium"], { stdio: "inherit" });
    return await chromium.launch();
  }
}

async function main() {
  const cv = loadCv();
  if (!fs.existsSync(path.join(OUT, "cv"))) {
    throw new Error("[ERROR] out/cv no existe: ejecuta antes `next build`");
  }
  fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });

  const server = await startStaticServer(OUT);
  const browser = await launchBrowser();
  try {
    for (const { lang, file } of TARGETS) {
      const page = await browser.newPage();
      await page.goto(`${server.url}/cv/${lang}/`, { waitUntil: "networkidle" });
      await page.waitForSelector("[data-cv-ready]");
      await page.evaluate(() => document.fonts.ready);
      const text = (await page.textContent("body")) ?? "";
      if (!text.includes(cv.meta.name)) {
        throw new Error(`[ERROR] /cv/${lang}/ no contiene "${cv.meta.name}"`);
      }
      const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
      const pages = await assertMaxPages(pdf, MAX_PAGES, `CV ${lang.toUpperCase()}`);
      fs.writeFileSync(path.join(OUT, "assets", file), pdf);
      console.log(`OK out/assets/${file} (${pages} páginas)`);
      await page.close();
    }
  } finally {
    await browser.close();
    await server.close();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
