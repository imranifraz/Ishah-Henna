import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.join(here, "..", "data");
const LIVE = path.join(DATA_DIR, "content.json");
const DEFAULT = path.join(DATA_DIR, "content.default.json");
const BACKUPS = path.join(DATA_DIR, "backups");
const KEEP_BACKUPS = 30;

const readJson = (f) => JSON.parse(fs.readFileSync(f, "utf8"));

export function readContent() {
  return readJson(fs.existsSync(LIVE) ? LIVE : DEFAULT);
}

export function hasDefault() {
  return fs.existsSync(DEFAULT);
}

export function validate(doc) {
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  if (!isObj(doc)) return "Content must be an object";
  if (!isObj(doc.settings)) return "settings is missing";
  if (!isObj(doc.content?.en) || !isObj(doc.content?.ur)) return "content.en and content.ur are required";
  for (const k of ["heroPhotos", "galleryPhotos", "reviews", "reelCodes"]) {
    if (!Array.isArray(doc[k])) return `${k} must be a list`;
  }
  return null;
}

export function writeContent(doc) {
  fs.mkdirSync(BACKUPS, { recursive: true });
  if (fs.existsSync(LIVE)) {
    fs.copyFileSync(LIVE, path.join(BACKUPS, `content-${new Date().toISOString().replace(/[:.]/g, "-")}.json`));
    const old = fs.readdirSync(BACKUPS).filter((f) => f.endsWith(".json")).sort();
    for (const f of old.slice(0, Math.max(0, old.length - KEEP_BACKUPS))) fs.unlinkSync(path.join(BACKUPS, f));
  }
  const tmp = LIVE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(doc, null, 2));
  fs.renameSync(tmp, LIVE);
}

export function resetContent() {
  if (!fs.existsSync(DEFAULT)) throw new Error("No default content available");
  writeContent(readJson(DEFAULT));
}
