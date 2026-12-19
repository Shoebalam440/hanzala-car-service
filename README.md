# Hanzala Car Service Point – Website

Premium dark single-page website for Hanzala Car Service Point, Nagpur.

## Stack
React 18, Vite 5, TypeScript, Tailwind CSS 3, Lucide React. Fonts: Manrope + DM Sans (Google Fonts).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Images
Photos live in `public/images/<slot>.webp` (slot list in `public/images/README.md`).
Until you add them, each slot shows a dark branded placeholder. Download free photos from
Unsplash or Pexels, convert to WebP (e.g. squoosh.app), name them to match the slots, and record each
in `ATTRIBUTION.md`. Label them as stock; never as photos of the actual workshop.

## Logo
`public/logo/` holds the original logo (unaltered pixels, cropped) and the extracted emblem.
Favicons are in `public/favicon/`. The nav name is real HTML text.

## Content you can edit
- `src/data/site.ts` – phone, WhatsApp, map link, services, brands, gallery.
- `src/sections/Reviews.tsx` – add real Google reviews to the `REVIEWS` array (name, rating, text).
  Left empty on purpose: reviews could not be verified automatically.

## Booking form
Validates all fields (10-digit Indian mobile, future date), builds the WhatsApp message and opens
`https://wa.me/919021970032?text=…` in a new tab. The customer must press Send; nothing is auto-sent or confirmed.

## Deploy on Vercel
1. Push this folder to GitHub.
2. vercel.com → Add New → Project → import the repo.
3. Framework: Vite · Build command `npm run build` · Output directory `dist` (already in `vercel.json`).
4. Deploy.
