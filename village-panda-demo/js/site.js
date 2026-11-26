/* The Village Panda — concept redesign by DK Solutions.
   Shared behaviour: open/closed status, mobile nav, menu rendering (from data/menu.json). */

const SITE = {
  orderUrl: "https://www.thevillagepandabelsize.com/online-ordering-1",
  phone: "020 7794 6957",
  tel: "tel:+442077946957",
  timeZone: "Europe/London",
  // 0 = Sunday ... 6 = Saturday. null = closed. Times are 24h "HH:MM".
  hours: {
    0: ["12:00", "22:00"],
    1: ["12:00", "22:00"],
    2: null,
    3: ["12:00", "22:00"],
    4: ["12:00", "22:00"],
    5: ["12:00", "22:00"],
    6: ["12:00", "22:00"],
  },
  deliveryFrom: "16:30",
};

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* ---------- time ---------- */
function londonNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}
const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
function fmtTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const h12 = h % 12 || 12;
  return `${h12}${m ? ":" + String(m).padStart(2, "0") : ""}${h >= 12 ? "pm" : "am"}`;
}

function openStatus() {
  const { day, minutes } = londonNow();
  const today = SITE.hours[day];
  if (today && minutes >= toMin(today[0]) && minutes < toMin(today[1])) {
    const extra = minutes < toMin(SITE.deliveryFrom) ? `, delivery from ${fmtTime(SITE.deliveryFrom)}` : "";
    return { open: true, label: "Open now", detail: `until ${fmtTime(today[1])}${extra}` };
  }
  if (today && minutes < toMin(today[0])) {
    return { open: false, label: "Closed now", detail: `opens today at ${fmtTime(today[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (SITE.hours[d]) {
      const when = i === 1 ? "tomorrow" : DAY_NAMES[d];
      return { open: false, label: today ? "Closed now" : "Closed today", detail: `opens ${when} at ${fmtTime(SITE.hours[d][0])}` };
    }
  }
  return { open: false, label: "Closed", detail: "" };
}

function renderStatus() {
  const s = openStatus();
  document.querySelectorAll("[data-status]").forEach((el) => {
    el.classList.add("status", s.open ? "is-open" : "is-closed");
    el.innerHTML = `<span><strong>${s.label}</strong>${s.detail ? ", " + s.detail : ""}</span>`;
  });
  const { day } = londonNow();
  document.querySelectorAll(`.hours tr[data-day="${day}"]`).forEach((tr) => tr.classList.add("today"));
}

/* ---------- nav ---------- */
function initNav() {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

/* ---------- menu data ---------- */
let menuPromise;
function loadMenu() {
  // A single-file preview build inlines the menu as window.__MENU.
  if (window.__MENU) menuPromise ??= Promise.resolve(window.__MENU);
  menuPromise ??= fetch("data/menu.json").then((r) => {
    if (!r.ok) throw new Error(`menu.json ${r.status}`);
    return r.json();
  });
  return menuPromise;
}
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => `£${Number(n).toFixed(2)}`;

const CHILLI = '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M12.6 1.2c.4-.3.9 0 .8.5-.1.6.1 1.2.6 1.6 1 .9 1.1 2.6.1 4C11.7 10.7 7 14.6 2.3 14.9c-.8 0-1-1-.3-1.3 3-1.4 5.5-4.1 6.8-7.3.5-1.3 1.9-2.1 3.2-1.8.3-.6.3-1.4 0-2 .2-.5.4-.9.6-1.3z"/></svg>';
function markers(i) {
  return (i.vegetarian ? '<abbr class="m-v" title="Vegetarian">(V)</abbr>' : "")
    + (i.spicy ? `<span class="m-s" title="Spicy">${CHILLI}<span class="sr-only">spicy</span></span>` : "")
    + (i.nuts ? '<abbr class="m-n" title="Contains nuts">(N)</abbr>' : "");
}

function itemHtml(i) {
  const options = i.options ? i.options.map((o) => `${esc(o.name)} ${money(o.price)}`).join(" / ") : "";
  const extras = i.extras ? i.extras.map((x) => `${esc(x.name.replace(/^Add /, "").toLowerCase())} +${money(x.price)}`).join(", ") : "";
  const search = `${i.num} ${i.name} ${i.description}`.toLowerCase();
  return `<li class="mi" data-veg="${i.vegetarian}" data-spicy="${i.spicy}" data-search="${esc(search)}">
    <div class="mi-line">
      <span class="no">${i.num ? "No. " + esc(i.num) : ""}</span>
      <span class="mi-name">${esc(i.name)}${markers(i)}</span>
      <span class="mi-dots" aria-hidden="true"></span>
      <span class="mi-price">${money(i.price)}</span>
    </div>
    ${i.description ? `<p class="mi-desc">${esc(i.description)}</p>` : ""}
    ${options ? `<p class="mi-desc">${options}</p>` : ""}
    ${extras ? `<p class="mi-desc">Add ${extras}</p>` : ""}
  </li>`;
}

/* ---------- home: photos + chef specials board ---------- */
async function renderHome() {
  const photos = document.getElementById("kitchen-photos");
  const board = document.getElementById("board-list");
  if (!photos && !board) return;
  let menu;
  try { menu = await loadMenu(); } catch (e) { console.error(e); return; }
  const index = new Map();
  menu.sections.forEach((s) => s.items.forEach((i) => i.num && index.set(i.num, { item: i, section: s })));

  if (photos) {
    photos.innerHTML = menu.featured.map((f) => {
      const hit = index.get(f.num);
      if (!hit) return "";
      return `<figure><a href="menu.html#${esc(hit.section.id)}">
        <img src="${esc(f.image)}" alt="${esc(hit.item.name)}" width="1000" height="1000" loading="lazy">
        <figcaption><span class="no">No. ${esc(hit.item.num)}</span><span class="t">${esc(hit.item.name)}</span><span class="price p">${money(hit.item.price)}</span></figcaption>
      </a></figure>`;
    }).join("");
  }
  if (board) {
    const chef = menu.sections.find((s) => s.id === "chef-special");
    board.innerHTML = chef ? chef.items.map(itemHtml).join("") : "";
  }
}

/* ---------- menu page ---------- */
async function renderMenu() {
  const host = document.getElementById("menu");
  if (!host) return;
  let menu;
  try {
    menu = await loadMenu();
  } catch (e) {
    host.innerHTML = `<p class="no-results">The menu didn't load. You can <a href="${SITE.orderUrl}">order online</a> or call <a href="${SITE.tel}">${SITE.phone}</a>.</p>`;
    console.error(e);
    return;
  }

  document.getElementById("menu-tabs").innerHTML = menu.sections
    .map((s) => `<a href="#${esc(s.id)}" data-tab="${esc(s.id)}">${esc(s.name)}</a>`).join("");

  host.innerHTML = menu.sections.map((s) => `
    <section class="menu-section" id="${esc(s.id)}" aria-labelledby="h-${esc(s.id)}">
      <div class="menu-section-head"><h2 id="h-${esc(s.id)}">${esc(s.name)}</h2><a href="${SITE.orderUrl}">Order direct</a></div>
      ${s.note ? `<p class="section-note">${esc(s.note)}</p>` : ""}
      <ul class="menu-list">${s.items.map(itemHtml).join("")}</ul>
    </section>`).join("");

  const allergen = document.getElementById("allergen-text");
  if (allergen) allergen.textContent = menu.allergenNotice;

  initFilters();
  initScrollSpy();
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
}

function initFilters() {
  const veg = document.getElementById("filter-veg");
  const mild = document.getElementById("filter-mild");
  const search = document.getElementById("menu-search");
  const none = document.getElementById("no-results");
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let any = false;
    document.querySelectorAll(".menu-section").forEach((sec) => {
      let shown = 0;
      sec.querySelectorAll(".mi").forEach((li) => {
        const ok = (!veg.checked || li.dataset.veg === "true")
          && (!mild.checked || li.dataset.spicy !== "true")
          && (!q || li.dataset.search.includes(q));
        li.hidden = !ok;
        if (ok) shown++;
      });
      sec.hidden = !shown;
      document.querySelector(`[data-tab="${sec.id}"]`).hidden = !shown;
      if (shown) any = true;
    });
    none.hidden = any;
  };
  veg.addEventListener("change", apply);
  mild.addEventListener("change", apply);
  search.addEventListener("input", apply);
}

function initScrollSpy() {
  const bar = document.getElementById("menu-tabs");
  let last;
  const onScroll = () => {
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) + 90;
    const visible = [...document.querySelectorAll(".menu-section:not([hidden])")];
    // Sections sit in two columns on desktop, so pick the last heading that has passed the bar.
    let current = visible[0]?.id;
    for (const s of visible) if (s.getBoundingClientRect().top - offset <= 0) current = s.id;
    if (current && current !== last) {
      last = current;
      bar.querySelectorAll("a").forEach((a) => {
        const on = a.dataset.tab === current;
        a.classList.toggle("active", on);
        if (on) bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
      });
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  renderStatus();
  initNav();
  renderHome();
  renderMenu();
});
