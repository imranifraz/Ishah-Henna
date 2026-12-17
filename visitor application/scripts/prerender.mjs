import { build } from "vite";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const site = (process.env.VITE_SITE_URL || "").replace(/\/$/, "");

await build({
  configFile: path.join(root, "vite.config.js"),
  build: {
    ssr: "src/entry-server.jsx",
    outDir: "dist/server",
    emptyOutDir: true,
  },
});

const { render } = await import(pathToFileURL(path.join(root, "dist/server/entry-server.js")).href);
const { content, ADDRESS, PHONE_TEL, INSTAGRAM, GOOGLE_MAPS_URL, RATING } = await import(
  pathToFileURL(path.join(root, "src/content.js")).href
);

const indexPath = path.join(root, "dist/index.html");
const shell = fs.readFileSync(indexPath, "utf8");
if (!shell.includes('<div id="root"></div>')) {
  throw new Error("Could not find the empty root in dist/index.html");
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = (p) => (site ? `${site}${p}` : p);

// ---- the four pages: English and Urdu versions of the home page and Our Story ----
const pages = [
  { lang: "en", kind: "home", route: "/", file: "index.html" },
  { lang: "en", kind: "story", route: "/our-story", file: "our-story/index.html" },
  { lang: "ur", kind: "home", route: "/ur/", file: "ur/index.html" },
  { lang: "ur", kind: "story", route: "/ur/our-story", file: "ur/our-story/index.html" },
];
const routeOf = (lang, kind) => pages.find((p) => p.lang === lang && p.kind === kind).route;

function setMeta(html, key, value) {
  const re = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*`);
  if (!re.test(html)) {
    return html.replace("</head>", `    <meta ${key.includes(":") && !key.startsWith("twitter") ? "property" : "name"}="${key}" content="${esc(value)}" />\n  </head>`);
  }
  return html.replace(re, `$1${esc(value)}`);
}

function ldScript(id, data) {
  return `    <script type="application/ld+json" id="${id}">\n${JSON.stringify(data, null, 2)}\n    </script>\n`;
}

function businessLd(page, t) {
  const home = url(routeOf(page.lang, "home"));
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    ...(site ? { "@id": `${site}/#business`, url: home } : {}),
    name: "Ishah Henna",
    description: t.seo.description,
    slogan: t.seo.slogan,
    image: url("/images/og-home.jpg"),
    logo: url("/logo-color.png"),
    telephone: PHONE_TEL,
    founder: { "@type": "Person", name: "Rubina Tasleem", jobTitle: "Founder" },
    foundingDate: "2024",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.split(",").slice(0, 3).join(",").trim(),
      addressLocality: "Pernambut",
      addressRegion: "Tamil Nadu",
      postalCode: "635810",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 12.939727, longitude: 78.7180565 },
    hasMap: GOOGLE_MAPS_URL,
    sameAs: [INSTAGRAM],
    areaServed: ["Pernambut", "Ambur"],
    knowsLanguage: ["en", "ur"],
    paymentAccepted: "Prepaid orders only (no cash on delivery)",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Henna cones",
      itemListElement: ["normal", "bridal"].map((k) => {
        const item = content.en.cones.items.find((i) => i.key === k);
        return {
          "@type": "Offer",
          itemOffered: { "@type": "Product", name: item.name, description: item.body, brand: { "@type": "Brand", name: "Ishah Henna" } },
        };
      }),
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RATING.score,
      reviewCount: String(RATING.count),
      bestRating: "5",
    },
  };
}

function storyLd(page, t) {
  const s = t.ourStory;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    ...(site ? { url: url(page.route) } : {}),
    name: s.title,
    inLanguage: page.lang,
    description: s.metaDescription,
    primaryImageOfPage: url("/images/og-story.jpg"),
    mainEntity: {
      "@type": "Person",
      name: "Rubina Tasleem",
      jobTitle: "Founder",
      worksFor: { "@type": "LocalBusiness", name: "Ishah Henna" },
    },
  };
}

function breadcrumbLd(page, t) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ishah Henna", item: url(routeOf(page.lang, "home")) },
      { "@type": "ListItem", position: 2, name: t.ourStory.title, item: url(page.route) },
    ],
  };
}

for (const page of pages) {
  const t = content[page.lang];
  const story = page.kind === "story";
  const title = story ? t.ourStory.metaTitle : t.metaTitle;
  const description = story ? t.ourStory.metaDescription : t.seo.description;
  const ogDescription = story ? t.ourStory.metaDescription : t.seo.og;
  const image = story ? "/images/og-story.jpg" : "/images/og-home.jpg";
  const imageAlt = story ? t.seo.storyImageAlt : t.seo.imageAlt;

  let html = shell.replace('<div id="root"></div>', `<div id="root">${render(page.route)}</div>`);

  // React puts a preload link in the page for every eager image; keep only the first picture, up front.
  const preloads = [...html.matchAll(/<link rel="preload" as="image" href="([^"]+)"[^>]*\/?>/g)].map((m) => m[1]);
  html = html.replace(/<link rel="preload" as="image"[^>]*\/?>\s*/g, "");
  const heroImage = preloads.find((h) => !h.includes("logo"));
  if (heroImage) {
    html = html.replace("</head>", `    <link rel="preload" as="image" href="${heroImage}" fetchpriority="high" />\n  </head>`);
  }

  // English pages skip the (large) Urdu font; the app loads it only if the visitor switches to Urdu.
  if (page.lang === "en") html = html.replace("&family=Noto+Nastaliq+Urdu:wght@400;600", "");

  // language and direction
  html = html.replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${page.lang}" dir="${t.dir}"${story ? ' data-page="story"' : ""}>`);

  html = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = setMeta(html, "description", description);
  html = setMeta(html, "og:title", title);
  html = setMeta(html, "og:description", ogDescription);
  html = setMeta(html, "og:image", url(image));
  html = setMeta(html, "og:image:alt", imageAlt);
  html = setMeta(html, "og:image:width", "1200");
  html = setMeta(html, "og:image:height", "630");
  html = setMeta(html, "og:locale", t.seo.locale);
  html = setMeta(html, "twitter:title", title);
  html = setMeta(html, "twitter:description", ogDescription);
  html = setMeta(html, "twitter:image", url(image));
  html = setMeta(html, "twitter:image:alt", imageAlt);

  // replace the placeholder business data with generated data
  html = html.replace(/\s*<script type="application\/ld\+json" id="business-json">[\s\S]*?<\/script>/, "");
  let extra = "";
  if (site) {
    extra += `    <link rel="canonical" href="${site}${page.route}" />\n`;
    extra += `    <meta property="og:url" content="${site}${page.route}" />\n`;
    extra += `    <link rel="alternate" hreflang="en" href="${site}${routeOf("en", page.kind)}" />\n`;
    extra += `    <link rel="alternate" hreflang="ur" href="${site}${routeOf("ur", page.kind)}" />\n`;
    extra += `    <link rel="alternate" hreflang="x-default" href="${site}${routeOf("en", page.kind)}" />\n`;
  }
  if (story) {
    extra += ldScript("about-json", storyLd(page, t)) + ldScript("breadcrumb-json", breadcrumbLd(page, t));
  } else {
    extra += ldScript("business-json", businessLd(page, t));
  }
  html = html.replace("</head>", `${extra}  </head>`);

  const out = path.join(root, "dist", page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

if (site) {
  const alt = (lang, kind) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${site}${routeOf(lang, kind)}" />\n`;
  const entry = (p, freq, prio) =>
    `  <url>\n    <loc>${site}${p.route}</loc>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n${alt("en", p.kind)}${alt("ur", p.kind)}  </url>\n`;
  fs.writeFileSync(
    path.join(root, "dist/sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
      pages.map((p) => entry(p, p.kind === "home" ? "weekly" : "monthly", p.kind === "home" ? (p.lang === "en" ? "1.0" : "0.8") : "0.7")).join("") +
      `</urlset>\n`
  );
  fs.writeFileSync(path.join(root, "dist/robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
}

// ---- sanity checks ----
const read = (f) => fs.readFileSync(path.join(root, "dist", f), "utf8");
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
const problems = [];
if (!strip(read("index.html")).includes("Pernambut")) problems.push("home page is missing the town");
if (!strip(read("our-story/index.html")).includes("Rubina Tasleem")) problems.push("Our Story is missing the founder");
if (!strip(read("ur/index.html")).includes("پرنمبٹ")) problems.push("Urdu home page is missing the town");
for (const p of pages) {
  const h = read(p.file);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${p.file}: expected exactly one h1`);
  if (!/<meta\s+name="description"/.test(h)) problems.push(`${p.file}: no meta description`);
  if ((h.match(/rel="preload" as="image"/g) || []).length > 1) problems.push(`${p.file}: too many image preloads`);
}
if (problems.length) throw new Error("SEO check failed:\n- " + problems.join("\n- "));

console.log(
  site
    ? `SEO prerender wrote 4 pages (English and Urdu), canonical and hreflang links, and the sitemap for ${site}`
    : "SEO prerender wrote 4 pages (English and Urdu). Set VITE_SITE_URL when you build to add canonical and hreflang links, full share-image addresses, and the sitemap."
);
