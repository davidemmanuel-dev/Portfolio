"""Builds notes/index.html and notes/<slug>.html from tools/posts/*.md.
Posts with `draft: true` are skipped unless you pass --preview (then they're built, marked DRAFT)."""
import html, os, re, sys, glob
E = html.escape
SITE = "https://dev-portfolio-site-jordan-david.vercel.app"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PREVIEW = "--preview" in sys.argv
sys.path.insert(0, os.path.dirname(__file__))
from build_cases import HEAD  # same head + nav as the case studies

def inline(t):
    t = E(t, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"\[([^\]]+)\]\((https?://[^)]+|/[^)]*)\)", r'<a href="\2">\1</a>', t)
    return t

def md(src):
    out, lines, i = [], src.split("\n"), 0
    while i < len(lines):
        l = lines[i]
        if l.startswith("```"):
            j = i + 1; buf = []
            while j < len(lines) and not lines[j].startswith("```"): buf.append(lines[j]); j += 1
            out.append(f'<pre><code>{E(chr(10).join(buf), quote=False)}</code></pre>'); i = j + 1; continue
        if l.startswith("## "): out.append(f"<h2>{inline(l[3:])}</h2>"); i += 1; continue
        if l.startswith("- "):
            items = []
            while i < len(lines) and lines[i].startswith("- "): items.append(f"<li>{inline(lines[i][2:])}</li>"); i += 1
            out.append(f"<ul>{''.join(items)}</ul>"); continue
        if not l.strip(): i += 1; continue
        buf = []
        while i < len(lines) and lines[i].strip() and not lines[i].startswith(("## ", "- ", "```")): buf.append(lines[i]); i += 1
        out.append(f"<p>{inline(' '.join(buf))}</p>")
    return "\n".join(out)

def load():
    posts = []
    for f in sorted(glob.glob(os.path.join(ROOT, "tools", "posts", "*.md"))):
        raw = open(f).read(); m = re.match(r"---\n(.*?)\n---\n(.*)", raw, re.S)
        meta = dict(re.findall(r"^(\w+):\s*(.*)$", m.group(1), re.M)); meta["body"] = m.group(2)
        meta["slug"] = os.path.splitext(os.path.basename(f))[0]; meta["draft"] = meta.get("draft") == "true"
        meta["words"] = len(re.findall(r"\w+", meta["body"]))
        if meta["draft"] and not PREVIEW: continue
        posts.append(meta)
    return sorted(posts, key=lambda p: p["date"], reverse=True)

def nice(d):
    import datetime; return datetime.date.fromisoformat(d).strftime("%-d %B %Y")

def head(title, desc, path, kind="article"):
    h = HEAD.format(title=E(title), desc=E(desc), site=SITE, slug="x")
    h = h.replace(f"<title>{E(title)} case study · David Emmanuel</title>", f"<title>{E(title)} · David Emmanuel</title>")
    h = h.replace(f"{SITE}/work/x", f"{SITE}{path}").replace(f'content="{E(title)} · case study by David Emmanuel"', f'content="{E(title)}"')
    h = h.replace('content="article"', f'content="{kind}"').replace('class="case-page"', 'class="case-page notes-page"')
    return h

TAIL = '''  <footer class="footer"><span>© 2026 David Emmanuel</span><a href="/#contact">Get in touch →</a></footer>
  <script>
    (function(){var r=document.documentElement,b=document.querySelectorAll("[data-theme-toggle]");function s(t){r.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}b.forEach(function(x){x.setAttribute("aria-pressed",String(t==="dark"))})}s(r.dataset.theme||"light");b.forEach(function(x){x.addEventListener("click",function(){s(r.dataset.theme==="dark"?"light":"dark")})})})();
  </script>
</body>
</html>
'''

posts = load(); os.makedirs(os.path.join(ROOT, "notes"), exist_ok=True)
for f in glob.glob(os.path.join(ROOT, "notes", "*.html")): os.remove(f)
for p in posts:
    mins = max(1, round(p["words"] / 220)); badge = '<span class="draft">Draft · not published</span>' if p["draft"] else ""
    proj = f' · <a href="/work/{p["project"]}">Case study →</a>' if p.get("project") else ""
    body = head(p["title"], p["summary"], f"/notes/{p['slug']}") + f'''  <main id="main" class="case note">
    <p class="kind"><a href="/notes">Notes</a> · {nice(p["date"])} · {mins} min read{proj}</p>{badge}
    <h1 class="note-title">{E(p["title"])}</h1>
    <p class="cs-lead">{E(p["summary"])}</p>
    <article class="prose">{md(p["body"])}</article>
    <nav class="cs-next" aria-label="More"><span>Thanks for reading</span><a href="/notes">All notes →</a></nav>
  </main>
''' + TAIL
    open(os.path.join(ROOT, "notes", p["slug"] + ".html"), "w").write(body)
items = "".join(f'<li><a href="/notes/{p["slug"]}"><span class="kind">{nice(p["date"])}{" · DRAFT" if p["draft"] else ""}</span><b>{E(p["title"])}</b><span class="nl-sum">{E(p["summary"])}</span></a></li>' for p in posts)
idx = head("Notes", "Short write-ups on how I build things: security, testing and the decisions behind my projects.", "/notes", "website") + f'''  <main id="main" class="case">
    <section class="cs-hero"><p class="kind">Writing</p><h1>Notes<span class="dot">.</span></h1>
    <p class="cs-lead">Short write-ups on how I build things: security, testing and the decisions behind my projects.</p></section>
    <ul class="note-list">{items or '<li class="nl-empty">First notes coming soon.</li>'}</ul>
  </main>
''' + TAIL
open(os.path.join(ROOT, "notes", "index.html"), "w").write(idx)
print("built", [(p["slug"], "draft" if p["draft"] else "live") for p in posts])
