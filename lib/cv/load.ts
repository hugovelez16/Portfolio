import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { CvSchema, type Cv } from "./schema";

const DEFAULT_PATH = "content/cv.yaml";

export function loadCv(file: string = path.join(process.cwd(), DEFAULT_PATH)): Cv {
  const label = path.relative(process.cwd(), file) || file;
  const doc = YAML.parseDocument(fs.readFileSync(file, "utf8"), { prettyErrors: true });
  if (doc.errors.length > 0) {
    const lines = doc.errors.map((e) => {
      const line = e.linePos?.[0]?.line ?? "?";
      return `[ERROR] ${label} línea ${line}: ${e.message.split("\n")[0]}`;
    });
    throw new Error(lines.join("\n"));
  }
  const result = CvSchema.safeParse(doc.toJS());
  if (!result.success) {
    const lines = result.error.issues.map(
      (i) => `[ERROR] ${label}: ${i.path.join(".")}: ${i.message}`,
    );
    throw new Error(lines.join("\n"));
  }
  return result.data;
}
