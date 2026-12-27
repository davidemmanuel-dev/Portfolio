// Builds api/_profile.js: the only facts the "Ask about me" chat may use. Run: node tools/build_profile.js
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
global.window = {}; require(path.join(root, "content.js")); const P = window.PORTFOLIO;
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, "cases.json"), "utf8"));
const L = [];
L.push(`Name: ${P.name}. Role: ${P.role}. Based in: ${P.location}. Availability: ${P.available}.`);
L.push(`Email: ${P.email}. Portfolio: https://davidemmanuel-dev.vercel.app. CV (PDF): https://davidemmanuel-dev.vercel.app${P.resumeUrl}.`);
L.push(`Links: ${P.socials.map((s) => `${s.label} ${s.url}`).join("; ")}.`);
L.push(`Education: Miva Open University, B.Sc. Computer Science, 2026 to 2029 (expected).`);
L.push(`About: ${P.about.join(" ")}`);
const built = P.skills.filter((s) => s.group !== "Learning now"), learning = P.skills.find((s) => s.group === "Learning now");
L.push(`Built with (what his projects use): ${built.map((s) => `${s.group}: ${s.items.map((x) => String(x).split("|")[0]).join(", ")}`).join(". ")}.`);
if (learning) L.push(`Learning now: ${learning.items.map((x) => String(x).split("|")[0]).join(", ")}, writing code by hand.`);
L.push(`How he works: ${P.process.map((s) => `${s.step}: ${s.text}`).join(" ")}`);
L.push(`Experience: ${P.experience.map((e) => `${e.role} (${e.org}, ${e.period}): ${e.text}`).join(" ")}`);
for (const c of cases) {
  L.push(`\nProject: ${c.title} (${c.kind}, ${c.year}). ${c.lead}`);
  L.push(`Facts: ${c.facts.map(([k, v]) => `${k}: ${v}`).join("; ")}.`);
  if (c.live) L.push(`Live site: ${c.live}.`); if (c.code) L.push(`Code: ${c.code}.`);
  L.push(`Problem: ${c.problem.join(" ")}`);
  L.push(`Features: ${c.built.join("; ")}.`);
  L.push(`Key decisions: ${c.decisions.map(([t, w, tr]) => `${t}. ${w} Trade-off: ${tr}`).join(" ")}`);
  L.push(`Numbers: ${c.numbers.map(([n, l]) => `${n} ${l}`).join("; ")}.`);
  L.push(`Case study page: https://davidemmanuel-dev.vercel.app/work/${c.slug}.`);
}
for (const f of fs.readdirSync(path.join(__dirname, "posts")).filter((x) => x.endsWith(".md"))) {
  const raw = fs.readFileSync(path.join(__dirname, "posts", f), "utf8");
  if (/^draft:\s*true/m.test(raw)) continue;
  const t = raw.match(/^title:\s*(.*)$/m)[1], sm = raw.match(/^summary:\s*(.*)$/m)[1];
  L.push(`\nNote (blog post) by David: "${t}". ${sm} Read it: https://davidemmanuel-dev.vercel.app/notes/${f.replace(/\.md$/, "")}.`);
}
fs.writeFileSync(path.join(root, "api", "_profile.js"), `module.exports = ${JSON.stringify(L.join("\n"))};\n`);
console.log("profile chars", L.join("\n").length);
