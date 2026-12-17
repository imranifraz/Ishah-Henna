# Ishah Henna website

React + Vite single-page parallax site. Run with `npm run dev`, build with `npm run build`.

All text, phone number, address, reviews and reels live in `src/content.js`.
Photos live in `public/images`.

## Instagram reels

The Reels section reads `REEL_CODES` in `src/content.js` (the code is the part after `/reel/` in a reel's URL).
Add a new reel by putting its code at the top of the list.

### Fully automatic (recommended)
1. Create a free feed at https://behold.so and connect @ishahhenna (needs the Instagram account to be a
   Business/Creator account).
2. Copy the feed's JSON URL into `REELS_FEED_URL` in `src/content.js`.
3. New reels then appear on the website automatically; no code change needed.

## Live Google reviews

The reviews strip scrolls continuously. It shows the reviews in `src/content.js` by default, and switches to live
Google reviews when the site is hosted with the serverless function in `api/reviews.js` (Vercel works as-is).
Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` as environment variables on the host. Google returns at most
5 reviews per request, so the strip shows the latest/most relevant 5 (only 4-5 star reviews are shown).
