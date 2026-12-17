import { fetchGoogleReviews } from "./googleReviews.mjs";

export default async function handler(_req, res) {
  try {
    const data = await fetchGoogleReviews();
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json(data);
  } catch {
    res.status(502).json({ error: "Could not load reviews" });
  }
}
