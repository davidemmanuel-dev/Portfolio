// Builds david-emmanuel-cv.pdf. Edit the text below, then run: node tools/build_cv.js
// The Word version (david-emmanuel-cv.docx) is edited by hand; keep the two in step.
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const root = path.join(__dirname, "..");

const EMAIL = "jordandavid1812@gmail.com";
const contact = [[EMAIL, `mailto:${EMAIL}`], ["davidemmanuel-dev.vercel.app", "https://davidemmanuel-dev.vercel.app/"],
  ["github.com/davidemmanuel-dev", "https://github.com/davidemmanuel-dev"], ["linkedin.com/in/david-emmanuel-dev", "https://www.linkedin.com/in/david-emmanuel-dev"]];
const summary = "Full-stack developer and Computer Science student who builds and ships real products and AI automations: a lead tracker for small businesses, a live study website for Nigerian university students, a private self-hosted AI assistant, and a team-built commuter planner for Lagos. I care about security, testing and fast pages. Open to remote roles, internships and freelance work.";
const projects = [
  ["LeadMinder", "Designer & developer · Live web app", "2026 — Now", "leadminder.com.ng · Next.js 16 · TypeScript · Supabase · Vercel", [
    "Built a phone-friendly lead tracker for small businesses that sell on WhatsApp: clients, deals, quotations and a daily follow-up list.",
    "Row-level security keeps each business's data separate, backed by 345 database checks and 193 unit tests."]],
  ["UniCommand", "Founder & developer · Live web app", "2026 — Now", "unicommand.com.ng · Django 5.2 · PostgreSQL 17 · Supabase · Vercel", [
    "Built a free study website for Nigerian university students: GPA and CGPA calculator, target CGPA planner, deadlines, study planner, and AI quizzes and flashcards made from students' own notes.",
    "Turned on forced row-level security for every student table, so even an app bug can't show one student another's records.",
    "Ship every release behind 1,000+ automated tests; AI tools run only after the student confirms."]],
  ["Vero", "Builder · Self-hosted AI assistant", "2026 — Now", "Next.js · FastAPI · Claude Agent SDK · SQLite", [
    "Built a personal AI assistant with streaming chat, notes, to-dos and reminders, document search with citations, and long-term memory saved only with approval.",
    "Runs on Claude or local models through one provider registry; any tool that changes data pauses for Allow once, Deny or Always allow, and every call is logged.",
    "Secured with 2FA (TOTP), argon2id passwords, CSRF protection and SSRF-safe web fetching; covered by 590+ backend tests and 32 Playwright browser suites."]],
  ["Hop", "Developer · Team project (3codedevs)", "2026", "React · TypeScript · Vite · MapLibre · Vercel functions", [
    "Helped build a planner that tells Lagos commuters when to leave, comparing BRT, trains, danfo, keke, ride-hailing and car rental for the hour they travel.",
    "If live traffic fails or takes over 2.5 seconds, Hop falls back to its own Lagos traffic model, so a plan always comes back; traffic is cached 5 minutes per trip."]]
];
const skills = [["Front end", "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Vite"],
  ["Back end", "Python, Node.js, Express.js, Django, FastAPI, PostgreSQL, SQLite, Supabase"], ["Test & ship", "Playwright, Git & GitHub, Vercel, Claude Code"],
  ["Learning now", "HTML, CSS and Python, writing code by hand"]];

const e = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const icon = fs.readFileSync(path.join(root, "icon-192.png")).toString("base64");
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>David Emmanuel · Résumé</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;600;800&family=Geist+Mono:wght@400;500;600&display=block">
<style>
@page { size: A4; margin: 0; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 210mm; padding: 13mm 16mm 0; font: 400 9.8pt/1.42 Geist, sans-serif; color: #161512; }
a { color: inherit; text-decoration: none; }
header { position: relative; padding-bottom: 12pt; border-bottom: 1.2pt solid #161512; margin-bottom: 12pt; }
header img { position: absolute; right: 0; top: 0; width: 44pt; }
h1 { font: 800 28pt/1.1 Geist; letter-spacing: -.03em; }
h2, .role { font: 500 8.6pt/1.3 "Geist Mono"; letter-spacing: .08em; text-transform: uppercase; color: #c2380f; }
h2 { margin: 11pt 0 5pt; }
.contact { margin-top: 7pt; max-width: 486pt; font: 400 8.5pt/1.33 "Geist Mono"; color: #4a463f; } .contact i { color: #aaa; font-style: normal; margin: 0 5pt; }
article { margin-bottom: 8pt; break-inside: avoid; }
.top { display: flex; justify-content: space-between; align-items: baseline; } .top b { font: 800 12pt/1.3 Geist; margin-right: 6pt; } .top span { color: #4a463f; }
time { font: 400 8.6pt "Geist Mono"; color: #4a463f; }
.stack { font: 400 8pt/1.4 "Geist Mono"; color: #6a655c; }
ul { list-style: none; } li { position: relative; padding-left: 12.7pt; margin-top: 2pt; } li::before { content: "•"; position: absolute; left: 1pt; color: #c2380f; }
dl { display: grid; grid-template-columns: 79pt 1fr; row-gap: 2pt; } dt { font-weight: 800; }
</style>
<header><img src="data:image/png;base64,${icon}" alt=""><h1>David Emmanuel</h1><p class="role">Full-stack Developer | AI Automation · Ibadan, Nigeria</p>
<p class="contact">${contact.map(([t, u]) => `<a href="${u}">${t}</a>`).join(" <i>/</i> ")}</p></header>
<p>${e(summary)}</p><h2>Projects</h2>
${projects.map(([n, r, d, s, b]) => `<article><div class="top"><div><b>${n}</b><span>${e(r)}</span></div><time>${d}</time></div><p class="stack">${s}</p><ul>${b.map((x) => `<li>${e(x)}</li>`).join("")}</ul></article>`).join("")}
<h2>Built with</h2><dl>${skills.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join("")}</dl>
<h2>Education</h2><div class="top"><b>Miva Open University</b><time>2026 — 2029 (expected)</time></div><p>B.Sc. Computer Science</p></html>`;

(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.setContent(html, { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(root, "david-emmanuel-cv.pdf"), preferCSSPageSize: true, printBackground: true });
  await b.close();
})().catch((err) => { console.error(err); process.exit(1); });
