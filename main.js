(() => {
  const P = window.PORTFOLIO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const real = (u) => !!u && u !== "#";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) document.documentElement.classList.add("js");
  const curTheme = () => document.documentElement.dataset.theme || "light";
  const setTheme = (t) => {
    document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch {}
    $$("[data-theme-toggle]").forEach((b) => { b.setAttribute("aria-pressed", String(t === "dark")); });
  };
  $$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => setTheme(curTheme() === "dark" ? "light" : "dark")));
  setTheme(curTheme());

  /* ---------- text bindings ---------- */
  const eyebrow = [P.role, P.location, P.available].filter(Boolean).join(" · ");
  const binds = { name: P.name, domain: (P.domain || "").replace(/\.$/, ""), eyebrow, intro: P.intro, year: new Date().getFullYear() };
  $$("[data-bind]").forEach((el) => { const v = binds[el.dataset.bind]; if (v != null) el.textContent = v; });
  $$("[data-bind-href]").forEach((el) => { const u = P[el.dataset.bindHref]; real(u) ? (el.href = u) : el.remove(); });
  // eyebrow wraps only between its parts, never mid-phrase
  const eb = $('[data-bind="eyebrow"]');
  if (eb) eb.innerHTML = [P.role, P.location, P.available].filter(Boolean).map((t) => `<span class="nw">${esc(t)}</span>`).join(" · ");
  if (P.name) document.title = `${P.name} · ${P.role || "Portfolio"}`;

  // headline: one span per line; the last word of the last line is the accent
  const lines = P.headline?.length ? P.headline : ["I design it.", "Then I", "build it."];
  $(".display").innerHTML = lines.map((l, i) => {
    if (i < lines.length - 1) return `<span class="line">${esc(l)}</span>`;
    const w = l.trim().split(" "), last = w.pop();
    return `<span class="line">${esc(w.join(" "))}${w.length ? " " : ""}<span class="accent">${esc(last)}</span></span>`;
  }).join("");

  /* ---------- lists ---------- */
  const fill = (key, html) => { const el = $(`[data-list="${key}"]`); if (el) el.innerHTML = html; return el; };
  const hideSection = (id) => { $(`#${id}`)?.remove(); $(`.nav a[href="#${id}"]`)?.remove(); };

  const projects = P.projects || [];
  if (!projects.length) hideSection("work");
  fill("projects", projects.map((p, i) => {
    const h = (i * 67 + 14) % 360;
    const L = p.logic || {};
    const flow = (L.flow || []).map((n, j) => `${j ? `<span class="wire"><span>${esc(L.links?.[j - 1] || "")}</span></span>` : ""}<div class="node"><b>${esc(n[0])}</b>${esc(n[1] || "")}</div>`).join("");
    const ui = p.phones?.length
      ? `<div class="shot phones" style="--h:${h}">${p.phones.map((s, j) => `<img src="${esc(s.src)}" alt="${esc(s.alt || `${p.title} screen ${j + 1}`)}" loading="lazy" decoding="async" width="1082" height="2202">`).join("")}</div>`
      : p.image
      ?`<div class="shot cover"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || `${p.title}: landing page and the product in use`)}" loading="lazy" decoding="async" width="1232" height="600"></div>`
      : `<div class="shot" style="--h:${h}"><div class="shot-bar"><i></i><i></i><i></i></div><div class="shot-title">${esc(p.title)}</div><div class="shot-grid"><i></i><i></i><i></i></div></div>`;
    const links = [real(p.caseUrl) && `<a class="link primary" href="${esc(p.caseUrl)}">Case study →</a>`,
                   real(p.live) && `<a class="link${real(p.caseUrl) ? "" : " primary"}" href="${esc(p.live)}" target="_blank" rel="noopener">Live Demo ↗</a>`,
                   real(p.code) && `<a class="link" href="${esc(p.code)}" target="_blank" rel="noopener">GitHub ↗</a>`].filter(Boolean).join("");
    return `<article class="card reveal" data-xr="article.card" aria-labelledby="p${i}">
      <div class="card-top">
        <div class="seg" role="group" aria-label="${esc(p.title)} view">
          <button type="button" aria-pressed="true" data-view="ui">UI</button>
          <button type="button" aria-pressed="false" data-view="logic" ${L.flow ? "" : "disabled"}>Logic</button>
        </div>

      </div>
      <div class="view ui-view">${ui}</div>
      <div class="view logic-view">
        <div class="flow">${flow}</div>
        ${L.extra ? `<div class="extra"><span class="stem"></span><div class="node"><b>${esc(L.extra[0])}</b>${esc(L.extra[1] || "")}</div></div>` : ""}
        <div class="logic-foot"><p>${esc(L.note || "")}</p>${L.metric ? `<div><b>${esc(L.metric)}</b>measured</div>` : ""}</div>
      </div>
      <div class="card-meta">
        <p class="kind">${esc([p.type, p.year].filter(Boolean).join(" · "))}</p>
        ${p.statusCheck && real(p.live) ? `<p class="status" data-status="${esc(p.live)}"><i aria-hidden="true"></i><span>Live site</span></p>` : ""}
        <h3 id="p${i}">${esc(p.title)}</h3>
        ${p.problem || p.built
          ? `<dl class="desc pb">${p.problem ? `<div><dt>Problem</dt><dd>${esc(p.problem)}</dd></div>` : ""}${p.built ? `<div><dt>What I built</dt><dd>${esc(p.built)}</dd></div>` : ""}</dl>`
          : `<p class="desc">${esc(p.description)}</p>`}
        <div class="meta-row"><div class="chips">${(p.stack || []).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div><div class="links">${links}</div></div>
      </div>
    </article>`;
  }).join(""));
  // the wall: a scrolling row, turned so the first project starts in the middle
  const half = Math.floor(projects.length / 2), turned = projects.map((_, i) => projects[(i + projects.length - half) % projects.length]);
  fill("wall", turned.filter((p) => p.image).map((p) => { const own = real(p.caseUrl), u = own ? p.caseUrl : p.live;
    return `<li><${real(u) ? `a href="${esc(u)}"${own ? "" : ' target="_blank" rel="noopener"'}` : "div"} class="wall-card" draggable="false"><img src="${esc(p.image)}" alt="" width="1232" height="600" loading="lazy" decoding="async" draggable="false"><b>${esc(p.title)}</b><small>${esc(p.type)}</small></${real(u) ? "a" : "div"}></li>`; }).join(""));
  $$(".card").forEach((card) => card.addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]"); if (!b || b.disabled) return;
    const logic = b.dataset.view === "logic";
    card.classList.toggle("is-logic", logic);
    $$("[data-view]", card).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));

  const quotes = (P.testimonials || []).filter((t) => t && t.quote && t.name);
  if (quotes.length) {
    fill("testimonials", quotes.map((t) => `<figure class="quote reveal"><blockquote>“${esc(t.quote)}”</blockquote><figcaption><b>${esc(t.name)}</b>${t.role ? `<span>${esc(t.role)}</span>` : ""}</figcaption></figure>`).join(""));
    $("#words").hidden = false;
  }

  const about = P.about || [];
  fill("about", about.map((t) => `<p>${esc(t)}</p>`).join(""));
  fill("stats", (P.stats || []).map((s) => `<div class="reveal"><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join(""));
  fill("process", (P.process || []).map((s) => `<li class="reveal"><b>${esc(s.step)}</b><p>${esc(s.text)}</p></li>`).join(""));
  const exp = P.experience || [];
  fill("experience", exp.map((x) => `<li class="reveal"><span class="period">${esc(x.period)}</span><b>${esc(x.role)}<small>${esc(x.org)}</small></b><p>${esc(x.text)}</p></li>`).join(""));
  if (!exp.length) { $("[data-journey]")?.remove(); $(".journey")?.remove(); }
  if (!(P.stats || []).length) $(".stats")?.remove();
  if (!(P.process || []).length) $(".process")?.remove();
  if (!about.length && !exp.length && !(P.stats || []).length) hideSection("about");

  const skills = (P.skills || []).map((g) => typeof g === "string" ? { group: "Tools", items: [g] } : g).filter((g) => g.items?.length);
  if (!skills.length) hideSection("stack");
  fill("skills", skills.map((g) => `<div class="stack-row reveal"><h3>${esc(g.group)}</h3><ul>${g.items.map((s) => { const [name, ic] = String(s).split("|"); return `<li>${ic ? `<span class="sk-ic" style="--i:url('/img/icons/${esc(ic)}.svg')" aria-hidden="true"></span>` : ""}${esc(name)}</li>`; }).join("")}</ul></div>`).join(""));

  /* ---------- toast + copy ---------- */
  const toast = $(".toast"); let tt;
  const say = (msg) => { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 2200); };
  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); }
    catch { const t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0"; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    say(`Copied ${text}`);
  };

  /* ---------- X-ray mode (whole page) ---------- */
  const xrBtn = $("[data-xray-toggle]");
  const setXray = (on) => {
    document.body.classList.toggle("bp", on); xrBtn.setAttribute("aria-pressed", String(on));
    say(on ? "X-ray on: every component is labelled. Press X to turn off." : "X-ray off");
  };
  xrBtn.addEventListener("click", () => setXray(!document.body.classList.contains("bp")));

  /* ---------- commands (⌘K palette) ---------- */
  const cmds = [];
  // Sections first, named like the nav links: on narrow screens this menu replaces them.
  $$("main > section[id]").filter((s) => s.id !== "top" && !s.hidden).forEach((s) =>
    cmds.push({ g: "Go to", ic: "#", label: $(`.nav nav a[href="#${s.id}"]`)?.textContent || s.id[0].toUpperCase() + s.id.slice(1), k: "→", nav: true, run: () => s.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }) }));
  cmds.push({ g: "Go to", ic: "✎", label: "Read my notes", k: "→", nav: true, run: () => { location.href = "/notes"; } });
  if (P.askEnabled) cmds.push({ g: "Go to", ic: "?", label: "Ask an AI about me", k: "↵", nav: true, run: () => window.__openAsk?.() });
  cmds.push({ g: "Go to", ic: "◐", label: "Switch light / dark mode", k: "D", nav: true, run: () => setTheme(curTheme() === "dark" ? "light" : "dark") });
  cmds.push({ g: "Go to", ic: "⌖", label: "Toggle X-ray mode", k: "X", nav: true, run: () => setXray(!document.body.classList.contains("bp")) });
  if (P.email) {
    cmds.push({ g: "Contact", ic: "@", label: `Copy email · ${P.email}`, k: "↵", run: () => copy(P.email) });
    cmds.push({ g: "Contact", ic: "✉", label: "Write me an email", k: "↗", href: `mailto:${P.email}` });
  }
  if (real(P.bookingUrl)) cmds.push({ g: "Contact", ic: "◷", label: "Book a 15-min call", k: "↗", href: P.bookingUrl, ext: true });
  if (real(P.resumeUrl)) cmds.push({ g: "Contact", ic: "⤓", label: "Download CV (PDF)", k: "↓", href: P.resumeUrl, ext: true });
  (P.socials || []).filter((s) => real(s.url)).forEach((s) => cmds.push({ g: "Elsewhere", ic: s.label.slice(0, 2), label: s.label, k: "↗", href: s.url, ext: true }));

  const cmdHTML = (c, i, tag = "button", extra = "") => {
    const inner = `<span class="lbl"><span class="ic" aria-hidden="true">${esc(c.ic)}</span>${esc(c.label)}</span><span class="k" aria-hidden="true">${esc(c.k)}</span>`;
    return c.href && tag !== "li"
      ? `<a class="cmd" href="${esc(c.href)}" ${c.ext ? 'target="_blank" rel="noopener"' : ""} data-i="${i}">${inner}</a>`
      : `<${tag} class="cmd" ${tag === "button" ? 'type="button"' : ""} data-i="${i}" ${extra}>${inner}</${tag}>`;
  };
  const runCmd = (c) => { if (c.href) { c.ext ? window.open(c.href, "_blank", "noopener") : (location.href = c.href); } else c.run?.(); };
  const grouped = (list, fn) => { let g = ""; return list.map((c) => (c.g !== g ? `<li class="cmd-group" role="presentation">${esc((g = c.g))}</li>` : "") + fn(c)).join(""); };

  fill("reach", [...(P.socials || []), { label: "Download CV", url: P.resumeUrl }].filter((s) => real(s.url))
    .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join(""));

  const pal = $(".palette"), input = $("input", pal), list = $(".pal-list"), empty = $(".pal-empty");
  let shown = [], active = 0;
  const renderPal = () => {
    const q = input.value.trim().toLowerCase();
    shown = cmds.filter((c) => !q || `${c.g} ${c.label}`.toLowerCase().includes(q));
    active = Math.min(active, Math.max(shown.length - 1, 0));
    list.innerHTML = grouped(shown, (c) => { const i = shown.indexOf(c); return cmdHTML(c, i, "li", `role="option" id="opt${i}" aria-selected="${i === active}"`); });
    $$("li.cmd", list).forEach((li) => li.classList.toggle("active", +li.dataset.i === active));
    empty.hidden = shown.length > 0;
    input.setAttribute("aria-activedescendant", shown.length ? `opt${active}` : "");
    $(`#opt${active}`)?.scrollIntoView({ block: "nearest" });
  };
  const openPal = () => { if (pal.open) return; input.value = ""; active = 0; renderPal(); pal.showModal(); input.focus(); };
  const closePal = () => pal.open && pal.close();
  $$("[data-open-palette]").forEach((b) => b.addEventListener("click", openPal));
  $("[data-close-palette]").addEventListener("click", closePal);
  pal.addEventListener("click", (e) => { if (e.target === pal) closePal(); const li = e.target.closest("li.cmd"); if (li) { closePal(); runCmd(shown[li.dataset.i]); } });
  input.addEventListener("input", () => { active = 0; renderPal(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!shown.length) return; active = (active + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length; renderPal(); }
    if (e.key === "Enter" && shown[active]) { e.preventDefault(); const c = shown[active]; closePal(); runCmd(c); }
  });
  addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.open ? closePal() : openPal(); return; }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if (!typing && !pal.open && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "x") setXray(!document.body.classList.contains("bp"));
    if (!typing && !pal.open && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "d") setTheme(curTheme() === "dark" ? "light" : "dark");
  });

  /* ---------- live HUD (real browser measurements) ---------- */
  const hud = (k, v) => $$(`[data-hud="${k}"]`).forEach((el) => (el.textContent = v));
  let cls = 0, loadS = null;
  try {
    new PerformanceObserver((l) => { l.getEntries().forEach((e) => { if (!e.hadRecentInput) cls += e.value; }); hud("cls", cls.toFixed(2)); status(); })
      .observe({ type: "layout-shift", buffered: true });
    hud("cls", "0.00");
  } catch { hud("cls", "n/a"); }
  const weigh = () => {
    const all = [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")];
    const bytes = all.reduce((s, e) => s + (e.transferSize || e.encodedBodySize || 0), 0);
    hud("weight", bytes ? `${Math.max(1, Math.round(bytes / 1024))}kb` : "—");
  };
  const status = () => {
    if (loadS == null) return;
    const ok = loadS < 2.5 && cls < 0.1;
    $$('[data-hud="status"]').forEach((el) => { el.textContent = ok ? "● All good" : "● Could be faster"; el.className = `hud-status ${ok ? "good" : "slow"}`; });
  };
  const onLoad = () => setTimeout(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    loadS = (nav && nav.loadEventEnd > 0 ? nav.loadEventEnd : performance.now()) / 1000;
    hud("load", `${loadS.toFixed(2)}s`); weigh(); status();
    setTimeout(weigh, 2500);
  }, 0);
  document.readyState === "complete" ? onLoad() : addEventListener("load", onLoad);
  let frames = 0, t0 = performance.now();
  const tick = (t) => { frames++; if (t - t0 >= 1000) { hud("fps", String(Math.round((frames * 1000) / (t - t0)))); frames = 0; t0 = t; } requestAnimationFrame(tick); };
  requestAnimationFrame(tick);

  /* ---------- the X-ray lens ---------- */
  const hero = $(".hero"), heroIn = $("[data-hero]"), layer = $(".xr-layer"), ring = $(".xr-ring");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  let ann, cur = { x: 0, y: 0 }, goal = { x: 0, y: 0 }, rest = { x: 0, y: 0 }, R = 220, goalR = R, restR = R, dragR = R, small = false, target = null, raf = 0, built = false;
  const px = (v) => parseFloat(v) || 0;
  const build = () => {
    layer.innerHTML = "";
    const clone = heroIn.cloneNode(true);
    clone.removeAttribute("data-hero"); clone.classList.add("bp");
    $$("[id]", clone).forEach((n) => n.removeAttribute("id"));
    ann = document.createElement("div"); ann.className = "xr-ann";
    layer.append(clone, ann);
    // rest in the empty space right of the headline, shrinking if that space is narrow
    // (measured on the lens copy, because the real lines are still springing in)
    const b = hero.getBoundingClientRect(), h = $(".display").getBoundingClientRect();
    small = innerWidth <= 760;
    const lines = $$(".display .line", clone).slice(small ? 1 : 0); // on a phone it sits beside the two shorter lines
    const textRight = Math.max(...lines.map((l) => { const r = document.createRange(); r.selectNodeContents(l); return r.getBoundingClientRect().right; })) - b.left;
    const free = b.width - textRight;
    if (small) {
      const top = lines[0].getBoundingClientRect().top - b.top, tall = lines[1].getBoundingClientRect().bottom - b.top - top;
      R = Math.round(Math.min(free / 2 - 8, tall / 2)); rest = { x: b.width - free / 2, y: top + tall / 2 };
    } else {
      R = Math.round(Math.min(230, Math.max(150, innerWidth * 0.16), Math.max(110, free / 2 - 16)));
      rest = { x: b.width - Math.max(R + 16, free / 2), y: h.top - b.top + h.height / 2 };
    }
    restR = goalR = R; dragR = small ? Math.max(R, 92) : R; // a small lens grows while it is in use
    cur = { ...rest }; goal = { ...rest };
    built = true; annotate($(".display")); move();
  };
  const annotate = (el) => {
    if (!el || el === target) return; target = el;
    const b = hero.getBoundingClientRect(), r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    const x = r.left - b.left, y = r.top - b.top, fs = px(cs.fontSize);
    const textual = /^(H1|H2|P)$/.test(el.tagName);
    const spec = textual
      ? `<b>${esc(el.dataset.xr.replace(/^\w+/, ""))}</b> {\n  font: <i>${cs.fontWeight} ${Math.round(fs)}px/${(px(cs.lineHeight) / fs || 1.2).toFixed(2)}</i>;\n  letter-spacing: <i>${(px(cs.letterSpacing) / fs).toFixed(2)}em</i>;\n  width: <i>${Math.round(r.width)}px</i>;\n}`
      : `<b>${esc(el.dataset.xr.replace(/^\w+/, ""))}</b> {\n  display: <i>${cs.display}</i>;\n  ${cs.gap !== "normal" ? `gap: <i>${cs.gap}</i>;` : `padding: <i>${cs.padding}</i>;`}\n  radius: <i>${cs.borderRadius}</i>;\n  size: <i>${Math.round(r.width)} × ${Math.round(r.height)}</i>;\n}`;
    ann.innerHTML = `<div class="xr-box" style="left:${x - 4}px;top:${y - 4}px;width:${r.width + 8}px;height:${r.height + 8}px"></div>
      <span class="xr-tag" style="left:${x - 4}px;top:${Math.max(0, y - 28)}px">&lt;${esc(el.dataset.xr)}&gt; · ${Math.round(r.width)} × ${Math.round(r.height)}</span>
      <div class="xr-spec" data-spec>${spec}</div>`;
    placeSpec();
  };
  const placeSpec = () => { const s = $("[data-spec]", ann); if (s) { s.style.left = `${cur.x - R * 0.62}px`; s.style.top = `${cur.y + R * (R < 170 ? -0.3 : 0.12)}px`; } };
  const move = () => {
    layer.style.setProperty("--lx", `${cur.x}px`); layer.style.setProperty("--ly", `${cur.y}px`);
    layer.style.setProperty("--lr", `${R}px`); ring.style.setProperty("--lr", `${R}px`);
    ring.style.setProperty("--lxp", `${cur.x}px`); ring.style.setProperty("--lyp", `${cur.y}px`);
    placeSpec();
  };
  const loop = () => {
    const k = reduced ? 1 : 0.2;
    cur.x += (goal.x - cur.x) * k; cur.y += (goal.y - cur.y) * k; R += (goalR - R) * k; move();
    raf = Math.abs(goal.x - cur.x) + Math.abs(goal.y - cur.y) + Math.abs(goalR - R) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  const enableLens = () => {
    build(); layer.classList.add("on"); ring.classList.add("on");
  };
  let mouse = null; // last mouse position over the hero, so scrolling keeps the lens under it
  const goHome = () => { mouse = null; goal = { ...rest }; goalR = restR; annotate($(".display")); if (!raf) raf = requestAnimationFrame(loop); };
  const follow = () => {
    const el = document.elementFromPoint(mouse.x, mouse.y);
    if (!el || !hero.contains(el)) return goHome();
    const b = hero.getBoundingClientRect(), hit = el.closest("[data-xr]");
    goal = { x: mouse.x - b.left, y: mouse.y - b.top };
    if (hit && heroIn.contains(hit)) annotate(hit);
    if (!raf) raf = requestAnimationFrame(loop);
  };
  hero.addEventListener("pointermove", (e) => {
    if (!built || e.pointerType !== "mouse") return;
    mouse = { x: e.clientX, y: e.clientY }; follow();
  });
  addEventListener("scroll", () => { if (built && mouse) follow(); }, { passive: true });
  // no mouse: the lens glides to a tap on the hero, then goes back to its place
  let back; hero.addEventListener("click", (e) => {
    if (!built || e.pointerType === "mouse" || !e.clientX || e.target.closest("a, button")) return;
    goalR = dragR; mouse = { x: e.clientX, y: e.clientY }; follow(); clearTimeout(back); back = setTimeout(goHome, 2500);
  });
  // a finger drags the lens. Only a touch that starts on the lens does this, so the page still scrolls everywhere else
  let grab = null;
  if (navigator.maxTouchPoints > 0) $("span", ring).textContent = "⌖ Drag me";
  hero.addEventListener("touchstart", (e) => {
    const t = e.touches[0], b = hero.getBoundingClientRect(), x = t.clientX - b.left, y = t.clientY - b.top;
    grab = built && ring.offsetWidth && e.touches.length === 1 && Math.hypot(x - cur.x, y - cur.y) < R + 10
      ? { x: small ? 0 : cur.x - x, y: small ? -dragR * 0.8 : cur.y - y } : null; // on a phone the lens floats above the finger
  }, { passive: true });
  hero.addEventListener("touchmove", (e) => {
    if (!grab) return;
    if (e.cancelable) e.preventDefault(); // drag the lens, not the page
    clearTimeout(back); mouse = null; goalR = dragR;
    const t = e.touches[0], b = hero.getBoundingClientRect(), clamp = (v, max) => Math.min(max, Math.max(0, v));
    goal = { x: clamp(t.clientX - b.left + grab.x, b.width), y: clamp(t.clientY - b.top + grab.y, b.height) };
    const hit = document.elementFromPoint(goal.x + b.left, goal.y + b.top)?.closest("[data-xr]");
    if (hit && heroIn.contains(hit)) annotate(hit);
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: false });
  const drop = () => { if (grab) { grab = null; clearTimeout(back); back = setTimeout(goHome, 2500); } };
  hero.addEventListener("touchend", drop); hero.addEventListener("touchcancel", drop);
  // leaving the hero sends the lens back, so it never parks on the headline
  hero.addEventListener("pointerleave", (e) => { if (built && e.pointerType === "mouse") goHome(); });
  // (width only: a phone's address bar sliding away also counts as a resize)
  let rt, rw = innerWidth; addEventListener("resize", () => { if (innerWidth === rw) return; rw = innerWidth; clearTimeout(rt); rt = setTimeout(() => { target = null; enableLens(); }, 150); });
  // wait for the headline's font, so the lens appears once, in the right place
  const fontIn = document.fonts?.load('800 100px "Geist"').catch(() => {});
  Promise.race([fontIn, new Promise((ok) => setTimeout(ok, 2500))]).then(() => { target = null; enableLens(); });
  // keep the HUD numbers inside the lens copy in sync (they are written to every [data-hud] node)

  /* ---------- nav + reveal ---------- */

  /* ---------- live UniCommand status: timed from the visitor's own browser ---------- */
  $$("[data-status]").forEach((el) => {
    const check = async () => {
      const t0 = performance.now();
      try {
        await fetch(el.dataset.status, { method: "HEAD", mode: "no-cors", cache: "no-store" });
        const ms = Math.round(performance.now() - t0);
        el.classList.add("up"); $("span", el).textContent = `Up now · answered in ${ms} ms`;
        el.title = "Checked live from your browser just now";
      } catch { /* the visitor's network may block it; keep the plain "Live site" label */ }
    };
    if (!("IntersectionObserver" in window)) return check();
    const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { o.disconnect(); check(); } });
    o.observe(el);
  });

  /* ---------- latest on GitHub (public events, cached 10 min per visit) ---------- */
  const gh = $("[data-gh]");
  if (gh && P.github) {
    const ago = (d) => { const m = Math.round((Date.now() - new Date(d)) / 60000);
      return m < 60 ? `${Math.max(1, m)} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };
    const show = (ev) => {
      const repo = ev.repo.split("/")[1]; const name = (P.repoNames || {})[repo] || repo;
      $("span", gh).innerHTML = `Latest push: <b>${esc(name)}</b> · ${esc(ago(ev.at))}`; gh.classList.add("has-push");
    };
    const load = async () => {
      try {
        const c = JSON.parse(sessionStorage.getItem("gh") || "null");
        if (c && Date.now() - c.t < 600000) return c.ev && show(c.ev);
        const r = await fetch(`https://api.github.com/users/${P.github}/events/public?per_page=30`);
        if (!r.ok) return;
        const e = (await r.json()).find((x) => x.type === "PushEvent");
        const ev = e ? { repo: e.repo.name, at: e.created_at } : null;
        sessionStorage.setItem("gh", JSON.stringify({ t: Date.now(), ev })); if (ev) show(ev);
      } catch { /* keep the plain GitHub link */ }
    };
    const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { o.disconnect(); load(); } }, { rootMargin: "300px" });
    o.observe(gh);
  }

  /* ---------- "Ask about me" chat (answers come from /api/ask, which only knows this portfolio) ---------- */
  if (!P.askEnabled) { $("#ask")?.remove(); $("[data-ask-open]")?.remove(); }
  const ask = $("#ask");
  if (ask) {
    const log = $("[data-ask-log]"), f = $("[data-ask-form]"), q = $("#ask-q"), chips = $("[data-ask-chips]");
    const hist = []; let busy = false;
    const linkify = (t) => esc(t).replace(/https?:\/\/[^\s)]+[^\s).,]/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/, "").replace(/^(davidemmanuel-dev|dev-portfolio-site-jordan-david)\.vercel\.app/, "")||"/"}</a>`).replace(/\n/g, "<br>");
    const add = (role, html) => { const p = document.createElement("p"); p.className = `ask-msg ${role}`; p.innerHTML = html; log.append(p); log.scrollTop = log.scrollHeight; return p; };
    const sendQ = async (text) => {
      text = text.trim().slice(0, 300); if (!text || busy) return;
      busy = true; chips?.remove(); add("me", esc(text)); hist.push({ role: "user", content: text });
      const wait = add("bot wait", "<span></span><span></span><span></span>"); wait.setAttribute("aria-label", "Thinking");
      try {
        const r = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: hist.slice(-6) }) });
        const d = await r.json().catch(() => ({}));
        if (!r.ok || !d.answer) throw new Error(d.error || "");
        wait.className = "ask-msg bot"; wait.removeAttribute("aria-label"); wait.innerHTML = linkify(d.answer); hist.push({ role: "assistant", content: d.answer });
      } catch (e) {
        hist.pop(); wait.className = "ask-msg bot err"; wait.removeAttribute("aria-label");
        wait.innerHTML = `${esc(e.message || "Couldn't get an answer right now.")} You can also email <a href="mailto:${esc(P.email)}">${esc(P.email)}</a>.`;
      }
      log.scrollTop = log.scrollHeight; busy = false;
    };
    const openAsk = () => { ask.show(); document.body.classList.add("ask-open"); q.focus(); };
    const closeAsk = () => { ask.close(); document.body.classList.remove("ask-open"); $("[data-ask-open]")?.focus(); };
    $("[data-ask-open]")?.addEventListener("click", () => (ask.open ? closeAsk() : openAsk()));
    // keep the button clear of the hero's buttons until the visitor scrolls past them
    const fab = $("[data-ask-open]"), heroEl = $(".hero");
    const placeFab = () => fab?.classList.toggle("away", !!heroEl && scrollY < heroEl.offsetHeight * .6);
    addEventListener("scroll", placeFab, { passive: true }); placeFab();
    // the button's eyes follow the pointer
    const eyes = $(".eyes");
    if (eyes && !reduced) {
      const look = (e) => {
        const r = eyes.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, k = 3.5 / Math.max(24, Math.hypot(dx, dy));
        eyes.style.setProperty("--ex", `${(dx * k).toFixed(1)}px`); eyes.style.setProperty("--ey", `${(dy * k).toFixed(1)}px`);
      };
      addEventListener("pointermove", look, { passive: true }); addEventListener("pointerdown", look, { passive: true });
    }
    $("[data-ask-close]").addEventListener("click", closeAsk);
    ask.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); closeAsk(); } });
    chips?.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) sendQ(b.textContent); });
    f.addEventListener("submit", (e) => { e.preventDefault(); const t = q.value; q.value = ""; sendQ(t); });
    window.__openAsk = openAsk;
  }

  /* ---------- the email decodes itself when it comes into view, and again on hover ---------- */
  const mail = $(".contact .mail"), mailT = $(".mail-t");
  if (mail && mailT && !reduced) {
    const text = mailT.textContent, noise = "01<>/[]{}#%*+=_"; let timer = 0;
    const decode = () => {
      if (timer) return; let f = 0;
      timer = setInterval(() => {
        const done = ++f * .9;
        mailT.textContent = [...text].map((c, i) => (i < done ? c : noise[Math.random() * noise.length | 0])).join("");
        if (done >= text.length) { clearInterval(timer); timer = 0; mailT.textContent = text; }
      }, 28);
    };
    mail.addEventListener("pointerenter", decode); mail.addEventListener("focus", decode);
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); decode(); } }, { threshold: 1 });
    seen.observe(mail);
  }

  /* ---------- contact form: Web3Forms if a key is set, otherwise the visitor's email app ---------- */
  const form = $("[data-form]");
  if (form) {
    const st = $(".cform-status", form);
    // the blanks in the sentence grow with what is typed; a long message drops to smaller type
    const auto = CSS.supports("field-sizing", "content"), fields = $$(".say input, .say textarea", form);
    const fit = () => fields.forEach((f) => {
      const area = f.tagName === "TEXTAREA";
      f.classList.toggle("long", f.value.length > (area ? 60 : 17));
      if (auto) return;
      if (area) { f.style.height = "auto"; f.style.height = `${f.scrollHeight}px`; } else f.style.width = `${(f.value || f.placeholder).length * .6 + .3}em`;
    });
    form.addEventListener("input", fit); form.addEventListener("change", fit); form.addEventListener("reset", () => setTimeout(fit)); fit();
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake"); form.reportValidity(); return; }
      const d = Object.fromEntries(new FormData(form));
      if (d.botcheck) return;
      const btn = $("button[type=submit]", form);
      if (!P.formKey) {
        location.href = `mailto:${P.email}?subject=${encodeURIComponent(`Portfolio message from ${d.name}`)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} · ${d.email}`)}`;
        st.textContent = "Your email app should open with the message ready. Just press send."; return;
      }
      btn.disabled = true; st.textContent = "Sending…";
      try {
        const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: P.formKey, subject: `Portfolio message from ${d.name}`, from_name: "Portfolio", name: d.name, email: d.email, message: d.message }) });
        if (!r.ok) throw 0;
        form.reset(); st.textContent = "Sent. Thanks, I'll reply to your email soon.";
      } catch { st.innerHTML = `That didn't go through. Please email me at <a href="mailto:${esc(P.email)}">${esc(P.email)}</a>.`; }
      btn.disabled = false;
    });
  }

  /* ---------- project wall: native scrolling, plus mouse drag, buttons and a curve ---------- */
  const wall = $(".wall");
  if (wall?.children.length) {
    const items = $$("li", wall), middle = (el) => el.offsetLeft + el.offsetWidth / 2 - wall.clientWidth / 2;
    const nearest = () => items.reduce((a, el, i) => Math.abs(middle(el) - wall.scrollLeft) < Math.abs(middle(items[a]) - wall.scrollLeft) ? i : a, 0);
    const go = (i, smooth = true) => wall.scrollTo({ left: middle(items[Math.max(0, Math.min(items.length - 1, i))]), behavior: smooth && !reduced ? "smooth" : "instant" });
    const btns = $$("[data-wall]"); let wr = 0;
    const curve = () => {
      wr = 0; const n = nearest();
      btns.forEach((b) => { b.disabled = b.dataset.wall < 0 ? n === 0 : n === items.length - 1; });
      if (!reduced) items.forEach((el) => {
        const t = Math.max(-3, Math.min(3, (middle(el) - wall.scrollLeft) / el.offsetWidth));
        el.style.transform = `perspective(1100px) rotateY(${(-t * 16).toFixed(2)}deg) translateZ(${(t * t * 26).toFixed(1)}px)`;
      });
    };
    const queue = () => { if (!wr) wr = requestAnimationFrame(curve); };
    wall.addEventListener("scroll", queue, { passive: true });
    btns.forEach((b) => b.addEventListener("click", () => go(nearest() + Number(b.dataset.wall))));
    let from = null, moved = false;
    wall.addEventListener("pointerdown", (e) => { moved = false; if (e.pointerType === "mouse" && e.button === 0) from = { x: e.clientX, s: wall.scrollLeft }; });
    addEventListener("pointermove", (e) => {
      if (!from) return; const d = e.clientX - from.x;
      if (Math.abs(d) > 6) { moved = true; wall.classList.add("drag"); }
      if (moved) wall.scrollLeft = from.s - d;
    });
    const drop = () => { if (!from) return; from = null; if (moved) { const n = nearest(); wall.classList.remove("drag"); go(n); } };
    addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
    wall.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
    let at = half, sized; const place = () => { go(at, false); curve(); };
    wall.addEventListener("scrollend", () => { at = nearest(); });
    addEventListener("resize", () => { clearTimeout(sized); sized = setTimeout(place, 150); });
    place();
  } else $(".wall-wrap")?.remove();

  /* ---------- About: words darken as you scroll ---------- */
  const aboutEl = $("[data-list=about]"); let words = [], total = 0, lit = 0;
  if (aboutEl && !reduced) {
    const p = $("p", aboutEl); // only the large first line
    if (p) p.innerHTML = p.innerHTML.replace(/[^\s]+/g, (w) => `<span class="w">${w}</span>`);
    words = $$(".w", aboutEl); total = words.length;
  }
  const fillWords = () => {
    if (lit >= total) return;
    const r = aboutEl.firstElementChild.getBoundingClientRect(), k = (innerHeight * .85 - r.top) / (r.height + innerHeight * .3);
    for (const n = Math.min(total, Math.ceil(k * total)); lit < n; lit++) words[lit].classList.add("on");
  };

  /* ---------- the time where I am ---------- */
  const clock = $("[data-clock]");
  if (clock) {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit" });
    const t = () => { clock.textContent = `${f.format(new Date())} (GMT+1)`; }; t(); setInterval(t, 10000);
  }

  const nav = $(".nav"), bar = $(".progress");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 20); fillWords();
    bar.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))})`;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const links = $$(".nav nav a");
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === `#${e.target.id}`)));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id]").forEach((s) => spy.observe(s));
  $$(".sec-head, .hud").forEach((el) => el.classList.add("reveal"));
  if (reduced || !("IntersectionObserver" in window)) $$(".reveal").forEach((el) => el.classList.add("in"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el) => io.observe(el));

    // Touch screens can't hover, so the hover animations play as things cross the middle
    // of the screen, each time, and on a tap. (Some phones claim to have a mouse: count touches.)
    if (!fine.matches || navigator.maxTouchPoints > 0) {
      document.documentElement.classList.add("touch");
      const movers = $$(".process li, .stack-row, .card"); let mr = 0;
      // offsetTop ignores the lift itself, so a box on the edge can't flicker on and off
      const pageTop = (el) => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };
      const mid = () => {
        mr = 0; const tops = movers.map(pageTop), hs = movers.map((el) => el.offsetHeight), a = scrollY + innerHeight * .4, z = scrollY + innerHeight * .6;
        movers.forEach((el, i) => el.classList.toggle("midscreen", tops[i] < z && tops[i] + hs[i] > a));
      };
      addEventListener("scroll", () => { if (!mr) mr = requestAnimationFrame(mid); }, { passive: true }); mid();
      addEventListener("click", (e) => {
        const li = e.target.closest?.(".stack-row li, .process li"); if (!li) return;
        li.classList.remove("tap"); void li.offsetWidth; li.classList.add("tap");
      });
      addEventListener("animationend", (e) => { if (e.animationName === "boop") e.target.classList.remove("tap"); });
    }
  }
})();
