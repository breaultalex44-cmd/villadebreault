/* ==========================================================================
   Villa de Brèault — project directory
   1. Data  2. Utilities  3. State  4. Covers  5. Rendering  6. Filtering
   7. Project dialog  8. Palette  9. Compare  10. GitHub API  11. Boot
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     1. DATA
     Edit this section to change copy, add live links or add new projects.
     Live GitHub details (stars, language, last push) are layered on top
     automatically when the GitHub API is reachable.
     --------------------------------------------------------------------- */
  const USER = "breaultalex44-cmd";
  const GH = "https://github.com/" + USER;
  const PAGES = (repo) => "https://" + USER + ".github.io/" + repo + "/";

  const CATEGORIES = [
    { id: "canada", label: "Canada hubs" },
    { id: "money", label: "Money and tools" },
    { id: "media", label: "Media and play" },
    { id: "workshop", label: "Workshop" }
  ];

  const STATUS = {
    live: { label: "Live", sort: 0 },
    beta: { label: "Early build", sort: 1 },
    wip: { label: "Seedling", sort: 2 }
  };

  const PROJECTS = [
    {
      slug: "econo-master", repo: "EconoMaster", name: "EconoMaster", version: "v5.5",
      tagline: "A sovereign economy, trade and defence simulator centred on Canada.",
      desc: [
        "EconoMaster lets you run a national economy: set tax and monetary levers, negotiate trade deals, fund public services and watch the consequences compound quarter after quarter.",
        "A cabinet advisory board and an executive dashboard keep the macro picture readable while the ledger engine does the hard arithmetic."
      ],
      features: [
        "Executive dashboard tracking eight macro indicators, from real GDP and CPI inflation to the CAD/USD rate and trade balance",
        "Structural-deficit rule: spending that stays raised for eight quarters becomes permanent and accrues compounding interest",
        "Sovereign policy levers for income, corporate and sales taxes, carbon pricing, the Bank of Canada rate and capital gains inclusion",
        "Nine public-service pillars, from healthcare and education to veterans affairs and childcare",
        "Fifteen Canadian industries with dynamic free-trade agreements and an AI negotiator"
      ],
      category: "canada", status: "live", featured: true,
      tags: ["Simulation", "Economics", "Canada", "Dashboard"], stack: ["HTML", "CSS", "JavaScript"],
      live: PAGES("EconoMaster"), accent: "#e0554a", pattern: "ledger", pushed: null
    },
    {
      slug: "maple-toolkit", repo: "mapletoolkit", name: "Maple Toolkit",
      tagline: "Canada hub and calculators, built mobile-first for Canadians.",
      desc: [
        "A fast, lightweight web app that puts the everyday numbers Canadians need in one place: taxes, mortgages, savings, unit conversion and a live newsroom.",
        "It follows the system's light or dark mode automatically and respects safe-area padding on modern phones."
      ],
      features: [
        "Sales tax breakdowns (GST, HST, PST) for every province",
        "Mortgage payments with semi-annual compounding, plus income tax bracket and TFSA growth estimators",
        "Multi-unit conversion utilities",
        "Live feeds for news, diplomacy, economics, provincial stories, elections and active conflicts",
        "Preferences and calculator settings saved in the browser"
      ],
      category: "canada", status: "live", featured: true,
      tags: ["Calculators", "Finance", "Canada", "News", "PWA-ready"], stack: ["HTML", "CSS", "JavaScript"],
      live: PAGES("mapletoolkit"), accent: "#ff7a59", pattern: "keys", pushed: null
    },
    {
      slug: "the-six", repo: "TheSiX", name: "The SiX", version: "PWA",
      tagline: "An Ontario tax oracle and budget tracker that knows the fine print.",
      desc: [
        "The SiX answers the question every shopper in Ontario eventually asks: how much tax is this, really? It applies provincial rules by item type and by where you are buying.",
        "Every entry feeds a live budget bar, so you see the impact of each purchase before the receipt does."
      ],
      features: [
        "Place-aware rules: the same muffin is taxed differently at a bakery than in a supermarket multi-pack",
        "Restaurant and prepared-food point-of-sale rebate logic",
        "Budget progress bar that turns red when spending passes the limit",
        "Each entry shows its percentage impact on the budget and the running tax total",
        "Ledger kept on-device with a sliding two-hour cache window"
      ],
      category: "money", status: "live", featured: true,
      tags: ["Tax", "Budget", "Ontario", "PWA"], stack: ["HTML", "CSS", "JavaScript"],
      live: PAGES("TheSiX"), accent: "#f0b955", pattern: "tax", pushed: null
    },
    {
      slug: "route-401", repo: "Route401", name: "Route401", version: "v5.0",
      tagline: "A global and Canadian intelligence matrix covering 100+ places.",
      desc: [
        "Route401 profiles more than fifty Canadian cities, towns and territorial hubs alongside fifty world metropolises, and lets you rank them on the measures that matter to you.",
        "Save places into folders with reminders and notes, then carry the whole database between devices as a JSON file."
      ],
      features: [
        "100+ locations across six continents with live search and region toggles",
        "Sort by population, density, HDI, crime index, GDP per capita or total GDP",
        "Custom folders such as Bucket List and Travel, with dates, notes and checklists",
        "Econometric modelling for any town or city that isn't on the list",
        "Export and import everything as a portable JSON file"
      ],
      category: "canada", status: "live", featured: true,
      tags: ["Data", "Travel", "Canada", "Dashboard"], stack: ["HTML", "CSS", "JavaScript"],
      live: PAGES("Route401"), accent: "#6fb2d2", pattern: "route", pushed: null
    },
    {
      slug: "two-fur", repo: "two-fur", name: "Two-Fur", version: "Frost and Aurora",
      tagline: "A pan-Canadian winter calendar with holidays, festivals and a moon engine.",
      desc: [
        "Two-Fur combines every Canadian statutory holiday with global festivals, world elections and live moon phases in one fluid calendar.",
        "On phones it uses a draggable bottom sheet so everything is reachable with one thumb."
      ],
      features: [
        "Statutory and provincial holidays for all provinces and territories across 2026 to 2028",
        "More than fifteen world festivals, including Venice Carnival, Holi, Oktoberfest and Diwali",
        "Real-time lunar phase calculation drawn on the calendar cells",
        "World elections and UN observances",
        "Personal event logging with categories, priorities, locations and pinned badges"
      ],
      category: "canada", status: "live",
      tags: ["Calendar", "Canada", "Astronomy", "Mobile-first"], stack: ["HTML", "CSS", "JavaScript"],
      live: PAGES("two-fur"), accent: "#9ad7e8", pattern: "moon", pushed: null
    },
    {
      slug: "archives-de-canada", repo: "ArchivesdeCanada", name: "Archives de Canada", version: "v5.0",
      tagline: "A bilingual national directory of global journalism and media.",
      desc: [
        "Archives de Canada is a lightweight, zero-dependency directory of news outlets from Canada and around the world, written in English and French.",
        "Search by outlet, country, region or broadcast language, and keep a personal shortlist of favourites."
      ],
      features: [
        "Search by outlet name, country, region or broadcast language",
        "Region pills: Canada, United States, Europe, Africa, Asia, Oceania and International",
        "Favourites filter for bookmarked sources",
        "Bilingual interface (English and French)"
      ],
      category: "canada", status: "live",
      tags: ["Directory", "News", "Bilingual", "Canada"], stack: ["HTML", "CSS", "JavaScript"],
      live: null, accent: "#d9695f", pattern: "press", pushed: null
    },
    {
      slug: "canvas-de-canada", repo: "CanvasdeCanada", name: "Canvas de Canada",
      tagline: "The exhibition site, with its older versions kept in the commit history.",
      desc: [
        "Canvas de Canada is a standalone exhibition site. Earlier iterations are preserved in the repository's commit history, so you can trace how it evolved."
      ],
      features: [
        "Hosted as a live exhibition site",
        "Full version history preserved in commits"
      ],
      category: "canada", status: "live",
      tags: ["Exhibition", "Canada", "Showcase"], stack: ["HTML"],
      live: PAGES("CanvasdeCanada"), accent: "#c9b8ff", pattern: "canvas", pushed: null
    },
    {
      slug: "subtech", repo: "SubTech", name: "SubTech", version: "v2.5.0",
      tagline: "A smart dashboard for subscriptions and free-trial deadlines.",
      desc: [
        "SubTech is a single-page dashboard that shows what you pay for, which free trials are about to convert, and what your spending will look like when they do."
      ],
      features: [
        "Active subscription count and free-trial metrics at a glance",
        "Normalised spend analysis with projected costs after trials convert",
        "Monthly and yearly toggle that reveals long-term compounding costs"
      ],
      category: "money", status: "live",
      tags: ["Subscriptions", "Budget", "Dashboard"], stack: ["HTML", "CSS", "JavaScript"],
      live: null, accent: "#4fd1c5", pattern: "cycle", pushed: null
    },
    {
      slug: "nexus-v", repo: "nexus-v", name: "NEXUS-V", version: "v12.0",
      tagline: "A cyberpunk operations deck with a stock exchange and a quantum R&B synth.",
      desc: [
        "NEXUS-V is a self-contained single-page game world: a tactical shell, a simulated global stock exchange and a Web Audio synthesiser, all rendered over holographic matrix rain.",
        "Nothing to install and no dependencies. Game state persists in the browser."
      ],
      features: [
        "Encrypted shell with 32+ commands and real-time feedback",
        "Global cyber-stock exchange where you can short stocks or attack markets",
        "Web Audio sub-bass synthesiser from 20 to 250 Hz with 60 to 200 BPM sync",
        "Interactive tutorial with an autopilot commander",
        "Canvas-drawn matrix rain and glassmorphism interface"
      ],
      category: "media", status: "live",
      tags: ["Game", "Web Audio", "Canvas", "Cyberpunk"], stack: ["HTML", "CSS", "JavaScript"],
      live: PAGES("nexus-v"), accent: "#39ff9c", pattern: "matrix", pushed: "2026-11-11T20:15:35Z"
    },
    {
      slug: "mmc", repo: "MMC", name: "Montreal MC",
      tagline: "A studio broadcast deck for screening YouTube with cue sheets and loops.",
      desc: [
        "Montreal MC turns any YouTube video into a studio screening: queue sessions, mark cues, loop segments and light the stage with bias glow."
      ],
      features: [
        "Paste any YouTube link, short link, Shorts or live URL, or a raw video ID",
        "Session queue with reorder, remove and auto-advance",
        "A to B segment looping and a scrubbable timeline with buffer bar",
        "Timestamped cue sheets with JSON export and import",
        "Playback from 0.25x to 2x, theatre and fullscreen modes"
      ],
      category: "media", status: "live",
      tags: ["Video", "Broadcast", "Tools", "YouTube"], stack: ["HTML", "CSS", "JavaScript"],
      live: PAGES("MMC"), accent: "#ffb066", pattern: "wave", pushed: null
    },
    {
      slug: "bubbles-gb", repo: "bubblesgb", name: "Bubbles GB",
      tagline: "A dark-mode interest matrix that ranks what matters to you.",
      desc: [
        "Bubbles GB is a personal dashboard for ranking hobbies and focus areas. Drag items to re-rank them, then save dated snapshots to see how your priorities shift."
      ],
      features: [
        "Drag-and-drop ranking with climb and drop deltas against your latest snapshot",
        "Enjoyability bars on a 1 to 100 scale",
        "Mission history vault of dated snapshots",
        "Portable JSON import and export",
        "Cloud sync through Firebase with an automatic local fallback"
      ],
      category: "media", status: "live",
      tags: ["Dashboard", "Ranking", "Tailwind", "Firebase"], stack: ["HTML", "Tailwind CSS", "JavaScript"],
      live: null, accent: "#7aa7ff", pattern: "bubbles", pushed: null
    },
    {
      slug: "nhl-32", repo: "NHL32", name: "NHL 32",
      tagline: "A hockey prototype that isn't playable yet.",
      desc: ["NHL 32 is an early prototype. It doesn't function yet, but the repository is open under the MIT licence."],
      features: ["Open source under the MIT licence"],
      category: "media", status: "beta",
      tags: ["Hockey", "Prototype", "Game"], stack: ["HTML"],
      live: null, accent: "#8ec5ff", pattern: "rink", pushed: null
    },
    {
      slug: "breaults-furniture", repo: "breaultsfurniture", name: "Breault's Furniture",
      tagline: "Building something impeccable.",
      desc: ["A new site in the early stages of construction. The repository currently holds the foundation."],
      features: ["In active development, last pushed within the past day at time of writing"],
      category: "workshop", status: "wip",
      tags: ["Storefront", "In progress"], stack: ["HTML"],
      live: null, accent: "#d9b382", pattern: "blocks", pushed: "2026-12-19T22:42:04Z"
    },
    {
      slug: "untitled", repo: "untitled-", name: "Untitled",
      tagline: "An experiment that hasn't found its name yet.",
      desc: ["A small HTML experiment waiting for a title and a purpose."],
      features: ["Single-page HTML experiment"],
      category: "workshop", status: "wip",
      tags: ["Experiment"], stack: ["HTML"],
      live: null, accent: "#b8c4c2", pattern: "blocks", pushed: "2026-11-26T21:47:29Z"
    },
    {
      slug: "tiktok-project", repo: "tiktok-project", name: "TikTok Project",
      tagline: "An alpha-stage social video idea.",
      desc: ["An alpha repository exploring a short-video project."],
      features: ["Alpha stage"],
      category: "workshop", status: "wip",
      tags: ["Social", "Alpha"], stack: [],
      live: null, accent: "#ff4f8b", pattern: "blocks", pushed: null
    },
    {
      slug: "sensoryzen", repo: "sensoryzen", name: "Sensoryzen",
      tagline: "A calm, sensory-friendly space in the making.",
      desc: ["A newly started repository. Details will land here as the project takes shape."],
      features: ["Repository created, build not started"],
      category: "workshop", status: "wip",
      tags: ["Wellbeing", "Seedling"], stack: [],
      live: null, accent: "#8be0c6", pattern: "bubbles", pushed: null
    },
    {
      slug: "ricky-julian-bubbles-randy", repo: "ricky-julian-bubbles-and-randy", name: "Ricky, Julian, Bubbles and Randy",
      tagline: "A creative side project in the workshop.",
      desc: ["A creative repository that's still waiting for its first write-up."],
      features: ["Repository created, documentation pending"],
      category: "workshop", status: "wip",
      tags: ["Creative", "Seedling"], stack: [],
      live: null, accent: "#e7c46a", pattern: "bubbles", pushed: null
    }
  ];

  const SOCIALS = [
    { id: "github", name: "GitHub", blurb: "Source code, releases and discussions.", handle: "github.com/" + USER, url: GH, bg: "#24292f", icon: "github" },
    { id: "facebook", name: "Facebook", blurb: "Community updates and announcements.", handle: "facebook.com/villedebreault", url: "https://www.facebook.com/villedebreault", bg: "#1877f2", icon: "facebook" },
    { id: "instagram", name: "Instagram", blurb: "Photos and behind-the-scenes moments.", handle: "@villadebreault", url: "https://www.instagram.com/villadebreault/?hl=en", bg: "linear-gradient(135deg,#f58529,#dd2a7b 55%,#8134af)", icon: "instagram" },
    { id: "crunchbase", name: "Crunchbase", blurb: "The company profile for Villa de Brèault.", handle: "crunchbase.com/organization/villadebrèault", url: "https://www.crunchbase.com/organization/villadebr%C3%A8ault", bg: "#146aff", icon: "crunchbase" },
    { id: "updates", name: "Update page", blurb: "Release notes and what's coming next.", handle: "TheSiX discussion #3", url: GH + "/TheSiX/discussions/3", bg: "#c8281e", icon: "updates" }
  ];

  const ICONS = {
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1L3.2 9.3l6.1-.9z"/></svg>',
    cmp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 4v16M15 4v16M4 9h16M4 15h16" opacity="0"/><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V14h2.7v8h3.1z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
    crunchbase: '<svg viewBox="0 0 24 24" fill="currentColor"><text x="12" y="16.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="11">cb</text></svg>',
    updates: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>'
  };

  /* ---------------------------------------------------------------------
     2. UTILITIES
     --------------------------------------------------------------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const store = {
    get(k, d) { try { const v = localStorage.getItem("vdb:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("vdb:" + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const bySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
  const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || id;

  function shortAgo(iso) {
    if (!iso) return "unknown";
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 3600) return "just now";
    if (s < 86400) return Math.floor(s / 3600) + "h ago";
    if (s < 86400 * 30) return Math.floor(s / 86400) + "d ago";
    if (s < 86400 * 365) return Math.floor(s / 86400 / 30) + "mo ago";
    return Math.floor(s / 86400 / 365) + "y ago";
  }
  function longDate(iso) {
    if (!iso) return "Unknown";
    return new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });
  }
  function highlight(text, terms) {
    const safe = esc(text);
    const ts = terms.filter((t) => t.length > 1).map((t) => escRe(esc(t)));
    if (!ts.length) return safe;
    return safe.replace(new RegExp("(" + ts.join("|") + ")", "gi"), "<mark>$1</mark>");
  }
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("show"), 2400);
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (err) { /* ignore */ }
      ta.remove();
    }
    toast("Link copied");
  }
  function pageUrl(slug) {
    const base = location.href.split("#")[0].split("?")[0];
    return slug ? base + "#" + slug : base;
  }
  function setUrlState() {
    try {
      const u = new URL(location.href);
      state.q ? u.searchParams.set("q", state.q) : u.searchParams.delete("q");
      state.cat !== "all" ? u.searchParams.set("cat", state.cat) : u.searchParams.delete("cat");
      history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (e) { /* file:// or sandboxed frames can refuse this */ }
  }

  /* ---------------------------------------------------------------------
     3. STATE
     --------------------------------------------------------------------- */
  const state = {
    q: "",
    cat: "all",
    status: "all",
    tags: new Set(),
    sort: store.get("sort", "featured"),
    view: store.get("view", "grid"),
    pinned: new Set(store.get("pinned", [])),
    compare: [],
    list: [],
    apiMode: "pending",
    openSlug: null,
    tab: "overview"
  };

  const pushedOf = (p) => (p.api && p.api.pushed_at) || p.pushed || null;
  const starsOf = (p) => (p.api && p.api.stargazers_count) || 0;
  const langOf = (p) => (p.api && p.api.language) || (p.stack[0] || null);

  PROJECTS.forEach((p) => {
    p.hay = [p.name, p.repo, p.tagline, p.desc.join(" "), p.features.join(" "), p.tags.join(" "), p.stack.join(" "), catLabel(p.category)].join(" ").toLowerCase();
  });

  /* ---------------------------------------------------------------------
     4. GENERATIVE COVERS
     Each project gets a unique SVG cover drawn from its slug, accent
     colour and a pattern that hints at what it does.
     --------------------------------------------------------------------- */
  function hash(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
  function rng(seed) { return function () { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function mix(hex, to, a) {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [r1, g1, b1] = p(hex), [r2, g2, b2] = p(to);
    const m = (x, y) => Math.round(x + (y - x) * a).toString(16).padStart(2, "0");
    return "#" + m(r1, r2) + m(g1, g2) + m(b1, b2);
  }

  const PATTERNS = {
    ledger(r, c) {
      let o = "";
      for (let i = 0; i < 10; i++) o += `<rect x="18" y="${14 + i * 15}" width="${40 + r() * 230}" height="7" rx="3.5" fill="${c}" opacity="${0.25 + r() * 0.6}"/>`;
      let d = "M18 150"; for (let i = 1; i <= 8; i++) d += ` L${18 + i * 36} ${150 - 20 - r() * 100}`;
      return o + `<path d="${d}" fill="none" stroke="#fff" stroke-width="2" opacity=".75" stroke-linejoin="round"/>`;
    },
    keys(r, c) {
      let o = "";
      for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) {
        const on = r() > 0.55;
        o += `<rect x="${22 + x * 48}" y="${24 + y * 44}" width="40" height="36" rx="8" fill="${on ? c : "none"}" stroke="${c}" stroke-width="1.5" opacity="${on ? 0.85 : 0.45}"/>`;
      }
      return o;
    },
    matrix(r, c) {
      let o = "";
      for (let x = 10; x < 320; x += 14) {
        const n = 3 + Math.floor(r() * 9), y0 = r() * 60;
        for (let i = 0; i < n; i++) o += `<rect x="${x}" y="${y0 + i * 13}" width="6" height="8" rx="1" fill="${c}" opacity="${(i + 1) / n}"/>`;
      }
      return o;
    },
    moon(r, c) {
      let o = "";
      for (let i = 0; i < 7; i++) {
        const cx = 30 + i * 43, cy = 85 + Math.sin(i) * 14;
        o += `<circle cx="${cx}" cy="${cy}" r="17" fill="${c}" opacity=".9"/><circle cx="${cx + (i - 3) * 6}" cy="${cy}" r="17" fill="#10211e"/>`;
      }
      return o + `<path d="M10 140h300" stroke="${c}" stroke-opacity=".35" stroke-dasharray="3 6"/>`;
    },
    route(r, c) {
      const d = "M-10 140 C 60 140, 70 40, 150 80 S 260 130, 330 30";
      let o = `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="10 9"/>`;
      for (let i = 0; i < 5; i++) o += `<circle cx="${40 + r() * 240}" cy="${20 + r() * 130}" r="${2 + r() * 3}" fill="${c}" opacity=".7"/>`;
      return o;
    },
    press(r, c) {
      let o = `<rect x="20" y="18" width="110" height="14" rx="3" fill="${c}"/>`;
      for (let col = 0; col < 2; col++) for (let i = 0; i < 9; i++) o += `<rect x="${20 + col * 150}" y="${46 + i * 12}" width="${90 + r() * 50}" height="5" rx="2.5" fill="#fff" opacity="${0.18 + r() * 0.25}"/>`;
      return o + `<rect x="190" y="18" width="110" height="14" rx="3" fill="#fff" opacity=".4"/>`;
    },
    tax(r, c) {
      let o = `<path d="M60 12h200v140l-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8-12-8-12 8V12z" fill="#fff" opacity=".1"/>`;
      for (let i = 0; i < 8; i++) o += `<rect x="78" y="${26 + i * 15}" width="${50 + r() * 50}" height="6" rx="3" fill="#fff" opacity=".4"/><rect x="${200 - r() * 20}" y="${26 + i * 15}" width="${40 - r() * 0 }" height="6" rx="3" fill="${c}" opacity=".85" transform="translate(-20 0)"/>`;
      return o;
    },
    wave(r, c) {
      let o = "";
      for (let k = 0; k < 4; k++) {
        const a = 10 + r() * 28, f = 0.02 + r() * 0.03, ph = r() * 6;
        let d = ""; for (let x = 0; x <= 320; x += 6) d += (x ? " L" : "M") + x + " " + (85 + Math.sin(x * f + ph) * a + (k - 1.5) * 10).toFixed(1);
        o += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2" opacity="${0.9 - k * 0.2}"/>`;
      }
      return o + `<rect x="196" y="10" width="2" height="150" fill="#fff" opacity=".8"/>`;
    },
    bubbles(r, c) {
      let o = "";
      for (let i = 0; i < 16; i++) { const rad = 6 + r() * 30; o += `<circle cx="${r() * 320}" cy="${r() * 170}" r="${rad}" fill="${r() > 0.6 ? c : "none"}" stroke="${c}" stroke-width="1.5" opacity="${0.3 + r() * 0.6}"/>`; }
      return o;
    },
    blocks(r, c) {
      let o = "";
      for (let y = 0; y < 5; y++) for (let x = 0; x < 9; x++) if (r() > 0.4) o += `<rect x="${14 + x * 34}" y="${14 + y * 30}" width="26" height="22" rx="4" fill="${r() > 0.7 ? c : "none"}" stroke="${c}" opacity="${0.35 + r() * 0.5}"/>`;
      return o;
    },
    rink(r, c) {
      return `<rect x="30" y="20" width="260" height="130" rx="44" fill="none" stroke="${c}" stroke-width="2"/><path d="M160 20v130" stroke="${c}" stroke-width="2" opacity=".7"/><circle cx="160" cy="85" r="24" fill="none" stroke="${c}" stroke-width="2"/><path d="M100 20v130M220 20v130" stroke="#fff" stroke-opacity=".3"/><circle cx="82" cy="52" r="3" fill="${c}"/><circle cx="238" cy="118" r="3" fill="${c}"/>`;
    },
    canvas(r, c) {
      let o = "";
      for (let i = 0; i < 9; i++) o += `<rect x="${r() * 240}" y="${r() * 110}" width="${40 + r() * 90}" height="${30 + r() * 60}" rx="3" fill="${i % 2 ? c : "#fff"}" opacity="${0.15 + r() * 0.3}" transform="rotate(${(r() * 16 - 8).toFixed(1)} 160 85)"/>`;
      return o;
    },
    cycle(r, c) {
      let o = "";
      for (let i = 1; i <= 6; i++) { const rad = i * 15; o += `<circle cx="160" cy="85" r="${rad}" fill="none" stroke="${c}" stroke-width="${i % 2 ? 4 : 2}" stroke-dasharray="${(rad * 2 * Math.PI * (0.35 + r() * 0.5)).toFixed(0)} 999" transform="rotate(${(r() * 360).toFixed(0)} 160 85)" opacity="${1 - i * 0.1}"/>`; }
      return o;
    }
  };

  function coverSVG(p) {
    const r = rng(hash(p.slug));
    const id = "g" + hash(p.slug).toString(36);
    const top = mix(p.accent, "#0b1816", 0.78), bot = mix(p.accent, "#0b1816", 0.92);
    const body = (PATTERNS[p.pattern] || PATTERNS.blocks)(r, p.accent);
    return `<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.name)} artwork" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="320" height="170" fill="url(#${id})"/>${body}</svg>`;
  }

  /* ---------------------------------------------------------------------
     5. RENDERING
     --------------------------------------------------------------------- */
  const grid = $("#grid");

  function badge(p) { return `<span class="badge ${p.status}">${STATUS[p.status].label}${p.version && p.status === "live" ? " " + esc(p.version) : ""}</span>`; }

  function cardHTML(p, terms) {
    const pinned = state.pinned.has(p.slug);
    const inCmp = state.compare.includes(p.slug);
    const pushed = pushedOf(p);
    return `<li><article class="card${pinned ? " pinned" : ""}" data-slug="${p.slug}">
      <div class="cover">${coverSVG(p)}</div>
      <div class="cover-badges">${badge(p)}</div>
      <div class="card-body">
        <div class="text">
          <h3><button type="button" data-open="${p.slug}">${highlight(p.name, terms)}</button></h3>
          <p class="tagline">${highlight(p.tagline, terms)}</p>
        </div>
        <div class="meta">${p.tags.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="card-foot">
          <button class="mini" type="button" data-act="pin" data-slug="${p.slug}" aria-pressed="${pinned}" aria-label="${pinned ? "Unpin" : "Pin"} ${esc(p.name)}" title="Pin">${ICONS.pin}</button>
          <button class="mini" type="button" data-act="cmp" data-slug="${p.slug}" aria-pressed="${inCmp}" aria-label="${inCmp ? "Remove" : "Add"} ${esc(p.name)} ${inCmp ? "from" : "to"} comparison" title="Compare">${ICONS.cmp}</button>
          <a class="mini" href="${GH}/${p.repo}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} on GitHub" title="View repository">${ICONS.code}</a>
          ${p.live ? `<a class="mini" href="${p.live}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(p.name)} live site" title="Open live site">${ICONS.ext}</a>` : ""}
          <span class="spacer"></span>
          <span class="small">${pushed ? shortAgo(pushed) : ""}</span>
        </div>
      </div>
    </article></li>`;
  }

  function renderGrid() {
    const { list, terms } = runFilter();
    state.list = list;
    grid.classList.toggle("is-list", state.view === "list");
    $("#viewGrid").setAttribute("aria-pressed", String(state.view === "grid"));
    $("#viewList").setAttribute("aria-pressed", String(state.view === "list"));

    if (!list.length) {
      grid.innerHTML = `<li style="grid-column:1/-1"><div class="empty"><h3>No projects match</h3><p>Try a shorter search, or clear the filters to see all ${PROJECTS.length} projects.</p><button class="btn btn-solid" type="button" data-act="reset">Reset filters</button></div></li>`;
    } else {
      grid.innerHTML = list.map((p) => cardHTML(p, terms)).join("");
    }
    const sortLabel = { featured: "featured first", recent: "recently updated", name: "A to Z", stars: "by stars" }[state.sort];
    $("#count").innerHTML = `${list.length} of ${PROJECTS.length} projects<small>sorted ${sortLabel}</small>`;
    renderActiveFilters();
    renderCats();
    renderTray();
    $("#searchForm").classList.toggle("has-value", !!state.q);
  }

  function renderActiveFilters() {
    const chips = [];
    if (state.q) chips.push(["q", `Search: ${state.q}`]);
    if (state.cat !== "all") chips.push(["cat", catLabel(state.cat)]);
    if (state.status !== "all") chips.push(["status", STATUS[state.status].label]);
    state.tags.forEach((t) => chips.push(["tag:" + t, t]));
    $("#activeFilters").innerHTML = chips.map(([k, l]) => `<button class="chip" type="button" data-remove="${esc(k)}" aria-label="Remove filter ${esc(l)}">${esc(l)} <span aria-hidden="true">×</span></button>`).join("");
  }

  function renderCats() {
    const counts = { all: PROJECTS.length };
    CATEGORIES.forEach((c) => (counts[c.id] = PROJECTS.filter((p) => p.category === c.id).length));
    const rows = [{ id: "all", label: "All projects" }].concat(CATEGORIES);
    $("#catList").innerHTML = rows.map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${state.cat === c.id}"><span>${c.label}</span><span class="n">${counts[c.id]}</span></button>`).join("");
  }

  function renderTags() {
    const freq = {};
    PROJECTS.forEach((p) => p.tags.concat(p.stack).forEach((t) => (freq[t] = (freq[t] || 0) + 1)));
    const top = Object.entries(freq).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 16).map(([t]) => t);
    $("#tagCloud").innerHTML = top.map((t) => `<button class="chip" type="button" data-tag="${esc(t)}" aria-pressed="${state.tags.has(t)}">${esc(t)}</button>`).join("");
  }

  function renderFlagships() {
    $("#flagRow").innerHTML = PROJECTS.filter((p) => p.featured).map((p) => `
      <article class="flag">
        <div class="cover">${coverSVG(p)}</div>
        <div class="flag-body">
          <div class="meta">${badge(p)}</div>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.tagline)}</p>
          <ul>${p.features.slice(0, 3).map((f) => `<li>${esc(f.length > 96 ? f.slice(0, 93).replace(/\s+\S*$/, "") + "…" : f)}</li>`).join("")}</ul>
          <div class="flag-actions">
            <button class="btn btn-solid" type="button" data-open="${p.slug}">See details</button>
            ${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener noreferrer">Open live site</a>` : ""}
          </div>
        </div>
      </article>`).join("");
  }

  function renderSocials() {
    $("#socialGrid").innerHTML = SOCIALS.map((s) => `
      <a class="social" href="${s.url}" target="_blank" rel="noopener noreferrer">
        <span class="ico" style="background:${s.bg}">${ICONS[s.icon]}</span>
        <b>${esc(s.name)}</b>
        <span>${esc(s.blurb)}</span>
        <span class="handle">${esc(s.handle)}</span>
      </a>`).join("");
  }

  function renderStats() {
    const dates = PROJECTS.map(pushedOf).filter(Boolean).sort().reverse();
    const set = (k, v) => { const el = $(`[data-stat="${k}"]`); if (el) el.textContent = v; };
    set("total", PROJECTS.length);
    set("live", PROJECTS.filter((p) => p.status === "live").length);
    set("categories", CATEGORIES.length);
    set("updated", dates[0] ? shortAgo(dates[0]) : "recently");
  }

  function renderHints() {
    const hints = ["is:live", "is:pinned", "tax", "calendar", "simulator", "canada"];
    $("#searchHints").innerHTML = '<span class="hint-label">Try</span>' + hints.map((h) => `<button class="chip" type="button" data-hint="${h}">${h}</button>`).join("");
  }

  function renderTray() {
    const tray = $("#tray");
    tray.classList.toggle("show", state.compare.length > 0);
    $("#trayNames").innerHTML = state.compare.map((s) => `<span>${esc(bySlug(s).name)}</span>`).join("");
    $("#openCompare").disabled = state.compare.length < 2;
    $("#openCompare").textContent = state.compare.length < 2 ? "Pick one more" : "Compare " + state.compare.length;
  }

  /* ---------------------------------------------------------------------
     6. FILTERING AND SEARCH
     Operators: is:live | is:pinned | is:flagship | cat:canada | tag:data | lang:html
     Everything else is matched against names, tags, copy and features.
     --------------------------------------------------------------------- */
  function subsequence(needle, hay) { let i = 0; for (const ch of hay) if (ch === needle[i]) i++; return i === needle.length; }

  function runFilter() {
    const tokens = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const ops = [], terms = [];
    tokens.forEach((t) => (/^(is|cat|tag|lang):\S+/.test(t) ? ops.push(t) : terms.push(t)));

    let list = PROJECTS.map((p) => {
      if (state.cat !== "all" && p.category !== state.cat) return null;
      if (state.status !== "all" && p.status !== state.status) return null;
      for (const t of state.tags) if (!p.tags.concat(p.stack).includes(t)) return null;
      for (const op of ops) {
        const [k, v] = op.split(":");
        if (k === "is") {
          if (v === "live" && p.status !== "live") return null;
          if (v === "pinned" && !state.pinned.has(p.slug)) return null;
          if (v === "flagship" && !p.featured) return null;
          if (v === "early" && p.status === "live") return null;
        } else if (k === "cat" && !(p.category === v || catLabel(p.category).toLowerCase().includes(v))) return null;
        else if (k === "tag" && !p.tags.concat(p.stack).some((t) => t.toLowerCase().includes(v))) return null;
        else if (k === "lang" && !(langOf(p) || "").toLowerCase().includes(v) && !p.stack.some((s) => s.toLowerCase().includes(v))) return null;
      }
      let score = 0;
      const name = p.name.toLowerCase(), tags = p.tags.join(" ").toLowerCase(), tl = p.tagline.toLowerCase();
      for (const t of terms) {
        let s = 0;
        if (name.startsWith(t)) s = 14; else if (name.includes(t) || p.repo.toLowerCase().includes(t)) s = 10;
        else if (tags.includes(t)) s = 6; else if (tl.includes(t)) s = 4; else if (p.hay.includes(t)) s = 2;
        else if (t.length > 2 && subsequence(t, name.replace(/\s+/g, ""))) s = 1;
        if (!s) return null;
        score += s;
      }
      return { p, score };
    }).filter(Boolean);

    const rank = (p) => (p.featured ? 0 : 1) * 10 + STATUS[p.status].sort;
    const time = (p) => (pushedOf(p) ? new Date(pushedOf(p)).getTime() : 0);
    list.sort((a, b) => {
      if (terms.length && b.score !== a.score) return b.score - a.score;
      switch (state.sort) {
        case "recent": return time(b.p) - time(a.p) || a.p.name.localeCompare(b.p.name);
        case "name": return a.p.name.localeCompare(b.p.name);
        case "stars": return starsOf(b.p) - starsOf(a.p) || time(b.p) - time(a.p);
        default: return rank(a.p) - rank(b.p) || time(b.p) - time(a.p) || a.p.name.localeCompare(b.p.name);
      }
    });
    return { list: list.map((x) => x.p), terms };
  }

  function resetFilters() {
    state.q = ""; state.cat = "all"; state.status = "all"; state.tags.clear();
    $("#q").value = "";
    $$("#statusSeg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.status === "all")));
    renderTags(); renderGrid(); setUrlState();
  }

  /* ---------------------------------------------------------------------
     7. PROJECT DIALOG
     --------------------------------------------------------------------- */
  const modal = $("#modal");
  const readmeCache = new Map();

  function factsHTML(p) {
    const a = p.api || {};
    const rows = [
      ["Status", STATUS[p.status].label + (p.version ? " · " + esc(p.version) : "")],
      ["Category", esc(catLabel(p.category))],
      ["Main language", esc(langOf(p) || "Not detected")],
      ["Stack", esc(p.stack.join(", ") || "Not listed")],
      ["Stars", a.stargazers_count != null ? String(a.stargazers_count) : "Not loaded"],
      ["Last push", pushedOf(p) ? longDate(pushedOf(p)) + " (" + shortAgo(pushedOf(p)) + ")" : "Not loaded"],
      ["Created", a.created_at ? longDate(a.created_at) : "Not loaded"],
      ["Repository", `<a href="${GH}/${p.repo}" target="_blank" rel="noopener noreferrer">${esc(p.repo)}</a>`],
      ["Live site", p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer">Open</a>` : "Not published"]
    ];
    return `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  }

  function fillModal(p) {
    $("#mCover").querySelectorAll(".cover").forEach((n) => n.remove());
    $("#mCover").insertAdjacentHTML("afterbegin", `<div class="cover">${coverSVG(p)}</div>`);
    $("#mMeta").innerHTML = badge(p) + p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    $("#mTitle").textContent = p.name;
    $("#mTagline").textContent = p.tagline;
    const pinned = state.pinned.has(p.slug), inCmp = state.compare.includes(p.slug);
    $("#mActions").innerHTML =
      (p.live ? `<a class="btn btn-solid" href="${p.live}" target="_blank" rel="noopener noreferrer">${ICONS.ext}Open live site</a>` : "") +
      `<a class="btn" href="${GH}/${p.repo}" target="_blank" rel="noopener noreferrer">${ICONS.code}View on GitHub</a>` +
      `<button class="btn" type="button" data-act="pin" data-slug="${p.slug}" aria-pressed="${pinned}">${ICONS.pin}${pinned ? "Pinned" : "Pin"}</button>` +
      `<button class="btn" type="button" data-act="cmp" data-slug="${p.slug}" aria-pressed="${inCmp}">${ICONS.cmp}${inCmp ? "In comparison" : "Compare"}</button>`;
    $("#panel-overview").innerHTML = `<div class="two-col">
      <div>
        <div class="prose">${p.desc.map((d) => `<p>${esc(d)}</p>`).join("")}</div>
        <h3 class="h-sub" style="margin-top:26px">What it does</h3>
        <ul class="feat-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>
      ${factsHTML(p)}
    </div>`;
    // Reset the lazy tabs
    $("#panel-preview").innerHTML = "";
    $("#panel-readme").innerHTML = "";
    $("#tab-preview").hidden = false;
    const idx = state.list.length && state.list.includes(p) ? state.list : PROJECTS;
    const i = idx.indexOf(p);
    $("#mPrev").disabled = i <= 0;
    $("#mNext").disabled = i >= idx.length - 1;
  }

  function setTab(name) {
    state.tab = name;
    $$(".tabs [role=tab]").forEach((t) => t.setAttribute("aria-selected", String(t.dataset.tab === name)));
    ["overview", "preview", "readme"].forEach((n) => { $("#panel-" + n).hidden = n !== name; });
    const p = bySlug(state.openSlug);
    if (!p) return;
    if (name === "preview") loadPreview(p);
    if (name === "readme") loadReadme(p);
  }

  function loadPreview(p) {
    const panel = $("#panel-preview");
    if (panel.dataset.slug === p.slug && panel.innerHTML) return;
    panel.dataset.slug = p.slug;
    if (!p.live) {
      panel.innerHTML = `<div class="preview-frame"><div class="preview-note"><h3>No live site yet</h3><p>${esc(p.name)} doesn't have a published site. You can browse the source on GitHub instead.</p><a class="btn btn-solid" href="${GH}/${p.repo}" target="_blank" rel="noopener noreferrer">View on GitHub</a></div></div>`;
      return;
    }
    panel.innerHTML = `<div class="preview-wrap">
      <div class="preview-bar"><span>Interactive preview of ${esc(p.name)}. Some features work best in a full tab.</span><a class="btn" href="${p.live}" target="_blank" rel="noopener noreferrer">${ICONS.ext}Open in new tab</a></div>
      <div class="preview-frame"><iframe title="${esc(p.name)} live preview" loading="lazy" src="${p.live}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"></iframe></div>
    </div>`;
  }

  async function loadReadme(p) {
    const panel = $("#panel-readme");
    if (panel.dataset.slug === p.slug && panel.innerHTML) return;
    panel.dataset.slug = p.slug;
    panel.innerHTML = `<div style="display:grid;gap:12px;max-width:60ch"><div class="skeleton" style="width:50%"></div><div class="skeleton"></div><div class="skeleton" style="width:80%"></div></div>`;
    let text = readmeCache.get(p.repo);
    if (text == null) {
      try {
        const res = await fetch(`https://raw.githubusercontent.com/${USER}/${p.repo}/HEAD/README.md`);
        text = res.ok ? await res.text() : "";
      } catch (e) { text = null; }
      if (text != null) readmeCache.set(p.repo, text);
    }
    if (state.openSlug !== p.slug) return;
    if (text == null) panel.innerHTML = `<p>The README couldn't be loaded. <a href="${GH}/${p.repo}#readme" target="_blank" rel="noopener noreferrer">Read it on GitHub</a>.</p>`;
    else if (!text.trim() || /^404: Not Found/.test(text)) panel.innerHTML = `<p>This repository doesn't have a README yet.</p>`;
    else panel.innerHTML = `<div class="readme">${markdown(text)}</div><p style="margin-top:24px"><a href="${GH}/${p.repo}#readme" target="_blank" rel="noopener noreferrer">Open the full README on GitHub</a></p>`;
  }

  // Minimal, safe Markdown renderer (no raw HTML is ever passed through).
  function markdown(src) {
    const blocks = [];
    src = src.replace(/\r/g, "").replace(/```[\w-]*\n([\s\S]*?)```/g, (m, c) => { blocks.push(c); return `\n\u0000${blocks.length - 1}\u0000\n`; });
    const inline = (t) => {
      t = esc(t.replace(/\[cite:[^\]]*\]/g, ""));
      t = t.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[\s*\]\([^)]*\)/g, "");
      t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      t = t.replace(/&lt;(https?:\/\/[^&\s]+)&gt;/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
      t = t.replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
      return t;
    };
    const out = [], lines = src.split("\n");
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      let m;
      if (!l.trim()) continue;
      if ((m = l.match(/^\u0000(\d+)\u0000$/))) { out.push(`<pre><code>${esc(blocks[+m[1]])}</code></pre>`); continue; }
      if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { const n = Math.min(m[1].length, 3); out.push(`<h${n}>${inline(m[2])}</h${n}>`); continue; }
      if (/^\s*([-*_])\1{2,}\s*$/.test(l)) { out.push("<hr>"); continue; }
      if (/^>/.test(l)) { const q = []; while (i < lines.length && /^>/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, "")); i--; out.push(`<blockquote>${inline(q.join(" "))}</blockquote>`); continue; }
      if (/^\s*[-*]\s+/.test(l) || /^\s*\d+\.\s+/.test(l)) {
        const ordered = /^\s*\d+\./.test(l), items = [];
        while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+\.\s+/.test(lines[i]))) items.push(lines[i++].replace(/^\s*(?:[-*]|\d+\.)\s+/, ""));
        i--; out.push(`<${ordered ? "ol" : "ul"}>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`); continue;
      }
      if (/^\|/.test(l)) {
        const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]); i--;
        const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        const body = rows.filter((r) => !/^\|\s*:?-{2,}/.test(r));
        if (body.length) out.push(`<table><thead><tr>${cells(body[0]).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.slice(1).map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
        continue;
      }
      const para = [l]; while (i + 1 < lines.length && lines[i + 1].trim() && !/^(#{1,4}\s|>|\s*[-*]\s|\s*\d+\.\s|\||\u0000)/.test(lines[i + 1])) para.push(lines[++i]);
      const html = inline(para.join(" ")); if (html.trim()) out.push(`<p>${html}</p>`);
    }
    return out.join("\n");
  }

  function openProject(slug, tab) {
    const p = bySlug(slug);
    if (!p) return;
    state.openSlug = slug;
    fillModal(p);
    setTab(tab || "overview");
    if (!modal.open) modal.showModal();
    modal.querySelector(".tab-panel:not([hidden])").scrollTop = 0;
    if (location.hash.slice(1) !== slug) { try { history.pushState(null, "", "#" + slug); } catch (e) { location.hash = slug; } }
  }
  function stepProject(dir) {
    const idx = state.list.length && state.list.some((p) => p.slug === state.openSlug) ? state.list : PROJECTS;
    const i = idx.findIndex((p) => p.slug === state.openSlug) + dir;
    if (i >= 0 && i < idx.length) openProject(idx[i].slug, state.tab);
  }
  function refreshModalIfOpen() { if (modal.open && state.openSlug) { const p = bySlug(state.openSlug); const keep = state.tab; fillModal(p); setTab(keep); } }

  /* ---------------------------------------------------------------------
     8. COMMAND PALETTE
     --------------------------------------------------------------------- */
  const pal = $("#palette"), pInput = $("#pInput"), pList = $("#pList");
  let pItems = [], pSel = 0;

  function paletteItems() {
    return [].concat(
      PROJECTS.map((p) => ({ kind: "Project", label: p.name, sub: p.tagline, run: () => openProject(p.slug) })),
      SOCIALS.map((s) => ({ kind: "Link", label: s.name, sub: s.handle, run: () => window.open(s.url, "_blank", "noopener") })),
      [
        { kind: "Action", label: "Toggle light and dark theme", sub: "", run: toggleTheme },
        { kind: "Action", label: state.view === "grid" ? "Switch to list view" : "Switch to grid view", sub: "", run: () => setView(state.view === "grid" ? "list" : "grid") },
        { kind: "Action", label: "Show only live projects", sub: "", run: () => { state.status = "live"; syncStatusSeg(); renderGrid(); jump("#directory"); } },
        { kind: "Action", label: "Clear all filters", sub: "", run: resetFilters },
        { kind: "Action", label: "Open a random project", sub: "", run: surprise }
      ]
    );
  }
  function renderPalette() {
    const q = pInput.value.trim().toLowerCase();
    const all = paletteItems();
    pItems = (q ? all.filter((i) => (i.label + " " + i.sub).toLowerCase().includes(q) || subsequence(q.replace(/\s+/g, ""), i.label.toLowerCase().replace(/\s+/g, ""))) : all).slice(0, 14);
    pSel = Math.min(pSel, Math.max(pItems.length - 1, 0));
    pList.innerHTML = pItems.length
      ? pItems.map((it, i) => `<li><button type="button" role="option" data-i="${i}" aria-selected="${i === pSel}"><span>${esc(it.label)}${it.sub ? `<br><small>${esc(it.sub.length > 70 ? it.sub.slice(0, 67) + "…" : it.sub)}</small>` : ""}</span><small>${it.kind}</small></button></li>`).join("")
      : `<li class="group-label">Nothing found. Try a project name or an action.</li>`;
  }
  function openPalette() { pInput.value = ""; pSel = 0; renderPalette(); if (!pal.open) pal.showModal(); pInput.focus(); }
  function runPalette(i) { const it = pItems[i]; if (!it) return; pal.close(); setTimeout(it.run, 30); }

  /* ---------------------------------------------------------------------
     9. COMPARE
     --------------------------------------------------------------------- */
  function toggleCompare(slug) {
    const i = state.compare.indexOf(slug);
    if (i > -1) state.compare.splice(i, 1);
    else if (state.compare.length >= 3) { toast("Compare up to three projects at a time"); return; }
    else state.compare.push(slug);
    renderGrid(); refreshModalIfOpen();
  }
  function openCompare() {
    const ps = state.compare.map(bySlug);
    if (ps.length < 2) return;
    const row = (label, fn) => `<tr><th scope="row">${label}</th>${ps.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`;
    $("#cmpBody").innerHTML = `<table class="compare-table"><thead><tr><th></th>${ps.map((p) => `<th scope="col">${esc(p.name)}</th>`).join("")}</tr></thead><tbody>
      ${row("Tagline", (p) => esc(p.tagline))}
      ${row("Status", (p) => STATUS[p.status].label)}
      ${row("Category", (p) => esc(catLabel(p.category)))}
      ${row("Language", (p) => esc(langOf(p) || "Not detected"))}
      ${row("Stack", (p) => esc(p.stack.join(", ") || "Not listed"))}
      ${row("Stars", (p) => (p.api ? starsOf(p) : "Not loaded"))}
      ${row("Last push", (p) => (pushedOf(p) ? shortAgo(pushedOf(p)) : "Not loaded"))}
      ${row("Key features", (p) => `<ul>${p.features.slice(0, 4).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`)}
      ${row("Links", (p) => `<a href="${GH}/${p.repo}" target="_blank" rel="noopener noreferrer">Repository</a>${p.live ? ` · <a href="${p.live}" target="_blank" rel="noopener noreferrer">Live site</a>` : ""}`)}
    </tbody></table>`;
    $("#compareDlg").showModal();
  }

  /* ---------------------------------------------------------------------
     10. GITHUB API (repo details and activity feed)
     One request returns every repository, so rate limits are rarely hit.
     Results are cached and the page works fully without them.
     --------------------------------------------------------------------- */
  async function ghFetch(url, timeout) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeout || 9000);
    try {
      const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" }, signal: ctl.signal });
      if (!res.ok) { const e = new Error("HTTP " + res.status); e.status = res.status; throw e; }
      return await res.json();
    } finally { clearTimeout(t); }
  }

  function applyRepoData(arr) {
    const map = {};
    arr.forEach((r) => (map[r.name.toLowerCase()] = r));
    PROJECTS.forEach((p) => {
      const r = map[p.repo.toLowerCase()];
      if (!r) return;
      p.api = r;
      if (!p.live && r.homepage && /^https?:\/\//.test(r.homepage)) p.live = r.homepage;
    });
  }

  async function loadRepos() {
    const cached = store.get("repos", null);
    const fresh = cached && Date.now() - cached.t < 3 * 3600 * 1000;
    if (cached) applyRepoData(cached.data);
    if (fresh) { state.apiMode = "cache"; afterApi(cached.t); return; }
    try {
      const data = await ghFetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`);
      store.set("repos", { t: Date.now(), data: data.map((r) => ({ name: r.name, language: r.language, stargazers_count: r.stargazers_count, forks_count: r.forks_count, pushed_at: r.pushed_at, created_at: r.created_at, homepage: r.homepage, license: r.license && r.license.spdx_id })) });
      applyRepoData(data);
      state.apiMode = "live"; afterApi(Date.now());
    } catch (e) {
      state.apiMode = cached ? "stale" : (e.status === 403 || e.status === 429 ? "limited" : "offline");
      afterApi(cached && cached.t);
    }
  }
  function afterApi(t) {
    const msg = {
      live: "GitHub data: live",
      cache: "GitHub data: saved " + shortAgo(new Date(t).toISOString()),
      stale: "GitHub data: saved copy from " + shortAgo(new Date(t).toISOString()),
      limited: "GitHub data: rate limit reached, showing built-in details",
      offline: "GitHub data: unavailable, showing built-in details"
    }[state.apiMode];
    $("#apiStatus").textContent = msg;
    renderStats(); renderGrid(); refreshModalIfOpen();
  }

  function eventLine(e) {
    const repo = (e.repo && e.repo.name || "").replace(USER + "/", "");
    const link = e.repo ? "https://github.com/" + e.repo.name : GH;
    const p = e.payload || {};
    let cls = "", text = "", sub = "";
    switch (e.type) {
      case "PushEvent": {
        const n = p.size || (p.commits && p.commits.length) || 1;
        cls = "push"; text = `Pushed ${n} commit${n === 1 ? "" : "s"} to ${repo}`;
        sub = p.commits && p.commits.length ? p.commits[p.commits.length - 1].message.split("\n")[0] : "";
        break;
      }
      case "CreateEvent": cls = "create"; text = `Created ${p.ref_type}${p.ref ? " " + p.ref : ""} in ${repo}`; break;
      case "WatchEvent": text = `Starred ${repo}`; break;
      case "ForkEvent": text = `Forked ${repo}`; break;
      case "IssuesEvent": text = `${p.action} an issue in ${repo}`; sub = p.issue ? p.issue.title : ""; break;
      case "IssueCommentEvent": text = `Commented in ${repo}`; break;
      case "PullRequestEvent": text = `${p.action} a pull request in ${repo}`; sub = p.pull_request ? p.pull_request.title : ""; break;
      case "DiscussionEvent": text = `${p.action} a discussion in ${repo}`; sub = p.discussion ? p.discussion.title : ""; break;
      default: text = e.type.replace(/Event$/, "") + " in " + repo;
    }
    return `<li><span class="dot ${cls}"></span><div class="what"><a href="${link}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>${sub ? `<small>${esc(sub)}</small>` : ""}</div><time datetime="${e.created_at}">${shortAgo(e.created_at)}</time></li>`;
  }

  async function loadFeed(force) {
    const feed = $("#feed");
    const cached = store.get("feed", null);
    const render = (arr) => { feed.innerHTML = arr.length ? arr.slice(0, 8).map(eventLine).join("") : `<li class="feed-note">No public activity yet.</li>`; };
    if (!force && cached && Date.now() - cached.t < 10 * 60 * 1000) { render(cached.data); return; }
    feed.innerHTML = `<li><span></span><div style="display:grid;gap:8px"><div class="skeleton" style="width:70%"></div><div class="skeleton" style="width:40%"></div></div><span></span></li>`.repeat(3);
    try {
      const data = await ghFetch(`https://api.github.com/users/${USER}/events/public?per_page=30`);
      store.set("feed", { t: Date.now(), data });
      render(data);
    } catch (e) {
      if (cached) { render(cached.data); return; }
      feed.innerHTML = `<li class="feed-note">${e.status === 403 || e.status === 429 ? "GitHub's rate limit was reached." : "Activity couldn't be loaded right now."} <a href="${GH}" target="_blank" rel="noopener noreferrer">See recent activity on GitHub</a>.</li>`;
    }
  }

  /* ---------------------------------------------------------------------
     11. ACTIONS AND BOOT
     --------------------------------------------------------------------- */
  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    // The pre-paint script reads the raw value, so keep a plain copy as well.
    try { localStorage.setItem("vdb:theme", next); } catch (e) { /* ignore */ }
    $("#themeToggle").setAttribute("aria-label", "Switch to " + (next === "dark" ? "light" : "dark") + " theme");
  }
  function setView(v) { state.view = v; store.set("view", v); renderGrid(); }
  function syncStatusSeg() { $$("#statusSeg button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.status === state.status))); }
  function jump(sel) { const el = $(sel); if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  function surprise() {
    const pool = (state.list.length ? state.list : PROJECTS).filter((p) => p.slug !== state.openSlug);
    openProject(pool[Math.floor(Math.random() * pool.length)].slug);
  }
  function togglePin(slug) {
    state.pinned.has(slug) ? state.pinned.delete(slug) : state.pinned.add(slug);
    store.set("pinned", Array.from(state.pinned));
    toast(state.pinned.has(slug) ? "Pinned. Search is:pinned to see your shortlist" : "Unpinned");
    renderGrid(); refreshModalIfOpen();
  }
  function closeFilters() { $("#filters").classList.remove("open"); }

  function bind() {
    const q = $("#q");
    const onSearch = debounce(() => { state.q = q.value.trim(); renderGrid(); setUrlState(); }, 90);
    q.addEventListener("input", onSearch);
    $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); jump("#directory"); });
    $("#clearQ").addEventListener("click", () => { q.value = ""; state.q = ""; renderGrid(); setUrlState(); q.focus(); });
    $("#searchHints").addEventListener("click", (e) => { const b = e.target.closest("[data-hint]"); if (!b) return; q.value = b.dataset.hint; state.q = b.dataset.hint; renderGrid(); setUrlState(); jump("#directory"); });

    $("#catList").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (!b) return; state.cat = b.dataset.cat; renderGrid(); setUrlState(); });
    $("#statusSeg").addEventListener("click", (e) => { const b = e.target.closest("[data-status]"); if (!b) return; state.status = b.dataset.status; syncStatusSeg(); renderGrid(); });
    $("#tagCloud").addEventListener("click", (e) => { const b = e.target.closest("[data-tag]"); if (!b) return; const t = b.dataset.tag; state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t); renderTags(); renderGrid(); });
    $("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; store.set("sort", state.sort); renderGrid(); });
    $("#resetFilters").addEventListener("click", resetFilters);
    $("#viewGrid").addEventListener("click", () => setView("grid"));
    $("#viewList").addEventListener("click", () => setView("list"));
    $("#surprise").addEventListener("click", surprise);

    $("#activeFilters").addEventListener("click", (e) => {
      const b = e.target.closest("[data-remove]"); if (!b) return;
      const k = b.dataset.remove;
      if (k === "q") { state.q = ""; q.value = ""; } else if (k === "cat") state.cat = "all";
      else if (k === "status") { state.status = "all"; syncStatusSeg(); } else if (k.startsWith("tag:")) { state.tags.delete(k.slice(4)); renderTags(); }
      renderGrid(); setUrlState();
    });

    // Delegated clicks for cards, flagships and the project dialog actions
    document.addEventListener("click", (e) => {
      const open = e.target.closest("[data-open]");
      if (open) { openProject(open.dataset.open); return; }
      const act = e.target.closest("[data-act]");
      if (!act) return;
      if (act.dataset.act === "pin") togglePin(act.dataset.slug);
      else if (act.dataset.act === "cmp") toggleCompare(act.dataset.slug);
      else if (act.dataset.act === "reset") resetFilters();
    });

    // Mobile filter drawer
    const filters = $("#filters");
    const done = document.createElement("button");
    done.className = "btn btn-solid done"; done.type = "button"; done.textContent = "Show results";
    filters.prepend(done);
    done.addEventListener("click", closeFilters);
    $("#openFilters").addEventListener("click", () => filters.classList.add("open"));

    // Dialog behaviour
    $("#mClose").addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
    modal.addEventListener("close", () => {
      $("#panel-preview").innerHTML = ""; $("#panel-preview").dataset.slug = "";
      state.openSlug = null;
      if (bySlug(location.hash.slice(1))) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ } }
    });
    $$(".tabs [role=tab]").forEach((t) => {
      t.addEventListener("click", () => setTab(t.dataset.tab));
      t.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const tabs = $$(".tabs [role=tab]"), i = tabs.indexOf(t) + (e.key === "ArrowRight" ? 1 : -1);
        const n = tabs[(i + tabs.length) % tabs.length]; n.focus(); setTab(n.dataset.tab);
      });
    });
    $("#mPrev").addEventListener("click", () => stepProject(-1));
    $("#mNext").addEventListener("click", () => stepProject(1));
    $("#mCopy").addEventListener("click", () => copyText(pageUrl(state.openSlug)));
    if (navigator.share) {
      const s = $("#mShare"); s.hidden = false;
      s.addEventListener("click", () => { const p = bySlug(state.openSlug); navigator.share({ title: p.name, text: p.tagline, url: pageUrl(p.slug) }).catch(() => {}); });
      const ss = $("#shareSite"); ss.hidden = false;
      ss.addEventListener("click", () => navigator.share({ title: "Villa de Brèault project directory", url: pageUrl() }).catch(() => {}));
    }
    $("#copySite").addEventListener("click", () => copyText(pageUrl()));

    // Palette
    $("#openPalette").addEventListener("click", openPalette);
    pInput.addEventListener("input", () => { pSel = 0; renderPalette(); });
    pInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); pSel = Math.min(pSel + 1, pItems.length - 1); renderPalette(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); pSel = Math.max(pSel - 1, 0); renderPalette(); }
      else if (e.key === "Enter") { e.preventDefault(); runPalette(pSel); }
      const sel = pList.querySelector('[aria-selected="true"]'); if (sel) sel.scrollIntoView({ block: "nearest" });
    });
    pList.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) runPalette(+b.dataset.i); });
    pal.addEventListener("click", (e) => { if (e.target === pal) pal.close(); });

    // Compare
    $("#openCompare").addEventListener("click", openCompare);
    $("#clearCompare").addEventListener("click", () => { state.compare = []; renderGrid(); refreshModalIfOpen(); });
    $("#cmpClose").addEventListener("click", () => $("#compareDlg").close());
    $("#compareDlg").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

    $("#themeToggle").addEventListener("click", toggleTheme);
    $("#refreshFeed").addEventListener("click", () => loadFeed(true));

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.open ? pal.close() : openPalette(); return; }
      if (e.key === "Escape" && filters.classList.contains("open")) { closeFilters(); return; }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "/" && !modal.open && !pal.open) { e.preventDefault(); q.focus(); }
      else if (modal.open && e.key === "ArrowRight") stepProject(1);
      else if (modal.open && e.key === "ArrowLeft") stepProject(-1);
    });

    // Deep links
    window.addEventListener("hashchange", () => {
      const slug = location.hash.slice(1);
      if (bySlug(slug)) { if (state.openSlug !== slug) openProject(slug); }
      else if (modal.open) modal.close();
    });
  }

  function boot() {
    $("#year").textContent = new Date().getFullYear();
    const params = new URLSearchParams(location.search);
    if (params.get("q")) { state.q = params.get("q"); $("#q").value = state.q; }
    if (CATEGORIES.some((c) => c.id === params.get("cat"))) state.cat = params.get("cat");
    $("#sortSel").value = state.sort;
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    $("#themeToggle").setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " theme");

    renderHints(); renderTags(); renderFlagships(); renderSocials(); renderStats(); renderGrid();
    bind();

    const initial = location.hash.slice(1);
    if (bySlug(initial)) openProject(initial);

    loadRepos();
    loadFeed(false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
