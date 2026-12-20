# Cofftail website (static, Bootstrap 5.3)

Plain HTML + CSS + vanilla JS. No build step. Built from the Figma file
https://www.figma.com/design/x9VLl5LRSxpmDipqg60nWU (Desktop 1440 / Mobile 390 pages).

**Bootstrap 5.3.9** is loaded from the jsDelivr CDN (CSS + `bootstrap.bundle.min.js`) with SRI `integrity` hashes,
verified against jsDelivr's published file hashes. `css/styles.css` loads after Bootstrap and themes it via `--bs-*` variables.

## Files
- `index.html`: Home (hero, about, menu highlights, vibe, loyalty + sign-up, events + booking inquiry, reviews, gallery, visit, footer)
- `menu.html`: Full menu with live search, category filter and the sample night menu
- `css/styles.css`: Figma tokens (`--color-*`, `--space-*`, `--radius-*`), Day/Night theming via `data-theme` (+ `data-bs-theme="dark"` on Night sections), custom button variants `.btn-cofftail-primary|secondary|ghost|icon`
- `js/main.js`: open/closed status (Asia/Manila), today's hours row, header Day/Night switch, offcanvas helpers, back-to-top, toast, booking form → WhatsApp, loyalty demo sign-up, menu search/filter
- `assets/logo.png`: logo (224 px, low-res, cropped from a Facebook screenshot)

## Bootstrap components used
Grid (`container/row/col-*`, `row-cols-*`, gutters), utilities (spacing, flex, display, `ratio`, `object-fit-cover`, `visually-hidden`),
`offcanvas` (mobile drawer: focus trap, Esc, aria-modal, scroll lock), `nav` / `nav-pills` (header nav, menu filter),
`btn` (custom variants), `card`, `badge`, `table`, `list-group`, form controls + validation, `toast`.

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
  (hero, About, menu highlight cards, Vibe tiles, Events tiles, Gallery, every menu-page thumbnail).
  They are NOT photos of Cofftail. Replace with the owner's own photos (ideally saved into `assets/`).
- **Prices** (`data-sample="price"`): every ₱ price on both pages. A "Sample prices" note is shown on both pages.
- **Menu items** (`data-sample="item"`, labelled "Sample item"): Spanish Latte, Caramel Macchiato, Americano,
  Strawberry Matcha, Hot Matcha, Chocolate, Carbonara, Tuna Pesto Pasta, Clubhouse Sandwich, Chicken Wings,
  Tapsilog, Chicken Teriyaki Rice. Verified items (sea salt latte, hot latte, iced coffee, matcha, buldak, loaded nacho fries,
  fries, nachos, chicken / fish rice meals) keep their names but have sample prices and descriptions.
- **Night menu / cocktails** (`data-sample="section"` in `menu.html`): Espresso Martini, Irish Coffee, Kahlúa Latte and two mocktails.
  Cocktails are NOT verified: confirm with Cofftail before publishing, or delete the section.
- **Loyalty sign-up form** (`data-sample="form"`): front-end demo only. Nothing is stored or sent; it shows a sample 0/11 card.
  To really collect sign-ups, connect it to a backend or replace it with a Google Form / Facebook link.
- **Booking inquiry form** (`data-sample="form"`): opens WhatsApp (`wa.me/639954433201`) with a prefilled message; no backend.
  Booking rules (deposits, minimum spend) are still TBC.

## Other placeholders (TBC)
- Owner story (About), live-music schedule (Vibe), real loyalty sign-up method and rules, booking rules
- Instagram handle (footer, not linked), landmark directions and holiday hours (Visit)
- Reviewer-name permission (names are shortened to first name + initial)
- Hi-res logo (SVG or 512 px+ PNG), domain / canonical URL

## Verified data used
Address, plus code, coordinates, phone/WhatsApp, email, Facebook/TikTok/Threads, hours (Google Maps, Dec 2026),
Google rating 5.0 (59 reviews), Facebook 100% recommend (10 reviews), E-Loyalty (Dec 2026, 11 stamps = free drink),
amenities, three short review quotes, price range ₱1–500 (JSON-LD only).
