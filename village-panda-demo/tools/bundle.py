"""Bundle the static site into one self-contained HTML file with hash routing."""
import sys, os, re, base64, json
R, OUT = sys.argv[1], sys.argv[2]
rd = lambda p: open(os.path.join(R, p), encoding="utf-8").read()
def data_uri(path, mime):
    return f"data:{mime};base64," + base64.b64encode(open(os.path.join(R, path), "rb").read()).decode()
MIME = {".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2"}

pages = {"home": rd("index.html"), "menu": rd("menu.html"), "about": rd("about.html"), "contact": rd("contact.html")}
idx = pages["home"]
head = idx[:idx.index("<body>")]
header = re.search(r'<div class="concept-note">.*?</header>\n', idx, re.S).group(0)
footer = re.search(r'<footer class="site-footer">.*?</div>\n(?=<script)', idx, re.S).group(0)
mains = {k: re.search(r"<main>(.*?)</main>", v, re.S).group(1) for k, v in pages.items()}

css = rd("css/styles.css")
css = re.sub(r'url\("\.\./(fonts/[^"]+)"\)', lambda m: f'url("{data_uri(m.group(1), "font/woff2")}")', css)
js = rd("js/site.js").replace('href="menu.html#${', 'href="#${')
menu = json.loads(rd("data/menu.json"))

body = header + "".join(f'<main data-page="{k}"{"" if k == "home" else " hidden"}>{v}</main>\n' for k, v in mains.items()) + footer
body = body.replace('href="index.html"', 'href="#home"').replace('href="menu.html"', 'href="#menu"') \
           .replace('href="about.html"', 'href="#about"').replace('href="contact.html"', 'href="#contact"') \
           .replace(' aria-current="page"', "")

head = re.sub(r'<link rel="preload"[^>]+>\n', "", head)
head = head.replace('<link rel="stylesheet" href="css/styles.css">', f"<style>\n{css}\n</style>")
head = head.replace("<title>The Village Panda · Chinese takeaway, Belsize Park</title>", "<title>The Village Panda (concept preview)</title>")
html = head + "<body>\n" + body

def inline_img(m):
    path = m.group(1)
    return f'src="{data_uri(path, MIME[os.path.splitext(path)[1]])}"'
html = re.sub(r'src="(img/[^"]+)"', inline_img, html)
html = html.replace('href="img/favicon.png"', f'href="{data_uri("img/favicon.png", "image/png")}"')
for f in menu.get("featured", []):
    f["image"] = data_uri(f["image"], MIME[os.path.splitext(f["image"])[1]])

router = """
(function () {
  const pages = [...document.querySelectorAll("main[data-page]")];
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || "home";
    let page = pages.find((p) => p.dataset.page === h);
    let target = null;
    if (!page) {
      target = document.getElementById(h);
      page = target ? target.closest("main[data-page]") : pages[0];
    }
    pages.forEach((p) => (p.hidden = p !== page));
    document.querySelectorAll("#site-nav a").forEach((a) => {
      if (a.getAttribute("href") === "#" + page.dataset.page) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    document.getElementById("site-nav").classList.remove("open");
    if (target) target.scrollIntoView({ behavior: "instant" }); else window.scrollTo(0, 0);
    window.dispatchEvent(new Event("scroll"));
  }
  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", () => setTimeout(route, 0));
})();
"""
html += f"<script>window.__MENU = {json.dumps(menu, ensure_ascii=False)};</script>\n<script>\n{js}\n{router}</script>\n</body>\n</html>\n"
open(OUT, "w", encoding="utf-8").write(html)
print(OUT, round(len(html) / 1e6, 2), "MB")
