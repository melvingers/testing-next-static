import fs from "fs";
import path from "path";

export function loadSiteData() {
  const file = path.join(process.cwd(), "site.json");
  return JSON.parse(fs.readFileSync(file, "utf-8"));
}
