# Design: Cofftail

## Direction
- Tone: the yard at night, then the menu, loud and plain. Warm string lights, thick letters, red price list.
- Audience: students, young professionals, barkadas and car/bike groups in Tanauan, mostly on phones from Facebook and TikTok.
- Top tasks: see if it is open now; see what it costs; get there or message.
- Main flow: open status, then directions or menu, then group booking.
- Signature move: the night yard fills the first screen with COFFTAIL across it in white.
- Evidence: `../reference/` (counter with 3D letters and LED strip, red wall poster, night yard).
- Chosen: "The yard" as the opening, with the red price list from "The menu" below it.
- Rejected: the first version (cream sections, serif italics, rounded cards) because it could belong to any cafe. The cement sign with a day/night light: built, but the user preferred the yard photo (copy in `../redesign-2026-12-23/sign-version/`).

## Type
- Archivo variable only. Signage: 900 at 125% width. Titles: 900 at 112%. Price list: 900 at 75% (condensed). Text: 500.
- No small uppercase labels above headings. Prices use tabular figures.

## Color
| Role | Token | Value |
|---|---|---|
| Light ground / raised | --cement / --cement-hi | #d9d3c6 / #ece8df |
| Dark ground, letters | --ink / --ink-2 | #171513 / #26221e |
| Text on dark | --paper | #f5f1ea |
| Menu | --red | #ec4a32 |
| Light (open status, main button on dark) | --bulb | #ffc466 |

Red belongs to the menu (plus the free-drink stamp and favorite badge). White on red is only for large text. Focus ring: ink on light, bulb on dark.

## Shape and components
- Square corners, thick ink rules (4px), no shadows. Circles only for stamps and the logo.
- Buttons: `.btn-solid` for the main step, `.btn-line` for the other one. Dark sections use `.on-dark`.
- Page rhythm: night photo, red list, dark group booking, cement, light, black footer.

## Motion
- Only the home header background fades in on scroll (200 ms, off with reduced motion).

## Protected content
- `data-sample` and `SAMPLE:` markers, hours in three places, Bootstrap tags with integrity: see README.
- Do not claim cocktails are served until the owner confirms.

## Decisions log
- 2026-12-23 Removed the gallery, vibe cards and About text: stock photos and repeats that made the phone page 15,000 px long.
- 2026-12-23 Removed the loyalty demo form (saved nothing) and the drawer menu (three links fit on a phone).
- 2026-12-23 Swapped the sign opening for the full-screen yard photo - user preference. A real photo of their yard matters most now.
- 2026-12-23 Content grows to 2560 px so the name spans the photo on wide monitors. Check 1920 and 2560 as well as 375 / 768 / 1280.
