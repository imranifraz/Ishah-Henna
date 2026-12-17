import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fetchGoogleReviews } from "./api/googleReviews.mjs";
import { fetchInstagramReels } from "./api/instagramReels.mjs";

function reviewsApi() {
  const attach = (middlewares) => {
    middlewares.use("/api/reels", async (_req, res) => {
      res.setHeader("Content-Type", "application/json");
      try {
        res.setHeader("Cache-Control", "public, max-age=1800");
        res.end(JSON.stringify(await fetchInstagramReels()));
      } catch {
        res.statusCode = 502;
        res.end(JSON.stringify({ error: "Could not load reels" }));
      }
    });
    middlewares.use("/api/reviews", async (_req, res) => {
      try {
        const data = await fetchGoogleReviews();
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "public, max-age=3600");
        res.end(JSON.stringify(data));
      } catch {
        res.statusCode = 502;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Could not load reviews" }));
      }
    });
  };

  return {
    name: "ishah-google-reviews",
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), reviewsApi()],
  css: { postcss: { plugins: [] } },
  server: { port: 3000 },
});
