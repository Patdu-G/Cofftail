# Cofftail website (static, Bootstrap 5.3)

Plain HTML + CSS + vanilla JS. No build step. Built from the Figma file
https://www.figma.com/design/x9VLl5LRSxpmDipqg60nWU (Desktop 1440 / Mobile 390 pages).

**Bootstrap 5.3.9** is loaded from the jsDelivr CDN (CSS + `bootstrap.bundle.min.js`) with SRI `integrity` hashes,
verified against jsDelivr's published file hashes. `css/styles.css` loads after Bootstrap and themes it via `--bs-*` variables.

## Files
- `index.html`: Home. Yard photo opening, price list, group booking, loyalty, reviews, visit
- `menu.html`: Full menu with live search, category filter and the sample night menu
- `css/styles.css`: Tokens, Bootstrap overrides and all components. Design decisions are in `DESIGN.md`
- `js/main.js`: open/closed status (Asia/Manila), today's hours row, home header, home menu photo, toast, booking form to WhatsApp, menu search/filter
- `assets/logo.png`: logo (224 px, low-res, cropped from a Facebook screenshot)
- `assets/logo-132.webp`: small copy of the logo for the header

## Bootstrap components used
Grid, utilities, `nav-pills` (menu filter), `btn` (`.btn-solid`, `.btn-line`), `badge`, `table`, `list-group`, form controls + validation, `toast`.

## Open locally
Serve the folder (the CDN files need internet):

    python -m http.server 8000
    # then open http://localhost:8000

## Deploy
Upload the whole folder to any static host (Netlify drop, GitHub Pages, Cloudflare Pages, cPanel `public_html`).
After choosing a domain, set absolute URLs for `og:image` and the JSON-LD `image`, and add `<link rel="canonical">` and `og:url`.
The `?v=` query strings on `styles.css` / `main.js` are cache-busters: bump them when you change those files.

## Hours
Keep these in sync: `HOURS` in `js/main.js`, the hours table in `index.html`, and the `openingHoursSpecification` JSON-LD.

## Sample content to replace
Everything invented for the demo is marked in the HTML with a `data-sample` attribute and an
`<!-- SAMPLE: replace with owner content -->` comment. Search for `data-sample` / `SAMPLE:`.

- **Photos** (`data-sample="photo"`): free-license Unsplash stock photos hotlinked from `images.unsplash.com`
  (home price list, the yard, every menu-page thumbnail).
  They are NOT photos of Cofftail. Replace with the owner's own photos (ideally saved into `assets/`).
- **Prices** (`data-sample="price"`): every ₱ price on both pages. A "Sample prices" note is shown on both pages.
- **Menu items** (`data-sample="item"`, labelled "Sample item"): Spanish Latte, Caramel Macchiato, Americano,
  Strawberry Matcha, Hot Matcha, Chocolate, Carbonara, Tuna Pesto Pasta, Clubhouse Sandwich, Chicken Wings,
  Tapsilog, Chicken Teriyaki Rice. Verified items (sea salt latte, hot latte, iced coffee, matcha, buldak, loaded nacho fries,
  fries, nachos, chicken / fish rice meals) keep their names but have sample prices and descriptions.
- **Night menu / cocktails** (`data-sample="section"` in `menu.html`): Espresso Martini, Irish Coffee, Kahlúa Latte and two mocktails.
  Cocktails are NOT verified, so the section and its filter button are hidden inside `<template>` tags. Once Cofftail confirms, remove both `<template>` wrappers to show them.
- **Loyalty**: the demo sign-up form was removed in Dec 2026 because it saved nothing. The page says to scan the QR at the counter; confirm the exact rules.
- **Booking inquiry form** (`data-sample="form"`): opens WhatsApp (`wa.me/639954433201`) with a prefilled message; no backend.
  Booking rules (deposits, minimum spend) are still TBC.

## Other placeholders (TBC)
- Owner story (not on the site yet), live-music schedule, exact loyalty rules, booking rules (deposits, minimum spend)
- Instagram handle (not on the site until confirmed), landmark directions and holiday hours (Visit)
- Reviewer-name permission (names are shortened to first name + initial)
- Hi-res logo (SVG or 512 px+ PNG), domain / canonical URL

## Verified data used
Address, plus code, coordinates, phone/WhatsApp, email, Facebook/TikTok/Threads, hours (Google Maps, Dec 2026),
Google rating 5.0 (59 reviews), Facebook 100% recommend (10 reviews), E-Loyalty (Dec 2026, 11 stamps = free drink),
amenities, three short review quotes, price range ₱1–500 (JSON-LD only).
