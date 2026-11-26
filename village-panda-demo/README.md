# The Village Panda: concept redesign (DK Solutions)

A concept demo for pitching a redesign to The Village Panda, 68 Belsize Lane, NW3.
It is not their live site. Every page carries a "Concept demo" banner and is set to `noindex`.

Static HTML/CSS/JS with no build step. Fonts (Instrument Sans and Instrument Serif, SIL OFL) are self-hosted in `fonts/`.

## Design direction
Homely, generous, neighbourly: the counter and the printed menu. Their own brand stays (panda logo, logo green,
takeaway red), with red used only for ordering. The signature detail is the dish number ("No. 129"), shown
wherever a dish appears, the way people order on the phone. The menu is laid out like their printed one, with
numbers, dotted lines to the price and the (V), chilli and (N) markers. The design passes followed
[unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (@heydamir), CC BY 4.0. Pages: `index.html`, `menu.html`, `about.html`, `contact.html`.

## Run it
The menu loads `data/menu.json` with `fetch`, so the site has to be served over HTTP. Opening the files directly with file:// won't work.

    python3 -m http.server 8000   # then open http://localhost:8000

You can deploy it to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages) as-is.

## Editing
- **Menu:** `data/menu.json`. Sections, dishes, prices, flags (`vegetarian`, `spicy`, `nuts`), `extras`, `options`.
  `featured` lists the dish numbers and photos shown on the home page.
- **Hours, order link, phone:** the `SITE` object at the top of `js/site.js` (it drives the open/closed status).
  The hours table and footer text are in the HTML.
- **Photos and logo:** `img/`. The logo and most photos come from the gallery on their current Wix site
  (resized to 1000px). Three dish photos (`duck`, `porkbelly`, `sweetsour`) are small crops from the printed
  menu and should be replaced with proper photos before launch.

## Things to confirm with the restaurant
- #53 Fried Teriyaki Tofu with Bonito Flakes is marked (V) on the printed menu, but bonito is fish.
  The demo does not mark it vegetarian.
- #38b Mini Spring Rolls has no (V) on the printed menu.
- 7-Up / Sprite / Fanta are £2.99 on the printed menu, but Coke is £1.99.
- The printed menu's map says NW3 5BE; elsewhere it says NW3 5BJ (5BJ used here).
- Free delivery over £15 within 2 miles and delivery from 4:30pm come from the printed menu.
- Their current site lists the email info@oliversvillagecafe.com, which looks like a different business.
  It's left off the demo. Ask which email they want to use.
- Their current site says "Follow us @thevillagepandabelsize", but the Instagram handle is @the_village_panda_belsize.

## Single-file preview
`village-panda-preview.html` is the whole site (all four pages, menu, photos and fonts) in one file that opens
straight from disk or as an email attachment. Rebuild it after any change with:

    python3 tools/bundle.py . village-panda-preview.html
