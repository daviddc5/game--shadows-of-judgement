// Builds the placeholder character portraits: ink silhouettes drawn in code,
// mostly black and white with one touch of red, in the game's look. They are
// not AI-made and carry no licence to track. Real drawings replace them by
// swapping the PNG files (same names) or the paths in src/case/characters.js.
//
//   node scripts/make-portraits.mjs [name]
//
// Writes public/assets/images/portraits/<name>.png (1024 x 1024) and keeps the
// SVG source next to it. Needs Playwright (preinstalled in Claude Code cloud
// containers; elsewhere `npm i --no-save playwright`). Set CHROMIUM_PATH to
// use a specific Chromium.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets", "images", "portraits");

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

// Both portraits share one plain head-and-shoulders shadow, front on, with no
// face drawn: the hair and clothes say who it is. The background is quiet
// screentone, darker toward the edges.
const background = `
  <defs>${tone("dots", 14, 2.6)}${vignette}</defs>
  <rect width="1024" height="1024" fill="${PAPER}"/>
  <rect width="1024" height="1024" fill="url(#dots)" mask="url(#edges)" opacity="0.75"/>`;

/** Neck and shoulders; `square` makes them broader and flatter (a suit). */
function shoulders(square) {
  const s = square ? 40 : 0;
  return `M ${90 - s} 1024 C ${100 - s} ${850 - s / 2} ${200} ${760 - s / 2} 400 ${735 - s / 3}
    C 438 728 446 712 446 680 L 446 560 L 578 560 L 578 680 C 578 712 586 728 624 ${735 - s / 3}
    C ${824} ${760 - s / 2} ${924 + s} ${850 - s / 2} ${934 + s} 1024 Z`;
}

const head = (rx, ry) => `
  <ellipse cx="512" cy="470" rx="${rx}" ry="${ry}" fill="${INK}"/>
  <ellipse cx="${512 - rx + 4}" cy="490" rx="24" ry="42" fill="${INK}"/>
  <ellipse cx="${512 + rx - 4}" cy="490" rx="24" ry="42" fill="${INK}"/>`;

/** Small deterministic random numbers, so the hair comes out the same every build. */
function seeded(seed) {
  let h = seed;
  return () => ((h = (h * 1103515245 + 12345) % 2147483648) / 2147483648);
}

/** Messy hair: uneven pointed tufts around the head, hanging over the ears. */
function messyHair() {
  const rng = seeded(11);
  const [cx, cy, rx, ry] = [512, 450, 160, 178];
  const at = (deg, r) => [cx + rx * r * Math.cos((deg * Math.PI) / 180), cy + ry * r * Math.sin((deg * Math.PI) / 180)];
  const [from, to, tufts] = [148, 392, 13];
  const f = (n) => n.toFixed(1);
  let [x, y] = at(from, 0.96);
  let d = `M ${cx} ${cy + 60} L ${f(x)} ${f(y)}`;
  for (let i = 0; i < tufts; i++) {
    const a0 = from + (i * (to - from)) / tufts;
    const a1 = from + ((i + 1) * (to - from)) / tufts;
    // Tips lean away from the top, so the hair falls to each side.
    const lean = (a0 + a1) / 2 < 270 ? -4 : 4;
    const [tx, ty] = at((a0 + a1) / 2 + lean, 1.16 + rng() * 0.12);
    const [c1x, c1y] = at(a0 + (a1 - a0) * 0.25, 1.08);
    [x, y] = at(a1, 0.97 + rng() * 0.04);
    const [c2x, c2y] = at(a0 + (a1 - a0) * 0.8, 1.04);
    d += ` Q ${f(c1x)} ${f(c1y)} ${f(tx)} ${f(ty)} Q ${f(c2x)} ${f(c2y)} ${f(x)} ${f(y)}`;
  }
  return `<path d="${d} Z" fill="${INK}"/>`;
}

// Deniz Kaya, the Detective: messy hair and a plain crew-neck shirt, with one
// red string from his case board behind him.
function deniz() {
  return `${background}
  <path d="M 60 150 L 964 210" stroke="${RED}" stroke-width="10"/>
  <circle cx="90" cy="152" r="16" fill="${INK}"/>
  <circle cx="934" cy="208" r="16" fill="${INK}"/>
  <path d="${shoulders(false)}" fill="${INK}"/>
  ${head(140, 172)}
  ${messyHair()}
  <path d="M 432 722 C 476 762 548 762 592 722" fill="none" stroke="${PAPER}" stroke-width="8" stroke-linecap="round"/>
  ${frame}`;
}

// Giovanni Santoro, the Vigilante: smooth slicked-back hair, a dark suit, a
// white shirt and the red tie.
function giovanni() {
  return `${background}
  <path d="${shoulders(true)}" fill="${INK}"/>
  ${head(132, 172)}
  <ellipse cx="512" cy="432" rx="142" ry="150" fill="${INK}"/>
  <path d="M 412 370 C 460 326 560 324 612 358" fill="none" stroke="#3a3833" stroke-width="8" stroke-linecap="round"/>
  <path d="M 444 712 L 512 920 L 580 712 L 552 700 L 512 760 L 472 700 Z" fill="${PAPER}"/>
  <path d="M 494 712 L 530 712 L 523 748 L 501 748 Z" fill="${RED}"/>
  <path d="M 501 748 L 523 748 L 534 920 L 512 952 L 490 920 Z" fill="${RED}"/>
  <path d="M 444 712 L 404 800 L 486 890 M 580 712 L 620 800 L 538 890" fill="none" stroke="#3a3833" stroke-width="6" stroke-linejoin="round"/>
  ${frame}`;
}

const PORTRAITS = { "deniz-neutral": deniz, "giovanni-neutral": giovanni };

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
    await page.setContent(`<body style="margin:0">${svg}</body>`);
    await page.locator("svg").screenshot({ path: join(OUT, `${name}.png`) });
    console.log(`wrote portraits/${name}.png`);
  }
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
