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
const GREY = "#8c877c";
const LIGHT = "#d9d4c8";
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

// Deniz Kaya, the Detective: in profile facing right, messy hair, a plain
// white shirt, in front of a case board joined with red string.
function deniz() {
  const pins = [
    [170, 190], [330, 150], [800, 170], [900, 330], [760, 560], [200, 470], [880, 600],
  ];
  const notes = [
    [110, 160, 130, 160], [280, 120, 120, 100], [740, 130, 140, 110], [850, 290, 120, 150],
    [140, 430, 120, 150], [700, 520, 130, 110], [830, 560, 120, 120],
  ];
  const strings = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [4, 6], [2, 4]];
  const body = `M 150 1024 L 190 830 C 215 765 300 735 420 705 L 470 645
    C 440 565 420 470 440 400 C 460 300 560 262 630 300 C 660 320 668 360 664 392
    L 676 420 L 712 478 L 676 494 L 684 520 L 670 533 L 680 552 L 664 572
    C 664 600 640 612 610 614 L 560 620 L 568 690 C 640 718 760 742 830 800 L 880 1024 Z`;
  const hair = `M 470 610 L 405 575 L 372 525 L 402 505 L 356 455 L 398 436 L 346 385 L 400 372
    L 356 312 L 420 318 L 398 248 L 470 282 L 468 205 L 532 258 L 562 196 L 592 254 L 646 212
    L 642 272 L 706 262 L 672 312 L 726 334 L 678 352 L 702 398 L 660 384 L 650 428 L 628 376
    L 606 414 L 596 364 L 566 384 L 548 470 L 528 560 Z`;
  const rim = "M 664 392 L 676 420 L 712 478 L 676 494 L 684 520 L 670 533 L 680 552 L 664 572 C 664 600 640 612 610 614";
  return `
  <defs>${tone("dots", 14, 2.6)}${vignette}</defs>
  <rect width="1024" height="1024" fill="${PAPER}"/>
  <rect x="70" y="90" width="884" height="640" fill="${LIGHT}" stroke="${INK}" stroke-width="8"/>
  <rect x="70" y="90" width="884" height="640" fill="url(#dots)" opacity="0.35"/>
  ${notes.map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${PAPER}" stroke="${INK}" stroke-width="4" transform="rotate(${(i % 3) * 3 - 3} ${x + w / 2} ${y + h / 2})"/>
    <path d="M ${x + 18} ${y + 34} h ${w - 40} M ${x + 18} ${y + 56} h ${w - 56} M ${x + 18} ${y + 78} h ${w - 46}" stroke="${GREY}" stroke-width="5"/>`).join("")}
  ${strings.map(([a, b]) => `<line x1="${pins[a][0]}" y1="${pins[a][1]}" x2="${pins[b][0]}" y2="${pins[b][1]}" stroke="${RED}" stroke-width="10"/>`).join("")}
  ${pins.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="${INK}"/>`).join("")}
  <rect width="1024" height="1024" fill="url(#dots)" mask="url(#edges)" opacity="0.6"/>
  <path d="${body}" fill="${INK}"/>
  <path d="${hair}" fill="${INK}"/>
  <path d="${rim}" fill="none" stroke="${PAPER}" stroke-width="6" stroke-linejoin="round" transform="translate(-9 0)"/>
  <path d="M 612 430 Q 630 420 650 430 Q 630 440 612 430 Z" fill="${PAPER}"/>
  <circle cx="634" cy="430" r="5" fill="${INK}"/>
  <path d="M 430 712 C 480 745 560 748 620 716" fill="none" stroke="${PAPER}" stroke-width="7"/>
  ${frame}`;
}

// Giovanni Santoro, the Vigilante: in profile facing left, slicked-back hair,
// a dark suit and the red tie, against a rainy window over the city.
function giovanni() {
  let rain = "";
  for (let i = 0; i < 70; i++) {
    const x = 60 + ((i * 137) % 900);
    const y = 60 + ((i * 271) % 560);
    rain += `M ${x} ${y} l -10 34 `;
  }
  let skyline = "M 40 700 ";
  const heights = [520, 470, 560, 430, 500, 380, 540, 450, 490, 410, 530, 470];
  heights.forEach((h, i) => (skyline += `L ${40 + i * 80} ${h} L ${120 + i * 80} ${h} `));
  skyline += "L 984 700 Z";
  let windows = "";
  heights.forEach((h, i) => {
    for (let y = h + 24; y < 680; y += 36) {
      if ((i * 7 + y) % 3 === 0) windows += `<rect x="${58 + i * 80}" y="${y}" width="14" height="16" fill="${PAPER}"/>`;
      if ((i * 5 + y) % 4 === 1) windows += `<rect x="${88 + i * 80}" y="${y}" width="14" height="16" fill="${PAPER}"/>`;
    }
  });
  const body = `M 120 1024 L 160 820 C 190 760 300 730 420 712 L 452 690 L 448 612
    L 400 596 C 380 584 372 572 370 560 L 352 540 L 362 528 L 348 514 L 360 500 L 352 482
    L 316 466 L 356 384 L 352 370 C 360 300 380 250 420 232 C 470 200 560 196 620 232
    C 670 262 690 340 676 420 C 666 480 646 540 610 590 L 606 690 C 700 720 820 750 870 800 L 910 1024 Z`;
  const shirt = "M 430 712 L 500 940 L 575 700 L 540 690 L 500 760 L 468 690 Z";
  const tie = "M 486 744 L 514 744 L 522 780 L 530 940 L 500 980 L 470 940 L 478 780 Z";
  const knot = "M 482 708 L 518 708 L 514 746 L 486 746 Z";
  const rim = "M 352 370 L 356 384 L 316 466 L 352 482 L 360 500 L 348 514 L 362 528 L 352 540 L 370 560 C 372 572 380 584 400 596";
  return `
  <defs>${tone("dots", 14, 2.6)}${vignette}</defs>
  <rect width="1024" height="1024" fill="${PAPER}"/>
  <rect x="40" y="40" width="944" height="700" fill="${LIGHT}"/>
  <rect x="40" y="40" width="944" height="700" fill="url(#dots)" opacity="0.3"/>
  <path d="${skyline}" fill="${GREY}"/>
  ${windows}
  <path d="${rain}" stroke="${PAPER}" stroke-width="3" stroke-linecap="round"/>
  <path d="M 40 40 H 984 V 740 H 40 Z M 512 40 V 740 M 40 390 H 984" fill="none" stroke="${INK}" stroke-width="16"/>
  <rect width="1024" height="1024" fill="url(#dots)" mask="url(#edges)" opacity="0.6"/>
  <path d="${body}" fill="${INK}"/>
  <path d="M 380 262 C 450 222 540 220 610 250 M 372 296 C 450 262 550 258 640 300 M 380 330 C 460 300 560 300 660 350"
    fill="none" stroke="#3a3833" stroke-width="7" stroke-linecap="round"/>
  <path d="${rim}" fill="none" stroke="${PAPER}" stroke-width="6" stroke-linejoin="round" transform="translate(9 0)"/>
  <path d="M 366 412 Q 384 404 404 412 Q 384 418 366 412 Z" fill="${PAPER}"/>
  <path d="${shirt}" fill="${PAPER}"/>
  <path d="${knot}" fill="${RED}"/>
  <path d="${tie}" fill="${RED}"/>
  <path d="M 430 712 L 392 790 L 470 880 M 575 700 L 614 786 L 530 880" fill="none" stroke="#3a3833" stroke-width="6" stroke-linejoin="round"/>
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
