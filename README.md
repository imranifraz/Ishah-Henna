# Ishah Henna website

React + Vite single-page parallax site. Run with `npm run dev`, build with `npm run build`.

All text, phone number, address, reviews and reels live in `src/content.js`.
Photos live in `public/images`.

## Instagram reels

The Reels section reads `REEL_CODES` in `src/content.js` (the code is the part after `/reel/` in a reel's URL).
Add a new reel by putting its code at the top of the list.

### Fully automatic (recommended)
The site calls `/api/reels` (`api/reels.js`), which reads the latest reels from @ishahhenna. Set ONE of these
environment variables in your hosting (e.g. Vercel > Settings > Environment Variables), then redeploy:
- `IG_ACCESS_TOKEN`: official Instagram long-lived access token (account must be Business/Creator), or
- `REELS_FEED_URL`: JSON feed URL from a free https://behold.so feed connected to @ishahhenna.

New reels then appear on the website automatically. Until one is set, the `REEL_CODES` list is shown.

## Live Google reviews

The reviews strip scrolls continuously. It shows the reviews in `src/content.js` by default, and switches to live
Google reviews when the site is hosted with the serverless function in `api/reviews.js` (Vercel works as-is).
Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` as environment variables on the host. Google returns at most
5 reviews per request, so the strip shows the latest/most relevant 5 (only 4-5 star reviews are shown).
