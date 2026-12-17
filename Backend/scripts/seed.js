// Creates data/content.json (and data/content.default.json) from the website's built-in content.
// Run:  npm run seed          (add --force to overwrite existing saved content)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(here, "..", "data");
const source = path.join(here, "..", "..", "visitor application", "src", "content.js");
const m = await import(pathToFileURL(source).href);

const doc = {
  settings: {
    PHONE_DISPLAY: m.PHONE_DISPLAY, PHONE_TEL: m.PHONE_TEL, WA_NUMBER: m.WA_NUMBER,
    INSTAGRAM: m.INSTAGRAM, YOUTUBE: m.YOUTUBE, FACEBOOK: m.FACEBOOK,
    GOOGLE_MAPS_URL: m.GOOGLE_MAPS_URL, MAP_EMBED: m.MAP_EMBED, ADDRESS: m.ADDRESS, RATING: m.RATING,
  },
  images: m.siteImages,
  heroPhotos: m.heroPhotos,
  galleryPhotos: m.galleryPhotos,
  reviews: m.reviews,
  reelCodes: m.REEL_CODES,
  content: m.content,
};

fs.mkdirSync(dataDir, { recursive: true });
const json = JSON.stringify(doc, null, 2);
fs.writeFileSync(path.join(dataDir, "content.default.json"), json);
const live = path.join(dataDir, "content.json");
if (!fs.existsSync(live) || process.argv.includes("--force")) {
  fs.writeFileSync(live, json);
  console.log("Seeded data/content.json");
} else {
  console.log("data/content.json already exists (use --force to overwrite). Updated content.default.json only.");
}
