// Writes the page's script-built content into index.html, so readers without
// JavaScript (search engines, link previews, fetch tools) see the full page.
// main.js still rebuilds these parts on load, so the two always match.
// Run after changing content.js:  node tools/prerender.js
const fs = require("fs");
const path = require("path");
const http = require("http");
const { chromium } = require("playwright");

const ROOT = path.join(__dirname, "..");
const FILE = path.join(ROOT, "index.html");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json" };

const serve = () => new Promise((ok) => {
  const s = http.createServer((req, res) => {
    const p = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]) === "/" ? "index.html" : decodeURIComponent(req.url.split("?")[0]));
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { "content-type": TYPES[path.extname(p)] || "application/octet-stream" });
    fs.createReadStream(p).pipe(res);
  }).listen(0, () => ok(s));
});

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

(async () => {
  const server = await serve();
  const browser = await chromium.launch();
  const page = await browser.newPage({ reducedMotion: "reduce" }) /* no animation state in the snapshot */;
  // Keep the snapshot free of live data: no GitHub, status or analytics calls.
  await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForTimeout(800);

  const parts = await page.evaluate(() => {
    const out = { list: {}, bind: {} };
    document.querySelectorAll("[data-list]").forEach((el) => {
      const c = el.cloneNode(true);
      // Drop state the script adds after load (reveal animations, focus, live badges).
      c.querySelectorAll(".in, .is-in, .shown").forEach((x) => x.classList.remove("in", "is-in", "shown"));
      out.list[el.dataset.list] = c.innerHTML.trim();
    });
    document.querySelectorAll("[data-bind]").forEach((el) => { out.bind[el.dataset.bind] = el.innerHTML; });
    return out;
  });
  await browser.close();
  server.close();

  let html = fs.readFileSync(FILE, "utf8");
  const put = (attr, key, inner) => {
    // <tag ... attr="key" ...>OLD</tag>   OLD is either empty or a previous <!--pre-->…<!--/pre--> block
    const re = new RegExp(`(<([a-z0-9]+)\\b[^>]*\\b${attr}="${esc(key)}"[^>]*>)(?:<!--pre-->[\\s\\S]*?<!--/pre-->)*(</\\2>)`);
    if (!re.test(html)) return false;
    html = html.replace(re, (_, open, _t, close) => inner ? `${open}<!--pre-->${inner}<!--/pre-->${close}` : `${open}${close}`);
    return true;
  };
  const done = [];
  for (const [k, v] of Object.entries(parts.list)) if (put("data-list", k, v)) done.push(k);
  for (const k of ["year", "name"]) if (parts.bind[k] != null && put("data-bind", k, parts.bind[k])) done.push(k);
  fs.writeFileSync(FILE, html);
  console.log("prerendered:", done.join(", "));
})().catch((e) => { console.error(e); process.exit(1); });
