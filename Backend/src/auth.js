import crypto from "node:crypto";

const TTL_MS = 12 * 60 * 60 * 1000;
const b64 = (b) => Buffer.from(b).toString("base64url");

export function makeAuth({ password, secret }) {
  const sign = (data) => crypto.createHmac("sha256", secret).update(data).digest("base64url");
  const same = (a, b) => {
    const x = crypto.createHash("sha256").update(String(a)).digest();
    const y = crypto.createHash("sha256").update(String(b)).digest();
    return crypto.timingSafeEqual(x, y);
  };

  const attempts = new Map(); // ip -> { n, reset }
  function limited(ip) {
    const now = Date.now();
    const a = attempts.get(ip);
    if (!a || a.reset < now) return false;
    return a.n >= 8;
  }
  function fail(ip) {
    const now = Date.now();
    const a = attempts.get(ip);
    if (!a || a.reset < now) attempts.set(ip, { n: 1, reset: now + 15 * 60 * 1000 });
    else a.n++;
  }

  return {
    login(req, res) {
      const ip = req.ip;
      if (limited(ip)) return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
      if (!same(req.body?.password ?? "", password)) {
        fail(ip);
        return res.status(401).json({ error: "Wrong password" });
      }
      attempts.delete(ip);
      const payload = b64(JSON.stringify({ exp: Date.now() + TTL_MS }));
      res.json({ token: `${payload}.${sign(payload)}`, expiresIn: TTL_MS });
    },
    require(req, res, next) {
      const m = /^Bearer (.+)\.(.+)$/.exec(req.headers.authorization || "");
      if (!m || !same(sign(m[1]), m[2])) return res.status(401).json({ error: "Please log in" });
      try {
        if (JSON.parse(Buffer.from(m[1], "base64url").toString()).exp < Date.now()) throw 0;
      } catch {
        return res.status(401).json({ error: "Session expired. Please log in again." });
      }
      next();
    },
  };
}
