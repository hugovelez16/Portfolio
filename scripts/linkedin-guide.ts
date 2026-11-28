// Genera linkedin.md (no versionado) con los textos listos para copiar en LinkedIn.
import fs from "node:fs";
import { loadCv } from "../lib/cv/load";
import { buildLinkedinGuide } from "./lib/linkedin";

try {
  const { markdown, warnings } = buildLinkedinGuide(loadCv());
  fs.writeFileSync("linkedin.md", markdown);
  warnings.forEach((w) => console.warn(w));
  console.log("OK linkedin.md");
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
