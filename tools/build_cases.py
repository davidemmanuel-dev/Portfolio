"""Builds work/<slug>.html case study pages. Run: python3 tools/build_cases.py"""
import html, os
E = html.escape
SITE = "https://davidemmanuel-dev.vercel.app"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CASES = [
 dict(slug="leadminder", title="LeadMinder", kind="Web app · Live", year="2026",
  lead="A lead-tracking app for small businesses that sell on WhatsApp. It keeps clients, deals and quotations in one place and shows who to follow up today, late ones first.",
  facts=[("Role", "Designer & developer, solo"), ("Stack", "Next.js 16 · TypeScript · Supabase · Tailwind CSS · Vercel"), ("Status", "Live at leadminder.com.ng")],
  live="https://leadminder.com.ng", code="",
  hero="/img/leadminder.webp",
  problem=["Small businesses often sell in chats and phone calls. The hard part is remembering who asked for a price, who still owes a deposit, and who to get back to.",
           "I wanted something simpler than a full sales system: one list that says who is waiting today, and that works on an ordinary phone."],
  built=["Today list of follow-ups: late, today and coming up", "Clients with notes and history, and import from a spreadsheet", "Deals moved from stage to stage with one tap, with undo", "Quotations with the business's logo, ready to save as PDF", "Ready-made WhatsApp messages, and shared access for a team"],
  figure=("/img/case/leadminder-today.webp", 1200, 750, "LeadMinder's landing page, with an example of the Today list"),
  decisions=[
   ("The database decides who sees what", "Every table has row-level security tied to workspace membership, so one business can't read another's clients even if the app has a bug.", "More rules to write and test for every new table."),
   ("Totals are worked out in the database", "Deal and quotation totals are calculated in PostgreSQL as exact decimals. The app only formats them, so money never picks up rounding errors in the browser.", "Changing how a total works means a database migration."),
   ("One tap instead of drag and drop", "Deals change stage with a tap and an undo, because dragging cards is awkward on a phone.", "It looks less like a classic sales board."),
  ],
  numbers=[("345", "database checks, including access between businesses"), ("5", "main tabs on a phone"), ("3", "roles: owner, admin and member")],
 ),
 dict(slug="unicommand", title="UniCommand", kind="Web app · Live", year="2026",
  lead="A free study website for Nigerian university students. It works out GPA and CGPA in seconds, plans the CGPA a student is aiming for, and turns their own notes into quizzes and flashcards.",
  facts=[("Role", "Founder & developer, solo"), ("Stack", "Django 5.2 · PostgreSQL 17 · Supabase · Vercel"), ("Status", "Live at unicommand.com.ng")],
  live="https://unicommand.com.ng", code="https://github.com/davidemmanuel-dev/university-command-center",
  hero="/img/unicommand.webp",
  problem=["Nigerian university students track grades, deadlines and revision across spreadsheets, WhatsApp groups and paper. Working out a CGPA by hand is slow and easy to get wrong, and most study apps aren't built around the Nigerian grading system.",
           "I wanted one free place that does the maths correctly, shows what grades a student needs next, and helps them revise from their own material."],
  built=["GPA and CGPA calculator built for Nigerian grading", "Target CGPA planner: what you need next semester to reach your goal", "Deadlines and a study planner", "AI quizzes and flashcards made from the student's own notes"],
  figure=("/img/case/unicommand-features.webp", 1200, 777, "UniCommand's main tools as students see them on the landing page"),
  decisions=[
   ("Forced row-level security on every student table", "Each student's grades and notes are personal. The database itself only returns a student's own rows, so even a bug in the app can't show one student another student's records.", "More setup per table, and every query has to run as the signed-in student."),
   ("A restricted database login for the app", "The website connects to PostgreSQL with a login that can only do what the app needs, not an admin account.", "Every permission the app needs has to be granted on purpose."),
   ("AI only after the student confirms", "Quizzes and flashcards are generated only when the student asks and confirms, from notes they chose.", "One extra click, in exchange for no surprise AI use and predictable costs."),
  ],
  numbers=[("1,000+", "automated tests run before each release"), ("4", "core tools for students"), ("<1s", "target page load")],
 ),
 dict(slug="vero", title="Vero", kind="AI assistant · Self-hosted", year="2026",
  lead="My own personal AI assistant. It runs on my server and works on my PC and my phone. It chats, keeps notes, to-dos and reminders, searches my documents with citations, and remembers only what I approve. It asks before any tool changes my data.",
  facts=[("Role", "Designer & developer, solo"), ("Stack", "Next.js · FastAPI · Claude Agent SDK · SQLite"), ("Models", "Claude, or local models via any OpenAI-compatible server")],
  live="", code="https://github.com/davidemmanuel-dev/VERO",
  hero="/img/vero.webp", hero_alt="Vero in the browser and on a phone",
  problem=["Hosted AI assistants keep your conversations, files and memory on someone else's servers, and tools that act for you can change things without asking.",
           "I wanted an assistant I own end to end: my data in one file on my machine, any model I choose, and nothing that changes my data without my say-so."],
  built=["Streaming chat with stop and resume, branches and versions", "A phone version that installs to the home screen, with push notifications", "Notes, to-dos with reminders, web fetch and search as tools", "Document search with citations, and memory saved only with approval", "Accounts with invites, 2FA, data export and delete", "MCP connections, skills, presets and remappable shortcuts"],
  figure=("/img/case/vero-app.webp", 1440, 900, "Vero on a PC: chats on the left, everything else one click away"),
  figure2=("/img/case/vero-approval.webp", 1200, 750, "Vero on a phone: the home screen, a tool waiting for my approval, and the finished reply"),
  decisions=[
   ("Every tool that changes data asks first", "Reading is automatic; writing pauses for Allow once, Deny or Always allow. Every call, allowed or not, goes into an audit log.", "A little friction on writes, in exchange for an assistant that can't act behind my back."),
   ("One provider registry for every model", "Claude runs through the Claude Agent SDK, and any OpenAI-compatible server (Ollama, OpenRouter) plugs into the same interface.", "Features have to work across models, so model-specific tricks stay optional."),
   ("SQLite with full-text search", "Chats, notes and documents live in one SQLite file with FTS5 search: simple to back up and fast for one person.", "Built for personal use, not thousands of users, and that's the point."),
   ("Security as a default, not a setting", "argon2id passwords, TOTP 2FA, CSRF protection, a strict Content-Security-Policy, SSRF-safe web fetching, and a sandboxed shell that's off unless I turn it on.", "More code to maintain, covered by a large test suite."),
  ],
  numbers=[("590+", "backend tests"), ("32", "Playwright browser test suites"), ("1", "SQLite file holds everything")],
 ),
 dict(slug="hop", title="Hop", kind="Web app · Team project (3codedevs)", year="2026",
  lead="Tells Lagos commuters when to leave and whether to rent a car instead of taking rides, comparing BRT, trains, danfo, keke, ride-hailing and car rental for the hour they travel.",
  facts=[("Role", "Developer on the 3codedevs team"), ("Stack", "React · TypeScript · Vite · MapLibre · Vercel functions"), ("City", "Lagos, Nigeria")],
  live="", code="https://github.com/3codedevs/Hop",
  hero="/img/hop.webp",
  problem=["In Lagos the same trip can take wildly different times depending on when you leave, and the cheapest way to travel changes through the day.",
           "Map apps show one route. Commuters need to know when to leave and which mix of BRT, train, danfo, keke, ride-hailing or a rented car makes sense for that hour."],
  built=["Trip planner comparing six ways to travel, priced for the hour", "When-to-leave advice based on traffic", "Ride-or-rent comparison", "Rerouting: if there's a jam ahead, change at the last stop"],
  figure=("/img/case/hop-landing.webp", 1200, 750, "Hop's landing page"),
  decisions=[
   ("Always return a plan, even when live traffic fails", "If live traffic data fails or takes over 2.5 seconds, Hop falls back to its own Lagos traffic model instead of showing an error.", "The fallback is an estimate, not live data."),
   ("Cache traffic per trip for 5 minutes", "Traffic for a trip is cached for five minutes, which keeps the app fast and the traffic API bill small.", "Conditions can change inside those five minutes."),
   ("Maps with MapLibre", "MapLibre is open source, so there are no per-map-load fees.", "More setup than a hosted map widget."),
  ],
  numbers=[("6", "ways to travel compared"), ("2.5s", "before falling back to the Lagos model"), ("5 min", "traffic cache per trip")],
 ),
 dict(slug="orbit", title="Orbit", kind="3D web experience · Live", year="2026",
  lead="An interactive 3D Earth in the browser. Real NASA day, night and cloud maps, sunlight placed by the current UTC time, a live ISS tracker and open NASA Earth events pinned to the globe.",
  facts=[("Role", "Designer & developer, solo"), ("Stack", "React · TypeScript · Three.js · React Three Fiber · Vite"), ("Status", "Live on Vercel")],
  live="https://orbit-orcin-mu-79.vercel.app", code="https://github.com/davidemmanuel-dev/orbit",
  hero="/img/orbit.webp",
  problem=["Most Earth and space visuals on the web are static pictures, or heavy apps you have to install.",
           "I wanted a live Earth you can spin in a browser tab on an ordinary laptop: lit by the real sun, showing where the ISS is right now and what's happening on the planet."],
  built=["Photoreal Earth with custom shaders: atmosphere glow, night-side city lights and moving clouds", "Sunlight placed by the current UTC time, with controls to scrub the hour", "Live ISS tracker and open NASA EONET events (wildfires, storms, volcanoes) on the globe", "Orbiting Moon, clickable landmarks and camera focus", "Zen mode, Capture mode, ambient audio and a WebGL fallback"],
  figure=("/img/case/orbit-hero.webp", 1200, 750, "Orbit's opening view: the Earth lit by the real sun, with the Moon and live event markers"),
  decisions=[
   ("Never show an empty globe", "If the ISS or NASA EONET feeds fail, Orbit switches to a simulated ISS orbit and a saved set of events instead of showing an error.", "The fallback isn't live, so it's labelled as such."),
   ("Real sun, worked out in the browser", "Solar declination and the point under the sun are calculated from the current UTC time, so day and night on the globe match the real world.", "An approximation, accurate enough to see but not for navigation."),
   ("Shaders instead of stock materials", "Atmosphere, city lights and clouds are custom shaders on top of 8K NASA maps, which is what makes the Earth look real.", "More GPU work, so heavy 3D code is split into its own chunk and there's a fallback when WebGL isn't available."),
  ],
  numbers=[("8K", "NASA Earth day, night and cloud maps"), ("15s", "between live ISS position updates"), ("10", "open NASA Earth events on the globe")],
 ),
]

HEAD = '''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} case study · David Emmanuel</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#f3f0e8">
  <script>try{{document.documentElement.dataset.theme=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}}catch(e){{}}</script>
  <link rel="canonical" href="{site}/work/{slug}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="{title} · case study by David Emmanuel">
  <meta property="og:description" content="{desc}">
  <meta property="og:url" content="{site}/work/{slug}">
  <meta property="og:image" content="{site}/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600;800&family=Geist+Mono:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="/styles.css">
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body class="case-page">
  <a class="skip" href="#main">Skip to content</a>
  <header class="nav scrolled">
    <a class="logo" href="/" aria-label="David Emmanuel, home"><span>David Emmanuel</span><span class="dot">.</span></a>
    <div class="nav-tools">
      <button class="pill theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Dark mode"><span class="moon" aria-hidden="true"></span></button>
      <a class="pill" href="/#work">← All work</a>
    </div>
  </header>
'''

def fig(f, cls=""):
    return f'<figure class="cs-fig {cls}"><img src="{f[0]}" width="{f[1]}" height="{f[2]}" alt="{E(f[3])}" loading="lazy" decoding="async"><figcaption>{E(f[3])}</figcaption></figure>'

def page(c, nxt):
    links = "".join(x for x in [
        c["live"] and f'<a class="link primary" href="{c["live"]}" target="_blank" rel="noopener">Visit live site ↗</a>',
        c["code"] and f'<a class="link" href="{c["code"]}" target="_blank" rel="noopener">View code ↗</a>'] if x)
    out = HEAD.format(title=E(c["title"]), desc=E(c["lead"]), site=SITE, slug=c["slug"])
    out += f'''  <main id="main" class="case">
    <section class="cs-hero">
      <p class="kind">{E(c["kind"])} · {E(c["year"])}</p>
      <h1>{E(c["title"])}<span class="dot">.</span></h1>
      <p class="cs-lead">{E(c["lead"])}</p>
      {f'<div class="links">{links}</div>' if links else ""}
      <dl class="cs-facts">{"".join(f"<div><dt>{E(k)}</dt><dd>{E(v)}</dd></div>" for k, v in c["facts"])}</dl>
      <div class="shot cover cs-cover"><img src="{c["hero"]}" width="1232" height="600" alt="{E(c.get("hero_alt", c["title"] + ": landing page and the product in use"))}" fetchpriority="high"></div>
    </section>
    <section class="cs-sec"><h2>The problem</h2><div class="cs-body">{"".join(f"<p>{E(p)}</p>" for p in c["problem"])}</div></section>
    <section class="cs-sec"><h2>What it does</h2><div class="cs-body"><ul class="cs-list">{"".join(f"<li>{E(b)}</li>" for b in c["built"])}</ul></div></section>
    {fig(c["figure"])}
    <section class="cs-sec"><h2>Key decisions</h2><div class="cs-body cs-decisions">{"".join(f'<article><h3>{E(t)}</h3><p>{E(w)}</p><p class="cs-trade"><b>Trade-off</b> {E(tr)}</p></article>' for t, w, tr in c["decisions"])}</div></section>
    {fig(c["figure2"], "narrow" if c["figure2"][1] < 1000 else "") if c.get("figure2") else ""}
    <section class="cs-sec"><h2>By the numbers</h2><dl class="cs-numbers">{"".join(f"<div><dt>{E(n)}</dt><dd>{E(l)}</dd></div>" for n, l in c["numbers"])}</dl></section>
    <nav class="cs-next" aria-label="Next case study"><span>Next case study</span><a href="/work/{nxt["slug"]}">{E(nxt["title"])} →</a></nav>
  </main>
  <footer class="footer"><span>© 2026 David Emmanuel</span><a href="/#contact">Get in touch →</a></footer>
  <script>
    (function(){{var r=document.documentElement,b=document.querySelectorAll("[data-theme-toggle]");function s(t){{r.dataset.theme=t;try{{localStorage.setItem("theme",t)}}catch(e){{}}b.forEach(function(x){{x.setAttribute("aria-pressed",String(t==="dark"))}})}}s(r.dataset.theme||"light");b.forEach(function(x){{x.addEventListener("click",function(){{s(r.dataset.theme==="dark"?"light":"dark")}})}})}})();
  </script>
</body>
</html>
'''
    return out

for i, c in enumerate(CASES):
    with open(os.path.join(ROOT, "work", c["slug"] + ".html"), "w") as f:
        f.write(page(c, CASES[(i + 1) % len(CASES)]))
print("built", [c["slug"] for c in CASES])

import json
with open(os.path.join(ROOT, "tools", "cases.json"), "w") as f:
    json.dump(CASES, f, indent=1)
