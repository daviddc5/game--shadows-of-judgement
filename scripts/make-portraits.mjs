// Builds the placeholder character portraits: case-file tags with each
// character's initial, drawn in code, black and white with one touch of red. They are
// not AI-made and carry no licence to track. Real drawings replace them by
// swapping the PNG files (same names) or the paths in src/case/characters.js.
//
//   node scripts/make-portraits.mjs [name]
//
// Writes public/assets/images/portraits/<name>.png (1024 x 1024) and keeps the
// SVG source next to it (the PNG has the fonts baked in; the SVG
// needs UnifrakturMaguntia and EB Garamond installed to look the same). Needs Playwright (preinstalled in Claude Code cloud
// containers; elsewhere `npm i --no-save playwright`). Set CHROMIUM_PATH to
// use a specific Chromium.
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = process.env.PORTRAIT_OUT || join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets", "images", "portraits");

const PAPER = "#f4f2ec";
const INK = "#111111";
const RED = "#c1121f";

/** Screentone dots, denser toward the edges, as a background shade. */
const tone = (id, size, r) => `
  <pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="${INK}"/>
  </pattern>`;

const vignette = `
  <radialGradient id="fade" cx="50%" cy="45%" r="70%">
    <stop offset="45%" stop-color="#fff" stop-opacity="0"/>
    <stop offset="100%" stop-color="#fff" stop-opacity="1"/>
  </radialGradient>
  <mask id="edges"><rect width="1024" height="1024" fill="url(#fade)"/></mask>`;

const frame = `<rect x="10" y="10" width="1004" height="1004" fill="none" stroke="${INK}" stroke-width="20"/>`;

// Each portrait is a case-file tag with the character's initial in
// blackletter: no face drawn, so nothing to look off. The tag takes the side's
// colours (paper for the Detective, ink for the Vigilante), tied on with the
// one touch of red. A simple, profile-style silhouette was tried first and
// dropped (see git history).
const background = `
  <defs>${tone("dots", 14, 2.6)}${vignette}</defs>
  <rect width="1024" height="1024" fill="${PAPER}"/>
  <rect width="1024" height="1024" fill="url(#dots)" mask="url(#edges)" opacity="0.75"/>`;

// The letter is set in blackletter by default; PORTRAIT_FONT=garamond sets it
// in upright EB Garamond instead (easier to read).
const LETTER_FONT =
  process.env.PORTRAIT_FONT === "garamond"
    ? `font-family="EB Garamond" font-weight="600" font-size="700"`
    : `font-family="UnifrakturMaguntia" font-size="760"`;

/**
 * A big tag that fills the portrait, so the initial stays readable when the
 * portrait is shown small (124 px in battle): no small print on it.
 */
function tag({ letter, dark }) {
  const card = dark ? INK : "#fbfaf6";
  const text = dark ? PAPER : INK;
  // A shipping tag: clipped top corners and a reinforced hole for the string.
  const shape = "M 220 80 L 804 80 L 930 206 L 930 980 L 94 980 L 94 206 Z";
  const baseline = process.env.PORTRAIT_FONT === "garamond" ? 800 : 830;
  return `${background}
  <g transform="rotate(-2 512 530)">
    <path d="${shape}" fill="${card}" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>
    <path d="${shape}" fill="none" stroke="${text}" stroke-width="5" transform="translate(512 530) scale(0.93) translate(-512 -530)" stroke-linejoin="round"/>
    <circle cx="512" cy="150" r="36" fill="none" stroke="${text}" stroke-width="10"/>
    <circle cx="512" cy="150" r="21" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <text x="512" y="${baseline}" text-anchor="middle" ${LETTER_FONT} fill="${text}">${letter}</text>
    <line x1="300" y1="890" x2="724" y2="890" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>
  </g>
  <!-- The string loops through the hole (its centre is at about 499, 150 once the tag is turned). -->
  <path d="M 380 14 C 430 50 480 100 489 142 M 640 14 C 590 50 520 100 509 142" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>
  <path d="M 489 142 Q 499 164 509 142" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>
  ${frame}`;
}

const PORTRAITS = {
  "deniz-neutral": () => tag({ letter: "D" }),
  "giovanni-neutral": () => tag({ letter: "G", dark: true }),
};

const FONTS_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "node_modules", "@fontsource");
const fontFace = (family, file, weight) =>
  `@font-face { font-family: "${family}"; font-weight: ${weight}; src: url("file://${join(FONTS_DIR, file)}"); }`;
const FONT_CSS = [
  fontFace("UnifrakturMaguntia", "unifrakturmaguntia/files/unifrakturmaguntia-latin-400-normal.woff2", 400),
  fontFace("EB Garamond", "eb-garamond/files/eb-garamond-latin-400-normal.woff2", 400),
  fontFace("EB Garamond", "eb-garamond/files/eb-garamond-latin-600-normal.woff2", 600),
].join("\n");

async function main() {
  const only = process.argv[2];
  const names = Object.keys(PORTRAITS).filter((n) => !only || n === only);
  if (!names.length) throw new Error(`Unknown portrait "${only}". Known: ${Object.keys(PORTRAITS).join(", ")}`);
  mkdirSync(OUT, { recursive: true });
  const { chromium } = await import("playwright");
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
  for (const name of names) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${PORTRAITS[name]()}</svg>`;
    writeFileSync(join(OUT, `${name}.svg`), svg);
    // A file:// page, so it may load the fonts from node_modules.
    const html = join(tmpdir(), `portrait-${name}.html`);
    writeFileSync(html, `<style>${FONT_CSS}</style><body style="margin:0">${svg}</body>`);
    await page.goto(`file://${html}`);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => Promise.all([...document.fonts].map((f) => f.load())));
    await page.locator("svg").screenshot({ path: join(OUT, `${name}.png`) });
    console.log(`wrote portraits/${name}.png`);
  }
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
