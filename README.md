# Ishah Henna

| Folder | What it is | Runs on |
| --- | --- | --- |
| `visitor application/` | The public website | http://localhost:3000 |
| `Backend/` | API + content storage (CMS) + image uploads | http://localhost:4000 |
| `admin panel/` | Admin site to edit all website content | http://localhost:3001 |

## First-time setup
In each of the three folders run `npm install`. In `Backend/`:
1. Copy `.env.example` to `.env` and set `ADMIN_PASSWORD` (8+ characters). This is your admin login.
2. `npm run seed` (creates the editable content from the website's built-in text).

## Run (three terminals)
```
cd Backend && npm run dev
cd "visitor application" && npm run dev
cd "admin panel" && npm run dev
```
Open http://localhost:3001, sign in, edit, press **Save changes**, then refresh http://localhost:3000.

## How the CMS works
- The admin panel edits one content document (contact links, hero/gallery photos, reviews, reels list, all English and Urdu text).
- Saving writes `Backend/data/content.json` (the last 30 versions are kept in `Backend/data/backups`). Uploaded images go to `Backend/uploads`.
- The website loads `GET /api/content` on start-up and shows it over its built-in defaults. If the Backend is down, the built-in content in `visitor application/src/content.js` is shown, so the site never breaks.
- "Reset all to defaults" in the admin panel restores the built-in content.

## Going live
- Host the Backend on a Node host (not Hostinger's free static plan), set `ADMIN_PASSWORD` (and `ALLOWED_ORIGINS`) there, and keep `data/` and `uploads/` on persistent storage.
- Build the website with `VITE_API_URL=https://your-backend` and the admin panel with `VITE_API_URL` / `VITE_SITE_URL` set the same way (`npm run build`).
- The search-engine preview HTML is generated from the built-in defaults at build time; visitors always see your CMS edits.
