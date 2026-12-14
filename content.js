/*
  ================================================================
  EDIT THIS FILE TO CHANGE THE PORTFOLIO'S CONTENT.
  Empty a list (projects, skills, experience, about) and its section hides itself.
  If you change name, role, location, available, headline or intro,
  also change the same text in index.html (the hero), so it doesn't jump on load.
  ================================================================
*/
window.PORTFOLIO = {
  name: "David Emmanuel",
  domain: "David Emmanuel",                  // shown as the logo
  role: "Full-stack Developer",
  location: "Nigeria",
  available: "Open to freelance & internships",
  headline: ["I design it.", "Then I", "build it."],
  intro: "Interfaces that look sharp and hold up under the hood. Switch on X-ray to see how this page is built.",
  email: "jordandavid1812@gmail.com",
  askEnabled: true,                         // "Ask about me" chat (Gemini free tier via GEMINI_API_KEY in Vercel)
  formKey: "bcece03c-e5ee-4647-a393-9e9a8af17122",                              // Web3Forms access key; empty = the form opens your email app instead
  github: "jordandavid1812-creator",        // used for "Latest on GitHub"
  repoNames: { "university-command-center": "UniCommand", "VERO": "Vero", "Hop": "Hop" },
  resumeUrl: "David-Emmanuel-Resume.pdf",
  bookingUrl: "#",
  sourceUrl: "#",

  socials: [
    { label: "GitHub",    url: "https://github.com/jordandavid1812-creator" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/david-emmanuel-ab6022417" },
    { label: "Instagram", url: "https://www.instagram.com/sir.jor_dan" }
  ],

  about: [
    "I build web products for problems I see around me: a study site that Nigerian university students use for their GPA, deadlines and exam prep, and a trip planner for Lagos commuters.",
    "I care about how a product feels and how it holds up: fast pages, clear screens, real security and tests on every change."
  ],

  stats: [
    { value: "1,000+", label: "Automated tests on UniCommand" },
    { value: "3",      label: "Featured builds" },
    { value: "<1s",    label: "Target load time" }
  ],

  process: [
    { step: "Understand", text: "Who uses it, what they need, what success looks like." },
    { step: "Design",     text: "Sketch, prototype in the browser, test early." },
    { step: "Build",      text: "Clean components, accessible by default, fast on cheap phones." },
    { step: "Measure",    text: "Ship, watch the numbers, fix what real people hit." }
  ],

  projects: [
    {
      title: "UniCommand",
      type: "Web app · Live",
      year: "2026",
      description: "A free study website for Nigerian university students: GPA and CGPA in seconds, a target CGPA planner, deadlines, a study planner and AI quizzes and flashcards from their own notes.",
      stack: ["Django", "PostgreSQL", "Supabase", "Vercel"],
      live: "https://unicommand.com.ng",
      code: "https://github.com/jordandavid1812-creator/university-command-center",
      image: "img/unicommand.webp",
      caseUrl: "/work/unicommand",
      statusCheck: true,
      logic: {
        flow: [["Browser", "Student"], ["Django 5.2", "on Vercel"], ["PostgreSQL 17", "on Supabase"]],
        links: ["HTTPS", "restricted login"],
        extra: ["AI study tools", "only after the student confirms"],
        note: "Trade-off: forced row-level security on every student table, so even a bug in the app can't show one student another's records.",
        metric: "1,000+ tests per release"
      }
    },
    {
      title: "Vero",
      type: "AI assistant · Self-hosted",
      year: "2026",
      description: "My own personal AI assistant that runs on my server: streaming chat, notes, to-dos and reminders, document search with citations and a memory it only keeps when I approve. It asks before any tool changes my data.",
      stack: ["Next.js", "FastAPI", "Claude Agent SDK", "SQLite"],
      live: "#",
      code: "https://github.com/jordandavid1812-creator/VERO",
      image: "img/vero.webp",
      caseUrl: "/work/vero",
      logic: {
        flow: [["Web app", "Next.js · streaming"], ["API", "FastAPI"], ["Models", "Claude or local models"]],
        links: ["SSE", "any model"],
        extra: ["Tool approvals", "Allow once, Deny or Always allow, all logged"],
        note: "Trade-off: any tool that changes data pauses for my approval, and web fetches are SSRF-checked, so the assistant can't act or reach my network on its own.",
        metric: "590+ backend tests · 32 browser suites"
      }
    },
    {
      title: "Hop",
      type: "Web app · Team project (3codedevs)",
      year: "2026",
      description: "Tells Lagos commuters when to leave and whether to rent a car instead of taking rides, comparing BRT, trains, danfo, keke, ride-hailing and car rental for the hour you travel.",
      stack: ["React", "TypeScript", "Vite", "MapLibre"],
      live: "#",
      code: "#",
      image: "img/hop.webp",
      caseUrl: "/work/hop",
      logic: {
        flow: [["App", "React · MapLibre"], ["API", "Vercel functions"], ["Traffic", "Live or own Lagos model"]],
        links: ["fetch", "2.5s timeout"],
        extra: ["Rerouting", "jam ahead → change at the last stop"],
        note: "Trade-off: if live traffic fails or takes over 2.5 seconds, Hop falls back to its own Lagos model, so a plan always comes back.",
        metric: "Traffic cached 5 min per trip"
      }
    }
  ],

  // Real quotes only. Add one and the "Kind words" section appears by itself.
  // { quote: "…", name: "Full name", role: "Role, organisation" }
  testimonials: [],

  skills: [
    { group: "Front end",   items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Vite"] },
    { group: "Back end",    items: ["Python", "Django", "FastAPI", "PostgreSQL", "SQLite", "Supabase"] },
    { group: "Test & ship", items: ["Playwright", "Git & GitHub", "Vercel", "Claude Code"] }
  ],

  experience: [
    { role: "Founder & developer, UniCommand", org: "unicommand.com.ng", period: "2026 — Now",
      text: "Designed and built a study website for Nigerian university students, from database security to the AI study tools." },
    { role: "Builder, Vero", org: "Personal AI assistant", period: "2026 — Now",
      text: "Built a self-hosted AI assistant on Claude and local models, with tool approvals, 2FA and an audit log."
    },
    { role: "Developer, Hop", org: "3codedevs (team)", period: "2026",
      text: "Part of the team building a when-to-leave and ride-or-rent planner for Lagos commuters." }
  ]
};
