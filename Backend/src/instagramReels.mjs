// Fetches the latest reels from the @ishahhenna Instagram account.
// Works with no setup (reads the public profile embed). For more reliability, optionally set ONE of:
//   IG_ACCESS_TOKEN  - Instagram long-lived access token (free, official)
//   REELS_FEED_URL   - Behold.so JSON feed URL (no-code alternative)
const LIMIT = 12;

function fromGraph(json) {
  return (json.data || [])
    .filter((p) => p.media_product_type === "REELS" || p.media_type === "VIDEO")
    .map((p) => ({ id: p.id, permalink: p.permalink, thumb: p.thumbnail_url || null }));
}

function fromBehold(json) {
  const posts = json.posts || json.data || (Array.isArray(json) ? json : []);
  return posts
    .filter((p) => /VIDEO|REEL/i.test(String(p.mediaType || p.media_type || "")))
    .map((p) => ({
      id: p.id,
      permalink: p.permalink,
      thumb: p.thumbnailUrl || p.sizes?.medium?.mediaUrl || p.thumbnail_url || null,
    }));
}

// No key needed: Instagram's public profile embed lists the account's latest posts.
async function fromEmbed() {
  const r = await fetch("https://www.instagram.com/ishahhenna/embed/", {
    headers: { "User-Agent": "Mozilla/5.0 Chrome/131" },
  });
  if (!r.ok) throw new Error(`Embed request failed (${r.status})`);
  const html = await r.text();
  const out = [];
  const re = /shortcode_media\\":\{\\"__typename\\":\\"(\w+)\\".{0,400}?\\"shortcode\\":\\"([\w-]+)\\"/g;
  for (const m of html.matchAll(re)) {
    if (m[1] === "GraphVideo")
      out.push({ id: m[2], permalink: `https://www.instagram.com/reel/${m[2]}/`, thumb: null });
  }
  if (!out.length) throw new Error("No reels found in embed");
  return out;
}

export async function fetchInstagramReels() {
  const token = process.env.IG_ACCESS_TOKEN;
  const feed = process.env.REELS_FEED_URL;
  let items = [];
  if (token) {
    const url = `https://graph.instagram.com/me/media?fields=id,media_type,media_product_type,permalink,thumbnail_url&limit=50&access_token=${encodeURIComponent(token)}`;
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Instagram request failed (${r.status})`);
    items = fromGraph(await r.json());
  } else if (feed) {
    const r = await fetch(feed);
    if (!r.ok) throw new Error(`Feed request failed (${r.status})`);
    items = fromBehold(await r.json());
  } else {
    items = await fromEmbed();
  }
  return { reels: items.filter((i) => i.permalink).slice(0, LIMIT) };
}
