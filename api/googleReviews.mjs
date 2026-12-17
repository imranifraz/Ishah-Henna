const FEATURE_ID = "0x3bad75d2a4adac31:0xd7c6f0e4c97d4ad5";

function asString(value) {
  return typeof value === "string" && value.trim() ? value.trim() : "";
}

function cleanText(value) {
  return asString(value)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function parseReview(review) {
  const author = Array.isArray(review?.[3]) ? review[3] : [];
  const time = Array.isArray(review?.[2]) ? review[2] : [];
  const name = asString(author[0]);
  const rating = typeof review?.[1] === "number" ? review[1] : 0;
  const text = cleanText(review?.[27]) || cleanText(review?.[28]);
  const url = asString(review?.[12]);
  if (!name || rating < 1) return null;
  return {
    name,
    text,
    rating,
    when: asString(time[0]),
    url: url.startsWith("https://www.google.com/") ? url : "",
  };
}

function payload(pageToken = "") {
  const page = pageToken
    ? [null, 2, null, null, null, null, null, null, null, null, null, [FEATURE_ID], null, null, null, null, null, null, null, pageToken]
    : [null, 2, null, null, null, null, null, null, null, 20, null, [FEATURE_ID]];
  return [null, [null, null, null, null, null, null, null, null, null, page]];
}

async function fetchPage(pageToken = "") {
  const url = `https://www.google.com/httpservice/web/PrivateLocalSearchUiDataService/GetLocalBoqProxy?msc=gwsrpc&reqpld=${encodeURIComponent(JSON.stringify(payload(pageToken)))}`;
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      Referer: "https://www.google.com/",
      "Accept-Language": "en",
    },
  });
  if (!response.ok) throw new Error(`Google reviews request failed (${response.status})`);
  const body = await response.text();
  const json = body.includes(")]}'") ? body.split(")]}'")[1] : body;
  const data = JSON.parse(json);
  const node = data?.[1]?.[10];
  return {
    reviews: Array.isArray(node?.[2]) ? node[2] : [],
    nextToken: typeof node?.[6] === "string" ? node[6] : "",
  };
}

export async function fetchGoogleReviews() {
  const raw = [];
  let pageToken = "";
  for (let page = 0; page < 5; page++) {
    const result = await fetchPage(pageToken);
    raw.push(...result.reviews);
    if (!result.nextToken || result.nextToken === pageToken) break;
    pageToken = result.nextToken;
  }

  const reviews = raw.map(parseReview).filter(Boolean);
  const unique = [...new Map(reviews.map((review) => [`${review.name}|${review.text}|${review.when}`, review])).values()];
  const written = unique.filter((review) => review.text);
  const rating = unique.length
    ? Math.round((unique.reduce((sum, review) => sum + review.rating, 0) / unique.length) * 10) / 10
    : 0;

  return { rating, count: written.length, reviews: written };
}
