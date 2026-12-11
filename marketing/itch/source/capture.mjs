// Captures the itch.io page media from the dev server: screenshots and a video of one staged showdown.
import { chromium } from "playwright";
const out = process.argv[2];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"] });
const context = await browser.newContext({
  viewport: { width: 450, height: 800 }, deviceScaleFactor: 2,
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const t0 = Date.now();
const mark = (label) => console.log(`${label} at ${((Date.now() - t0) / 1000).toFixed(1)}s`);

await page.goto("http://localhost:5173");
await page.waitForTimeout(3000);
await page.screenshot({ path: `${out}/0-title.png` });
await page.evaluate(() => window.__game.scene.getScenes(true)[0].scene.start("SinglePlayerLobbyScene"));
await page.waitForTimeout(1500);
// Pick the Detective so the "Chosen" stamp shows.
await page.mouse.click(225, 330);
await page.waitForTimeout(800);
await page.screenshot({ path: `${out}/1-choose-side.png` });

await page.evaluate(() => {
  const g = window.__game;
  g.registry.set("playerCharacter", "Independent Detective");
  g.scene.getScenes(true)[0].scene.start("CaseBattleScene");
});
await page.waitForTimeout(3500);

// Wait through four real turns so energy banks up and the turn number is genuine.
for (let t = 0; t < 4; t++) {
  // Wait, unless Cornered: then play the cheapest card.
  await page.evaluate(async () => {
    const s = window.__caseScene;
    const rules = await import("/src/case/rules.js");
    s.state.caseValue = 100; s.meterValue = 100; s.drawMeter(100); // warm-up turns are setup only
    let pick = null;
    if (rules.mustPlay(s.state, s.playerSide)) {
      const hand = s.state.sides[s.playerSide].hand;
      hand.forEach((c, i) => { if (rules.canAfford(s.state, s.playerSide, c) && (pick === null || c.cost < hand[pick].cost)) pick = i; });
    }
    s.confirmPlay(pick);
  });
  await page.waitForTimeout(800);
  for (let k = 0; k < 120 && (await page.evaluate(() => window.__caseScene.busy)); k++) await page.waitForTimeout(250);
  await page.waitForTimeout(600);
}
// Stage the showdown: the player holds a Power card; the opponent holds a Counter and plays it.
await page.evaluate(() => {
  const s = window.__caseScene;
  const st = s.state;
  const me = st.sides[s.playerSide], them = st.sides[s.opponentSide];
  me.energy = Math.max(me.energy, 7); them.energy = Math.max(them.energy, 2);
  st.caseValue = 110; // centre the needle so the showdown reads well
  const power = { id: "d_warrant", name: "Search Warrant", type: "POWER", cost: 6, push: 55, flavor: "Signed at 3 a.m.", uid: "d_warrant#stage" };
  const counter = { id: "v_saw_it", name: "Saw It Coming", type: "COUNTER", cost: 2, push: 20, flavor: "Predictable, detective.", uid: "v_saw_it#stage" };
  me.hand[1] = power;
  them.hand[0] = counter;
  s.opponentChoice = 0;
  s.meterValue = st.caseValue;
  s.drawMeter(st.caseValue);
  s.updateHud();
  s.renderHand();
});
await page.waitForTimeout(1200);
await page.evaluate(() => window.__caseScene.selectCard(1));
await page.waitForTimeout(900);
await page.screenshot({ path: `${out}/2-hand.png` });

const fs = await import("node:fs");
if (process.env.GIF) {
  // GIF run: record only the showdown, with the game's clock slowed to a tenth so back-to-back
  // screenshots land about 1/15 s apart in game time. Then stop.
  fs.mkdirSync(`${out}/frames`, { recursive: true });
  const SLOW = 0.1;
  await page.evaluate((k) => { const s = window.__caseScene; s.time.timeScale = k; s.tweens.timeScale = k; }, SLOW);
  const frames = [];
  const grab = async () => {
    const file = `${out}/frames/f${String(frames.length).padStart(4, "0")}.jpg`;
    const t = Date.now();
    await page.screenshot({ path: file, type: "jpeg", quality: 92, scale: "css" });
    frames.push({ file, t });
  };
  for (let i = 0; i < 6; i++) await grab();
  await page.evaluate(() => { window.__caseScene.confirmPlay(1); });
  const start = Date.now();
  while (Date.now() - start < 480000) {
    await grab();
    if (Date.now() - start > 20000 && !(await page.evaluate(() => window.__caseScene.busy))) break;
  }
  for (let i = 0; i < 6; i++) await grab();
  fs.writeFileSync(`${out}/frames/list.json`, JSON.stringify({ slow: SLOW, frames }));
  console.log("frames:", frames.length, "real seconds:", ((Date.now() - start) / 1000).toFixed(0));
  console.log("errors:", errors);
  await browser.close();
  process.exit(0);
}

await page.evaluate(() => { window.__caseScene.confirmPlay(1); });
for (let i = 0; i < 14; i++) {
  await page.waitForTimeout(450);
  await page.screenshot({ path: `${out}/3-showdown-${String(i).padStart(2, "0")}.png` });
}
for (let k = 0; k < 120 && (await page.evaluate(() => window.__caseScene.busy)); k++) await page.waitForTimeout(250);
mark("showdown done");

// Then take the case to a verdict: near Capture, play the strongest affordable card each turn.
await page.evaluate(() => { const s = window.__caseScene; s.state.caseValue = 180; s.meterValue = 180; s.drawMeter(180); s.updateHud(); });
for (let turn = 0; turn < 8; turn++) {
  const info = await page.evaluate(async () => {
    const s = window.__caseScene;
    if (s.state.winner) return { done: true };
    const rules = await import("/src/case/rules.js");
    s.state.caseValue = 196; s.meterValue = 196; s.drawMeter(196);
    const hand = s.state.sides[s.playerSide].hand;
    let best = null;
    hand.forEach((c, i) => {
      if (c.push > 0 && rules.canAfford(s.state, s.playerSide, c) && (best === null || c.push > hand[best].push)) best = i;
    });
    // The computer waits on the closing turn (unless Cornered), so the case closes for the Detective.
    if (!rules.mustPlay(s.state, s.opponentSide)) s.opponentChoice = null;
    s.confirmPlay(best);
    return { best: best === null ? "wait" : hand[best].name, opp: s.opponentChoice };
  });
  console.log("closing turn:", JSON.stringify(info));
  if (info.done) break;
  await page.waitForTimeout(1000);
  for (let k = 0; k < 160 && (await page.evaluate(() => window.__caseScene.busy && !window.__caseScene.state.winner)); k++) await page.waitForTimeout(250);
  if (await page.evaluate(() => !!window.__caseScene.state.winner)) break;
}
await page.waitForTimeout(14000); // the closing thoughts play before the result
await page.screenshot({ path: `${out}/4-verdict.png` });
console.log("winner:", await page.evaluate(() => window.__caseScene.state.winner));
console.log("errors:", errors);
await context.close();
await browser.close();
