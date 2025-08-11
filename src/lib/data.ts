import fs from "node:fs";
import path from "node:path";
import { SiteSchema, type Site } from "@/lib/schema";

export function loadSiteData(): Site {
  const dataPath = path.join(process.cwd(), "data", "site.json");
  const raw = fs.readFileSync(dataPath, "utf-8");
  const json = JSON.parse(raw);
  const parsed = SiteSchema.safeParse(json);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid site.json: ${message}`);
  }
  return parsed.data;
}
