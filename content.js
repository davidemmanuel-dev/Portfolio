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
  role: "Full-stack Developer | AI Automation",
  location: "Ibadan, Nigeria",
  available: "Open to remote roles, internships & freelance",
  headline: ["I design it.", "Then I", "build it."],
  intro: "Interfaces that look sharp and hold up under the hood. Switch on X-ray to see how this page is built.",
  email: "jordandavid1812@gmail.com",
  askEnabled: true,                         // "Ask about me" chat (Gemini free tier via GEMINI_API_KEY in Vercel)
  formKey: "bcece03c-e5ee-4647-a393-9e9a8af17122",                              // Web3Forms access key; empty = the form opens your email app instead
  github: "davidemmanuel-dev",        // used for "Latest on GitHub"
  repoNames: { "university-command-center": "UniCommand", "VERO": "Vero", "Hop": "Hop", "orbit": "Orbit" },
  resumeUrl: "/david-emmanuel-cv.pdf",
  bookingUrl: "#",
  sourceUrl: "#",

  socials: [
    { label: "GitHub",    url: "https://github.com/davidemmanuel-dev" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/david-emmanuel-dev" },
    { label: "Instagram", url: "https://www.instagram.com/sir.jor_dan" }
  ],

  // the first line is shown large, the rest as short notes under it
  about: [
    "I build web products and AI automations for problems I see around me.",
    "I'm David Emmanuel, a full-stack developer in Ibadan, Nigeria, and a Computer Science student at Miva Open University.",
    "So far: a lead tracker for small businesses, a study website for Nigerian university students, a private AI assistant on my own server, and a trip planner for Lagos commuters.",
    "I care about fast pages, real security and tests on every change. I'm looking for remote roles, internships and freelance work with a team."
  ],

  stats: [
    { value: "1,000+", label: "Automated tests on UniCommand" },
    { value: "6",      label: "Featured builds" },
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
      title: "LeadMinder",
      type: "Web app · Live",
      year: "2026",
      description: "A lead-tracking app for small businesses that sell on WhatsApp: clients, deals and quotations in one place, with a Today list of who to follow up, late ones first.",
      problem: 'Small businesses sell in chats and calls, so it\'s easy to lose track of who is waiting for a price or a reply, and the sale goes quiet.',
      built: 'A phone-friendly app that keeps clients, deals and quotations together and shows who to follow up each day, late ones first, with ready-made WhatsApp messages and shared team access.',
      stack: ["Next.js", "TypeScript", "Supabase", "Vercel"],
      live: "https://leadminder.com.ng",
      code: "",                               // the repo is private; add its link here if it goes public
      image: "img/leadminder.webp",
      caseUrl: "/work/leadminder",
      statusCheck: true,
      logic: {
        flow: [["Browser", "Phone or computer"], ["Next.js 16", "on Vercel"], ["PostgreSQL", "on Supabase"]],
        links: ["HTTPS", "row-level security"],
        extra: ["Team access", "roles checked in the database"],
        note: "Trade-off: access rules live in the database, not only in the app, so even a bug in the app can't show one business another's clients.",
        metric: "345 database checks in CI"
      }
    },
    {
      title: "UniCommand",
      type: "Web app · Live",
      year: "2026",
      description: "A free study website for Nigerian university students: GPA and CGPA in seconds, a target CGPA planner, deadlines, a study planner and AI quizzes and flashcards from their own notes.",
      problem: 'Students work out their GPA by hand and track deadlines across WhatsApp groups and paper, which is slow and easy to get wrong.',
      built: 'A free website with a GPA and CGPA calculator, a target CGPA planner, deadlines, a study planner, and AI quizzes and flashcards from students\' own notes, with every student table locked down by row-level security.',
      stack: ["Django", "PostgreSQL", "Supabase", "Vercel"],
      live: "https://unicommand.com.ng",
      code: "https://github.com/davidemmanuel-dev/university-command-center",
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
      description: "My own personal AI assistant, on my PC and my phone: streaming chat, notes, to-dos and reminders, document search with citations and a memory it only keeps when I approve. It asks before any tool changes my data.",
      problem: 'Hosted AI assistants keep your chats and files on someone else\'s servers, and their tools can change things without asking.',
      built: 'A private assistant on my own server that I open on my PC or install on my phone: streaming chat, notes and reminders, document search with citations, and a memory it only keeps when I approve. Any tool that changes data waits for my OK.',
      stack: ["Next.js", "FastAPI", "Claude Agent SDK", "SQLite"],
      live: "",
      code: "https://github.com/davidemmanuel-dev/VERO",
      image: "img/vero.webp",
      imageAlt: "Vero in the browser and on a phone",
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
      problem: 'Lagos commuters can\'t easily tell when to leave, or whether a ride, the BRT or a rental car is the better choice for the hour they travel.',
      built: 'With the 3codedevs team, a planner that compares BRT, trains, danfo, keke, ride-hailing and car rental for your trip, and still returns a plan when live traffic data is slow.',
      stack: ["React", "TypeScript", "Vite", "MapLibre"],
      live: "",
      code: "https://github.com/3codedevs/Hop",
      image: "img/hop.webp",
      caseUrl: "/work/hop",
      logic: {
        flow: [["App", "React · MapLibre"], ["API", "Vercel functions"], ["Traffic", "Live or own Lagos model"]],
        links: ["fetch", "2.5s timeout"],
        extra: ["Rerouting", "jam ahead → change at the last stop"],
        note: "Trade-off: if live traffic fails or takes over 2.5 seconds, Hop falls back to its own Lagos model, so a plan always comes back.",
        metric: "Traffic cached 5 min per trip"
      }
    },
    {
      title: "Orbit",
      type: "3D web experience · Live",
      year: "2026",
      description: "An interactive 3D Earth in the browser: real NASA day, night and cloud maps, sunlight placed by the current UTC time, a live ISS tracker and open NASA Earth events pinned to the globe.",
      problem: 'Most space and Earth visuals online are static pictures or heavy apps. I wanted a real, live Earth you can explore in a browser tab, on an ordinary laptop.',
      built: 'A WebGL Earth with custom shaders for atmosphere, city lights and clouds, the sun placed by real UTC time, a live ISS tracker, NASA EONET events, an orbiting Moon, landmarks, and Zen and Capture modes.',
      stack: ["React", "TypeScript", "Three.js", "React Three Fiber"],
      live: "https://orbit-orcin-mu-79.vercel.app",
      code: "https://github.com/davidemmanuel-dev/orbit",
      image: "img/orbit.webp",
      caseUrl: "/work/orbit",
      statusCheck: true,
      logic: {
        flow: [["Browser", "React · WebGL"], ["Scene", "Three.js · shaders"], ["Live data", "ISS · NASA EONET"]],
        links: ["R3F", "every 15s"],
        extra: ["Sun position", "worked out from the current UTC time"],
        note: "Trade-off: if the ISS or NASA feeds fail, Orbit switches to a simulated orbit and saved events, so the globe never goes empty.",
        metric: "8K NASA Earth textures"
      }
    },
    {
      title: "Naija Sip",
      type: "Animated website · Live",
      year: "2026",
      description: "An animated showcase of four Nigerian drinks: Zobo, Chapman, Kunu and Tigernut, each with its own colours, glass and floating ingredients.",
      problem: "Local drinks we love are rarely presented with the care that big drink brands get online.",
      built: "A one-page site where each drink takes over the screen with a colour sweep, a splash and its own ingredients. Works with taps, swipes, scrolling and arrow keys, and calms the motion for people who ask for less.",
      stack: ["HTML", "CSS", "JavaScript", "GSAP"],
      live: "https://naija-sip.vercel.app",
      code: "https://github.com/davidemmanuel-dev/naija-sip",
      image: "img/naija-sip.webp",
      imageAlt: "Naija Sip showing a glass of Zobo with floating hibiscus",
      statusCheck: true,
      logic: {
        flow: [["Browser", "Phone or computer"], ["JavaScript", "GSAP animations"], ["Vercel", "static hosting"]],
        links: ["tap or swipe", "deployed from GitHub"],
        extra: ["Reduced motion", "intro skipped, movement calmed"],
        note: "Trade-off: no framework and no build step, so the code stays small and easy to read, with GSAP as the only library.",
        metric: "4 drinks, each with its own scene"
      }
    }
  ],

  // Real quotes only. Add one and the "Kind words" section appears by itself.
  // { quote: "…", name: "Full name", role: "Role, organisation" }
  testimonials: [],

  // Each item can name an icon file from img/icons/ ("name|icon").
  skills: [
    { group: "Front end",   items: ["HTML|html5", "CSS|css", "JavaScript|javascript", "TypeScript|typescript", "React|react", "Next.js|nextdotjs", "Tailwind CSS|tailwindcss", "Vite|vite", "Three.js"] },
    { group: "Back end",    items: ["Python|python", "Node.js|nodedotjs", "Express.js|express", "Django|django", "FastAPI|fastapi", "PostgreSQL|postgresql", "SQLite|sqlite", "Supabase|supabase"] },
    { group: "Test & ship", items: ["Playwright", "Git & GitHub|git", "Vercel|vercel", "Claude Code|claude"] },
    { group: "Learning now", items: ["HTML|html5", "CSS|css", "Python|python"] }
  ],

  experience: [
    { role: "Designer & developer, LeadMinder", org: "leadminder.com.ng", period: "2026 — Now",
      text: "Designed and built a lead-tracking app for small businesses, from the phone-first screens to the database access rules." },
    { role: "Founder & developer, UniCommand", org: "unicommand.com.ng", period: "2026 — Now",
      text: "Designed and built a study website for Nigerian university students, from database security to the AI study tools." },
    { role: "Builder, Vero", org: "Personal AI assistant", period: "2026 — Now",
      text: "Built a self-hosted AI assistant on Claude and local models, with tool approvals, 2FA and an audit log."
    },
    { role: "Developer, Hop", org: "3codedevs (team)", period: "2026",
      text: "Part of the team building a when-to-leave and ride-or-rent planner for Lagos commuters." }
  ]
};
