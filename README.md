# Ishah Henna website

React + Vite single-page parallax site. Run with `npm run dev`, build with `npm run build`.

All text, phone number, address, reviews and reels live in `src/content.js`.
Photos live in `public/images`.

## Instagram reels

The Reels section reads `REEL_CODES` in `src/content.js` (the code is the part after `/reel/` in a reel's URL).
Add a new reel by putting its code at the top of the list.

### Fully automatic (no setup)
The site loads the latest reels of @ishahhenna by itself, with no key needed:
- `npm run dev` / Vercel: `/api/reels` (`api/reels.js`) reads Instagram's public profile embed.
- Hostinger / PHP hosting: `public/api/reels.php` is copied into `dist/api/` on build and does the same.
- Optional extras for more reliability: env `IG_ACCESS_TOKEN` (official token) or `REELS_FEED_URL` (Behold feed).

Only the newest ~6 reels are available this way. If Instagram changes its embed or blocks the request,
the `REEL_CODES` list in `src/content.js` is shown instead.

## Live Google reviews

The reviews strip scrolls continuously. It shows the reviews in `src/content.js` by default, and switches to live
Google reviews when the site is hosted with the serverless function in `api/reviews.js` (Vercel works as-is).
Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` as environment variables on the host. Google returns at most
5 reviews per request, so the strip shows the latest/most relevant 5 (only 4-5 star reviews are shown).
