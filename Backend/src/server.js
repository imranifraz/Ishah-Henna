import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import multer from "multer";
import { makeAuth } from "./auth.js";
import { readContent, writeContent, resetContent, validate, hasDefault } from "./store.js";
import { fetchGoogleReviews } from "./googleReviews.mjs";
import { fetchInstagramReels } from "./instagramReels.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");

// Tiny .env loader (no extra dependency).
const envFile = path.join(root, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/.exec(line);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const PORT = Number(process.env.PORT) || 4000;
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!PASSWORD || PASSWORD.length < 8) {
  console.error("ADMIN_PASSWORD is missing or shorter than 8 characters. Copy .env.example to .env and set one.");
  process.exit(1);
}
const SECRET = process.env.TOKEN_SECRET || crypto.createHash("sha256").update("ishah:" + PASSWORD).digest("hex");
const auth = makeAuth({ password: PASSWORD, secret: SECRET });

if (!hasDefault()) {
  console.error("No content found. Run  npm run seed  first.");
  process.exit(1);
}

const uploadsDir = path.join(root, "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });
const EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif", "image/avif": ".avif" };
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadsDir,
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${EXT[file.mimetype]}`),
  }),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => cb(EXT[file.mimetype] ? null : new Error("Only JPG, PNG, WebP, GIF or AVIF images"), !!EXT[file.mimetype]),
});

const app = express();
app.set("trust proxy", 1);
const origins = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
app.use(cors({ origin: origins.length ? origins : true })); // auth uses a Bearer token, not cookies
app.use(express.json({ limit: "5mb" }));
app.use("/uploads", express.static(uploadsDir, { maxAge: "7d", index: false, setHeaders: (r) => r.setHeader("X-Content-Type-Options", "nosniff") }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// ---- Public: what the website reads ----
app.get("/api/content", (_req, res) => {
  res.setHeader("Cache-Control", "no-cache");
  res.json(readContent());
});
app.get("/api/reviews", async (_req, res) => {
  try {
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.json(await fetchGoogleReviews());
  } catch {
    res.status(502).json({ error: "Could not load reviews" });
  }
});
app.get("/api/reels", async (_req, res) => {
  try {
    res.setHeader("Cache-Control", "public, max-age=1800");
    res.json(await fetchInstagramReels());
  } catch {
    res.status(502).json({ error: "Could not load reels" });
  }
});

// ---- Admin ----
app.post("/api/auth/login", (req, res) => auth.login(req, res));
app.get("/api/auth/check", auth.require, (_req, res) => res.json({ ok: true }));

app.put("/api/content", auth.require, (req, res) => {
  const problem = validate(req.body);
  if (problem) return res.status(400).json({ error: problem });
  writeContent(req.body);
  res.json({ ok: true, savedAt: new Date().toISOString() });
});
app.post("/api/content/reset", auth.require, (_req, res) => {
  resetContent();
  res.json(readContent());
});
app.post("/api/upload", auth.require, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: "No file received" });
    res.json({ url: `/uploads/${req.file.filename}` });
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => console.log(`Ishah Henna backend running on http://localhost:${PORT}`));
