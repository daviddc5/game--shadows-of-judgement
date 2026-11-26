/* The Village Panda — concept demo by DK Solutions.
   Shared behaviour: open/closed status, mobile nav, featured dishes, menu page. */

const SITE = {
  orderUrl: "https://www.thevillagepandabelsize.com/online-ordering-1",
  phone: "020 7794 6957",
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

/* ---------- time helpers ---------- */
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
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
}

function openStatus() {
  const { day, minutes } = londonNow();
  const today = SITE.hours[day];
  if (today && minutes >= toMin(today[0]) && minutes < toMin(today[1])) {
    const deliveryNote = minutes < toMin(SITE.deliveryFrom)
      ? ` · collection now, delivery from ${fmtTime(SITE.deliveryFrom)}` : "";
    return { open: true, html: `<strong>Open now</strong> · until ${fmtTime(today[1])}${deliveryNote}` };
  }
  if (today && minutes < toMin(today[0])) {
    return { open: false, html: `<strong>Closed now</strong> · opens today at ${fmtTime(today[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (SITE.hours[d]) {
      const when = i === 1 ? "tomorrow" : DAY_NAMES[d];
      const why = !today ? `Closed today (${DAY_NAMES[day]})` : "Closed now";
      return { open: false, html: `<strong>${why}</strong> · opens ${when} at ${fmtTime(SITE.hours[d][0])}` };
    }
  }
  return { open: false, html: "<strong>Closed</strong>" };
}

function renderStatus() {
  const s = openStatus();
  document.querySelectorAll("[data-status]").forEach((el) => {
    el.classList.add("status", s.open ? "is-open" : "is-closed");
    el.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${s.html}</span>`;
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
let menuCache;
async function loadMenu() {
  if (!menuCache) {
    menuCache = fetch("data/menu.json").then((r) => {
      if (!r.ok) throw new Error(`menu.json ${r.status}`);
      return r.json();
    });
  }
  return menuCache;
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => `£${Number(n).toFixed(2)}`;

const ICON_CHILLI = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12.6 1.2c.4-.3.9 0 .8.5-.1.6.1 1.2.6 1.6 1 .9 1.1 2.6.1 4C11.7 10.7 7 14.6 2.3 14.9c-.8 0-1-1-.3-1.3 3-1.4 5.5-4.1 6.8-7.3.5-1.3 1.9-2.1 3.2-1.8.3-.6.3-1.4 0-2 .2-.5.4-.9.6-1.3z"/></svg>';
function tagsHtml(item) {
  const t = [];
  if (item.vegetarian) t.push('<span class="tag tag-v" title="Vegetarian">V<span class="sr-only">egetarian</span></span>');
  if (item.spicy) t.push(`<span class="tag tag-s" title="Spicy">${ICON_CHILLI}Spicy</span>`);
  if (item.nuts) t.push('<span class="tag tag-n" title="Contains nuts">Nuts</span>');
  return t.length ? `<span class="tags">${t.join("")}</span>` : "";
}

/* ---------- home: featured dishes ---------- */
async function renderFeatured() {
  const host = document.getElementById("featured");
  if (!host) return;
  try {
    const menu = await loadMenu();
    const index = new Map();
    menu.sections.forEach((s) => s.items.forEach((i) => i.num && index.set(i.num, { item: i, section: s })));
    host.innerHTML = menu.featured.map((f) => {
      const hit = index.get(f.num);
      if (!hit) return "";
      const { item, section } = hit;
      return `<a class="dish-card" href="menu.html#${esc(section.id)}">
        <img src="${esc(f.image)}" alt="${esc(item.name)}" loading="lazy" width="1000" height="1000">
        <div class="body">
          <span class="cat">${esc(section.name)}</span>
          <div class="row"><h3>${esc(item.name)}</h3><span class="price">${money(item.price)}</span></div>
          ${tagsHtml(item)}
        </div>
      </a>`;
    }).join("");
  } catch (e) {
    host.innerHTML = '<p class="small-note">Featured dishes could not load. See the <a href="menu.html">full menu</a>.</p>';
    console.error(e);
  }
}

/* ---------- menu page ---------- */
async function renderMenu() {
  const host = document.getElementById("menu");
  if (!host) return;
  const tabs = document.getElementById("menu-tabs");
  let menu;
  try {
    menu = await loadMenu();
  } catch (e) {
    host.innerHTML = `<p class="no-results">Sorry, the menu didn't load. <a href="${SITE.orderUrl}">Order direct</a> or call <a href="tel:+442077946957">${SITE.phone}</a>.</p>`;
    console.error(e);
    return;
  }

  tabs.innerHTML = menu.sections.map((s) => `<a href="#${esc(s.id)}" data-tab="${esc(s.id)}">${esc(s.name)}</a>`).join("");

  host.innerHTML = menu.sections.map((s) => `
    <section class="menu-section" id="${esc(s.id)}" aria-labelledby="h-${esc(s.id)}">
      <div class="menu-section-head">
        <h2 id="h-${esc(s.id)}">${esc(s.name)}</h2>
      </div>
      ${s.note ? `<p class="section-note">${esc(s.note)}</p>` : ""}
      <ul class="menu-list">
        ${s.items.map((i) => {
          const price = i.options
            ? i.options.map((o) => `${esc(o.name)} ${money(o.price)}`).join(" · ")
            : "";
          const extras = i.extras ? `Add: ${i.extras.map((x) => `${esc(x.name.replace(/^Add /, ""))} +${money(x.price)}`).join(", ")}` : "";
          const search = `${i.num} ${i.name} ${i.description}`.toLowerCase();
          return `<li class="menu-item" data-veg="${i.vegetarian}" data-spicy="${i.spicy}" data-search="${esc(search)}"${i.placeholder ? ' data-placeholder="true"' : ""}>
            <span class="num">${esc(i.num)}</span>
            <h3>${esc(i.name)}${tagsHtml(i)}</h3>
            <span class="price">${i.options ? "from " : ""}${money(i.price)}</span>
            ${i.description ? `<p class="desc">${esc(i.description)}</p>` : ""}
            ${price ? `<p class="desc">${price}</p>` : ""}
            ${extras ? `<p class="extras">${extras}</p>` : ""}
          </li>`;
        }).join("")}
      </ul>
      <div class="section-cta"><a class="btn btn-order btn-sm" href="${SITE.orderUrl}">Order ${esc(s.name.toLowerCase())} direct</a></div>
    </section>`).join("") + '<p class="no-results" id="no-results" hidden>No dishes match. Try another search, or just call and ask: we\'re happy to cook things that aren\'t on the menu.</p>';

  const allergen = document.getElementById("allergen-text");
  if (allergen) allergen.textContent = menu.allergenNotice;

  initMenuFilters();
  initScrollSpy();
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
}

function initMenuFilters() {
  const vegBtn = document.getElementById("filter-veg");
  const mildBtn = document.getElementById("filter-mild");
  const search = document.getElementById("menu-search");
  const apply = () => {
    const veg = vegBtn.getAttribute("aria-pressed") === "true";
    const mild = mildBtn.getAttribute("aria-pressed") === "true";
    const q = search.value.trim().toLowerCase();
    let any = false;
    document.querySelectorAll(".menu-section").forEach((sec) => {
      let shown = 0;
      sec.querySelectorAll(".menu-item").forEach((li) => {
        const ok = (!veg || li.dataset.veg === "true") && (!mild || li.dataset.spicy !== "true") && (!q || li.dataset.search.includes(q));
        li.hidden = !ok;
        if (ok) shown++;
      });
      sec.hidden = shown === 0;
      document.querySelector(`[data-tab="${sec.id}"]`).hidden = shown === 0;
      if (shown) any = true;
    });
    document.getElementById("no-results").hidden = any;
  };
  [vegBtn, mildBtn].forEach((b) => b.addEventListener("click", () => {
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    apply();
  }));
  search.addEventListener("input", apply);
}

function initScrollSpy() {
  const tabBar = document.querySelector(".menu-tabs .wrap");
  const setActive = (id) => {
    document.querySelectorAll(".menu-tabs a").forEach((a) => {
      const on = a.dataset.tab === id;
      a.classList.toggle("active", on);
      if (on) {
        const left = a.offsetLeft - tabBar.clientWidth / 2 + a.clientWidth / 2;
        tabBar.scrollTo({ left, behavior: "smooth" });
      }
    });
  };
  const onScroll = () => {
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) + 80;
    let current = null;
    document.querySelectorAll(".menu-section:not([hidden])").forEach((s) => {
      if (s.getBoundingClientRect().top - offset <= 0) current = s.id;
    });
    current ??= document.querySelector(".menu-section:not([hidden])")?.id;
    if (current && current !== onScroll.last) { onScroll.last = current; setActive(current); }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

document.addEventListener("DOMContentLoaded", () => {
  renderStatus();
  initNav();
  renderFeatured();
  renderMenu();
});
