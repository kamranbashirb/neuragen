import { NextRequest, NextResponse } from "next/server";
import type { BuilderLayout } from "@/data/builder-templates";

export type BuilderTheme = "dark" | "light" | "midnight" | "emerald" | "warm";
export type BuilderFont = "modern" | "editorial" | "tech";

export interface BuilderSpec {
  brand: string;
  tagline: string;
  eyebrow: string;
  summary: string;
  theme: BuilderTheme;
  font: BuilderFont;
  layout: BuilderLayout;
  accentHex: string;
  accentSecondary: string;
  accentSoft: string;
  ctaLabel: string;
  sections: string[];
  industry: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function detectTheme(q: string): {
  theme: BuilderTheme;
  accentHex: string;
  accentSecondary: string;
  accentSoft: string;
} {
  if (/\b(light|white|minimal white|apple white|bright|clean white|cream)\b/i.test(q)) {
    return { theme: "light", accentHex: "#1D1D1F", accentSecondary: "#6E6E73", accentSoft: "#EBEBEF" };
  }
  if (/\b(emerald|green|mint|nature|eco|wellness|organic|yoga)\b/i.test(q)) {
    return { theme: "emerald", accentHex: "#34D399", accentSecondary: "#14B8A6", accentSoft: "rgba(52,211,153,0.14)" };
  }
  if (/\b(warm|gold|luxury|coffee|cafe|restaurant|amber|orange|sunset|coral|bakery)\b/i.test(q)) {
    return { theme: "warm", accentHex: "#F59E0B", accentSecondary: "#FB7185", accentSoft: "rgba(245,158,11,0.14)" };
  }
  if (/\b(midnight|purple|violet|indigo|neon|audio|sound|echoforge)\b/i.test(q)) {
    return { theme: "midnight", accentHex: "#A78BFA", accentSecondary: "#38BDF8", accentSoft: "rgba(167,139,250,0.15)" };
  }
  if (/\b(blue|cyan|ocean|teal|fintech|cloud|saas|pulseflow)\b/i.test(q)) {
    return { theme: "midnight", accentHex: "#38BDF8", accentSecondary: "#818CF8", accentSoft: "rgba(56,189,248,0.14)" };
  }
  return { theme: "dark", accentHex: "#F5F5F7", accentSecondary: "#A1A1A6", accentSoft: "rgba(255,255,255,0.08)" };
}

function detectLayout(prompt: string, override?: BuilderLayout): BuilderLayout {
  if (override) return override;
  if (/\b(coffee|cafe|espresso|roast|restaurant|dining|bakery)\b/i.test(prompt)) return "editorial-split";
  if (/\b(saas|analytics|dashboard|software|crm|startup|pulseflow)\b/i.test(prompt)) return "product-dashboard";
  if (/\b(apple|minimal|white|agency|studio zero)\b/i.test(prompt)) return "apple-minimal";
  if (/\b(yoga|wellness|fitness|gym|vela|pilates)\b/i.test(prompt)) return "wellness-calm";
  if (/\b(architecture|interior|portfolio|gallery|haus|real estate)\b/i.test(prompt)) return "architecture-grid";
  if (/\b(audio|sound|music|game|echoforge|sonic)\b/i.test(prompt)) return "sonic-studio";
  return "product-dashboard";
}

function detectBrand(prompt: string): string {
  const named =
    prompt.match(/\b(?:called|named|brand)\s+["']?([A-Za-z][A-Za-z0-9&\s'-]{1,24})["']?/i)?.[1] ?? "";
  const cleaned = named
    .replace(/\b(website|site|landing page|page|app|with|in|dark|light|theme|and|for)\b.*$/i, "")
    .trim();
  if (cleaned.length >= 2 && cleaned.length <= 24) {
    return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  if (/\b(coffee|cafe|roast)\b/i.test(prompt)) return "Kova Roasters";
  if (/\b(saas|analytics|dashboard)\b/i.test(prompt)) return "PulseFlow";
  if (/\b(apple|minimal|agency)\b/i.test(prompt)) return "Studio Zero";
  if (/\b(yoga|wellness|gym)\b/i.test(prompt)) return "Vela Studio";
  if (/\b(architecture|interior|portfolio)\b/i.test(prompt)) return "Atelier Haus";
  if (/\b(audio|sound|music|game)\b/i.test(prompt)) return "EchoForge";
  return "Lumen Studio";
}

function detectFont(q: string, layout: BuilderLayout): BuilderFont {
  if (/\b(serif|editorial|luxury)\b/i.test(q) || layout === "editorial-split" || layout === "architecture-grid") return "editorial";
  if (/\b(tech|grotesk|startup|audio|saas)\b/i.test(q) || layout === "product-dashboard" || layout === "sonic-studio") return "tech";
  return "modern";
}

function renderBaseHead(spec: BuilderSpec, bg: string, text: string, border: string, headingFont: string) {
  const fontLink =
    spec.font === "editorial"
      ? "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap"
      : spec.font === "tech"
        ? "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
        : "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(spec.brand)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontLink}" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    html { scroll-behavior: smooth; }
    body { background:${bg}; color:${text}; font-family:-apple-system,BlinkMacSystemFont,'Inter',system-ui,sans-serif; -webkit-font-smoothing:antialiased; overflow-x:hidden; }
    .font-head { font-family:${headingFont}; }
    .hair { border-color:${border}; }
    @keyframes eq { 0%,100% { transform:scaleY(0.28); } 50% { transform:scaleY(1); } }
    .eq-bar { animation:eq 1.2s ease-in-out infinite; transform-origin:bottom; }
  </style>
</head>`;
}

function buildHtmlDocument(spec: BuilderSpec): string {
  const isLight = spec.theme === "light";
  const bg =
    spec.theme === "light" ? "#FFFFFF"
      : spec.theme === "midnight" ? "#050614"
        : spec.theme === "emerald" ? "#04110D"
          : spec.theme === "warm" ? "#0F0905"
            : "#050506";
  const surface = isLight ? "#F5F5F7" : "rgba(255,255,255,0.04)";
  const border = isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.10)";
  const text = isLight ? "#1D1D1F" : "#F5F5F7";
  const muted = isLight ? "#6E6E73" : "#A1A1A6";
  const btnText = isLight ? "#FFFFFF" : "#070709";
  const headingFont =
    spec.font === "editorial" ? "'Instrument Serif', Georgia, serif"
      : spec.font === "tech" ? "'Space Grotesk', system-ui, sans-serif"
        : "-apple-system, BlinkMacSystemFont, 'Inter', system-ui, sans-serif";
  const brand = escapeHtml(spec.brand);
  const accent = spec.accentHex;
  const accent2 = spec.accentSecondary;

  const nav = `<header class="sticky top-0 z-40 border-b hair backdrop-blur-xl" style="background:${isLight ? "rgba(255,255,255,0.82)" : "rgba(5,5,7,0.75)"}">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="#" class="font-head text-lg font-semibold tracking-tight">${brand}</a>
      <nav class="hidden gap-7 text-xs md:flex" style="color:${muted}">
        <a href="#work">Work</a><a href="#details">Details</a><a href="#contact">Contact</a>
      </nav>
      <a href="#contact" class="rounded-full px-4 py-2 text-xs font-semibold" style="background:${accent};color:${btnText}">${escapeHtml(spec.ctaLabel)}</a>
    </div>
  </header>`;

  const contact = `<section id="contact" class="mx-auto max-w-5xl px-6 py-20">
    <div class="rounded-[2rem] border hair p-10 text-center md:p-16" style="background:${surface}">
      <h2 class="font-head text-4xl font-semibold md:text-5xl">Start with ${brand}.</h2>
      <p class="mx-auto mt-3 max-w-md text-sm" style="color:${muted}">Leave your email and we’ll respond with tailored next steps.</p>
      <form onsubmit="event.preventDefault();this.querySelector('button').textContent='Sent ✓';" class="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row">
        <input type="email" required placeholder="you@email.com" class="flex-1 rounded-full border hair bg-transparent px-5 py-3 text-sm outline-none" />
        <button class="rounded-full px-6 py-3 text-xs font-semibold" style="background:${accent};color:${btnText}">${escapeHtml(spec.ctaLabel)}</button>
      </form>
    </div>
  </section>
  <footer class="border-t hair px-6 py-8 text-center text-xs" style="color:${muted}">© ${new Date().getFullYear()} ${brand} · NeuraGen Soy Concept</footer>`;

  // 1. EDITORIAL SPLIT (Kova Roasters / Coffee / Dining)
  if (spec.layout === "editorial-split") {
    return `${renderBaseHead(spec, bg, text, border, headingFont)}
<body>${nav}
  <section class="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-14 md:grid-cols-12">
    <div class="md:col-span-7">
      <p class="text-[11px] uppercase tracking-[0.26em]" style="color:${accent}">Small-Batch · Single Origin</p>
      <h1 class="font-head mt-5 text-6xl leading-[0.94] md:text-8xl"><em>${brand}</em><br/>Roasted Slow.</h1>
      <p class="mt-6 max-w-md text-sm leading-relaxed md:text-base" style="color:${muted}">Dialed daily with single-origin beans, warm walnut seating, and unhurried morning hospitality.</p>
      <div class="mt-8 flex gap-3">
        <a href="#details" class="rounded-full px-7 py-3 text-xs font-semibold" style="background:${accent};color:${btnText}">Explore Menu</a>
        <a href="#contact" class="rounded-full border hair px-7 py-3 text-xs font-medium">Reserve Table</a>
      </div>
    </div>
    <div class="md:col-span-5">
      <div class="relative overflow-hidden rounded-[2.2rem] border hair p-8" style="background:linear-gradient(155deg,${spec.accentSoft},rgba(15,9,5,0.95));min-height:420px">
        <div class="absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-35 blur-[70px]" style="background:${accent}"></div>
        <p class="text-[11px] uppercase tracking-[0.22em]" style="color:${accent}">Tasting Note 04</p>
        <h3 class="font-head mt-24 text-4xl italic">Ethiopian Yirgacheffe</h3>
        <p class="mt-3 text-sm" style="color:${muted}">Jasmine blossom, honeyed bergamot, silky cocoa finish.</p>
        <div class="mt-10 flex items-center justify-between border-t hair pt-4 text-xs">
          <span>Served Pour-Over · V60</span><span style="color:${accent}">$6.50</span>
        </div>
      </div>
    </div>
  </section>
  <section id="details" class="mx-auto max-w-4xl px-6 py-16">
    <h2 class="font-head mb-8 text-4xl">The Menu Ledger</h2>
    <div class="divide-y border-y hair" style="border-color:${border}">
      ${[
        ["Oat Velvet Cortado", "Double ristretto, caramelized almond, dark cacao", "$5.50"],
        ["Yuzu Cold Brew Tonic", "18-hour Kyoto drip, Japanese citrus, clear ice", "$6.25"],
        ["Brown Butter Cardamom Bun", "Laminated sourdough brioche pulled warm hourly", "$4.75"],
        ["Single-Origin Flight", "Three curated pours side-by-side with tasting cards", "$14.00"],
      ]
        .map(
          ([t, d, p]) => `<div class="flex items-center justify-between gap-4 py-5"><div><p class="font-head text-2xl">${t}</p><p class="text-xs" style="color:${muted}">${d}</p></div><span class="text-sm font-medium" style="color:${accent}">${p}</span></div>`
        )
        .join("")}
    </div>
  </section>
  ${contact}</body></html>`;
  }

  // 2. PRODUCT DASHBOARD (PulseFlow / SaaS)
  if (spec.layout === "product-dashboard") {
    return `${renderBaseHead(spec, bg, text, border, headingFont)}
<body>${nav}
  <section class="relative overflow-hidden px-6 pb-10 pt-20 text-center">
    <div class="pointer-events-none absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]" style="background:${accent}"></div>
    <span class="inline-flex items-center gap-2 rounded-full border hair px-3.5 py-1 text-[11px]" style="background:${surface};color:${muted}">
      <span class="h-1.5 w-1.5 rounded-full" style="background:${accent}"></span> v2.4 Live Workspace
    </span>
    <h1 class="font-head mx-auto mt-6 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">Clarity for fast teams with ${brand}.</h1>
    <p class="mx-auto mt-4 max-w-xl text-sm md:text-lg" style="color:${muted}">Real-time analytics, workflow triggers, and executive reporting in one fast interface.</p>
    <div class="mt-8 flex justify-center gap-3">
      <a href="#contact" class="rounded-full px-7 py-3 text-xs font-semibold" style="background:${accent};color:${btnText}">Start Free Trial</a>
      <a href="#work" class="rounded-full border hair px-7 py-3 text-xs font-medium" style="background:${surface}">View Live UI</a>
    </div>
  </section>
  <!-- Interactive Dashboard Window -->
  <section id="work" class="mx-auto max-w-5xl px-6 py-10">
    <div class="overflow-hidden rounded-[1.8rem] border hair shadow-2xl" style="background:${isLight ? "#FFFFFF" : "#0A0D1C"}">
      <div class="flex items-center justify-between border-b hair px-5 py-3 text-xs" style="color:${muted}">
        <div class="flex gap-1.5"><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span><span class="h-2.5 w-2.5 rounded-full bg-white/15"></span></div>
        <span>app.${brand.toLowerCase().replace(/\s+/g, "")}.io/overview</span><span>Live</span>
      </div>
      <div class="grid gap-4 p-6 md:grid-cols-12">
        <div class="space-y-2 md:col-span-3">
          ${["Overview", "Revenue", "Cohorts", "Workflows", "Alerts"].map((n, i) => `<div class="rounded-xl px-3 py-2 text-xs ${i === 0 ? "font-semibold" : ""}" style="background:${i === 0 ? spec.accentSoft : "transparent"};color:${i === 0 ? accent : muted}">${n}</div>`).join("")}
        </div>
        <div class="space-y-4 md:col-span-9">
          <div class="grid grid-cols-3 gap-3">
            ${[["MRR", "$148.2K", "+18%"], ["Active", "12,490", "+31%"], ["Latency", "38ms", "-12%"]].map(([k, v, d]) => `<div class="rounded-2xl border hair p-4" style="background:${surface}"><p class="text-[11px]" style="color:${muted}">${k}</p><p class="font-head mt-1 text-2xl font-bold">${v}</p><p class="text-[11px]" style="color:${accent}">${d}</p></div>`).join("")}
          </div>
          <div class="rounded-2xl border hair p-5" style="background:${surface}">
            <p class="mb-4 text-xs" style="color:${muted}">Weekly Growth Velocity</p>
            <div class="flex h-32 items-end gap-2">
              ${[34, 48, 42, 65, 58, 76, 68, 84, 79, 96].map((h) => `<div class="flex-1 rounded-t-lg" style="height:${h}%;background:linear-gradient(180deg,${accent},${accent2}33)"></div>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  ${contact}</body></html>`;
  }

  // 3. APPLE MINIMAL (Studio Zero — Alternating White & Black Full-Bleed Bands)
  if (spec.layout === "apple-minimal") {
    return `${renderBaseHead(spec, "#FFFFFF", "#1D1D1F", "rgba(0,0,0,0.08)", headingFont)}
<body>
  <header class="sticky top-0 z-40 border-b border-black/10 bg-white/80 backdrop-blur-xl">
    <div class="mx-auto flex h-14 max-w-5xl items-center justify-between px-6 text-xs">
      <a href="#" class="font-semibold tracking-tight">${brand}</a>
      <div class="flex gap-6 text-[#6E6E73]"><a href="#work">Work</a><a href="#details">Craft</a><a href="#contact">Contact</a></div>
    </div>
  </header>
  <section class="bg-white px-6 py-28 text-center">
    <h1 class="font-head text-6xl font-semibold tracking-[-0.04em] text-[#1D1D1F] md:text-8xl">${brand}.</h1>
    <p class="mx-auto mt-4 max-w-lg text-lg text-[#6E6E73]">Less noise. Pure clarity. Digital products designed to endure.</p>
    <div class="mt-8 flex justify-center gap-4 text-sm">
      <a href="#contact" class="rounded-full bg-[#1D1D1F] px-6 py-2.5 font-medium text-white">Start a Project</a>
      <a href="#work" class="px-4 py-2.5 font-medium text-[#1D1D1F]">Learn more ›</a>
    </div>
  </section>
  <section id="work" class="bg-black px-6 py-28 text-center text-[#F5F5F7]">
    <p class="text-xs uppercase tracking-[0.2em] text-[#86868B]">Flagship Craft</p>
    <h2 class="font-head mt-3 text-5xl font-semibold tracking-[-0.03em] md:text-6xl">Engineered to feel effortless.</h2>
    <p class="mx-auto mt-4 max-w-md text-[#A1A1A6]">Responsive systems, crisp typography, and silky 60fps interaction across every device.</p>
  </section>
  <section id="details" class="grid gap-4 bg-white p-4 md:grid-cols-2">
    <div class="rounded-[2rem] bg-[#F5F5F7] p-14 text-center"><h3 class="text-3xl font-semibold">Brand Systems</h3><p class="mt-2 text-sm text-[#6E6E73]">Visual identity built for clarity.</p></div>
    <div class="rounded-[2rem] bg-[#1D1D1F] p-14 text-center text-white"><h3 class="text-3xl font-semibold">Web Engineering</h3><p class="mt-2 text-sm text-[#A1A1A6]">Sub-second performance worldwide.</p></div>
  </section>
  <section id="contact" class="bg-white px-6 py-24 text-center">
    <h2 class="text-4xl font-semibold tracking-tight">Ready when you are.</h2>
    <a href="#" class="mt-6 inline-block rounded-full bg-[#1D1D1F] px-8 py-3 text-sm font-medium text-white">Get in Touch</a>
  </section>
</body></html>`;
  }

  // 4. WELLNESS CALM (Vela Studio — Interactive Class Timetable)
  if (spec.layout === "wellness-calm") {
    return `${renderBaseHead(spec, bg, text, border, headingFont)}
<body>${nav}
  <section class="relative overflow-hidden px-6 pb-20 pt-24 text-center">
    <div class="pointer-events-none absolute left-1/2 top-10 h-80 w-[440px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]" style="background:${accent}"></div>
    <p class="text-[11px] uppercase tracking-[0.26em]" style="color:${accent}">Breath · Strength · Stillness</p>
    <h1 class="font-head mt-5 text-6xl font-semibold tracking-tight md:text-7xl">${brand}.</h1>
    <p class="mx-auto mt-4 max-w-md text-sm md:text-base" style="color:${muted}">A quiet architectural sanctuary for guided movement and restorative recovery.</p>
  </section>
  <section id="details" class="mx-auto max-w-4xl px-6 pb-16">
    <div class="mb-6 flex items-center justify-between">
      <h2 class="font-head text-3xl font-semibold">Today’s Schedule</h2>
      <div class="flex gap-1 rounded-full border hair p-1 text-[11px]" style="background:${surface}">
        <button onclick="filterCls('all')" class="rounded-full px-3 py-1" style="background:${accent};color:${btnText}">All</button>
        <button onclick="filterCls('am')" class="rounded-full px-3 py-1" style="color:${muted}">Morning</button>
        <button onclick="filterCls('pm')" class="rounded-full px-3 py-1" style="color:${muted}">Evening</button>
      </div>
    </div>
    <div class="space-y-3" id="cls-list">
      ${[
        ["07:30 AM", "Slow Vinyasa Flow", "Maya K.", "am", "4 spots left"],
        ["09:15 AM", "Reformer Mobility", "Arjun D.", "am", "Open"],
        ["06:00 PM", "Breathwork & Sound Bath", "Elena R.", "pm", "2 spots left"],
        ["07:45 PM", "Restorative Candlelight", "Maya K.", "pm", "Open"],
      ]
        .map(
          ([time, name, teacher, slot, spot]) => `<div data-slot="${slot}" class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border hair px-6 py-4" style="background:${surface}"><div class="flex items-center gap-5"><span class="text-xs font-semibold" style="color:${accent}">${time}</span><div><p class="text-sm font-semibold">${name}</p><p class="text-xs" style="color:${muted}">${teacher}</p></div></div><span class="rounded-full border hair px-3 py-1 text-[11px]" style="color:${muted}">${spot}</span></div>`
        )
        .join("")}
    </div>
  </section>
  <script>function filterCls(s){document.querySelectorAll('#cls-list > div').forEach(el=>{el.style.display=(s==='all'||el.dataset.slot===s)?'flex':'none';});}</script>
  ${contact}</body></html>`;
  }

  // 5. ARCHITECTURE GRID (Atelier Haus — Brutalist Numbered Gallery)
  if (spec.layout === "architecture-grid") {
    return `${renderBaseHead(spec, bg, text, border, headingFont)}
<body>${nav}
  <section class="mx-auto max-w-6xl px-6 pb-16 pt-20">
    <div class="flex flex-col justify-between gap-6 border-b hair pb-12 md:flex-row md:items-end">
      <h1 class="font-head text-6xl leading-[0.9] md:text-8xl">${brand}<br/><em>Selected Works</em></h1>
      <p class="max-w-xs text-xs uppercase tracking-[0.16em]" style="color:${muted}">Residential · Hospitality · Spatial Objects — Est. 2021</p>
    </div>
    <div class="mt-10 grid gap-6 md:grid-cols-12">
      ${[
        ["01", "Casa Travertine", "Goa · 2026", "md:col-span-7", "min-h-[340px]", "linear-gradient(155deg,#2a2a2d,#0e0e10)"],
        ["02", "Kyoto Courtyard", "Kyoto · 2025", "md:col-span-5", "min-h-[340px]", "linear-gradient(155deg,#1d1d20,#09090b)"],
        ["03", "Monolith Villa", "Alibaug · 2025", "md:col-span-5", "min-h-[280px]", "linear-gradient(155deg,#222226,#0b0b0d)"],
        ["04", "Glass Pavilion", "Zurich · 2026", "md:col-span-7", "min-h-[280px]", "linear-gradient(155deg,#27272a,#101012)"],
      ]
        .map(
          ([num, title, loc, span, h, g]) => `<article class="group flex flex-col justify-between rounded-sm border hair p-8 transition hover:border-white/40 ${span} ${h}" style="background:${g}"><div class="flex justify-between text-xs" style="color:${muted}"><span>${num}</span><span>${loc}</span></div><h3 class="font-head text-4xl transition group-hover:translate-x-1">${title}</h3></article>`
        )
        .join("")}
    </div>
  </section>
  ${contact}</body></html>`;
  }

  // 6. SONIC STUDIO (EchoForge — Animated Waveform Hero & Audio Reel List)
  return `${renderBaseHead(spec, bg, text, border, headingFont)}
<body>${nav}
  <section class="relative overflow-hidden px-6 pb-16 pt-20 text-center">
    <div class="pointer-events-none absolute left-1/2 top-10 h-72 w-[500px] -translate-x-1/2 rounded-full opacity-30 blur-[130px]" style="background:${accent}"></div>
    <p class="text-[11px] uppercase tracking-[0.26em]" style="color:${accent}">Wwise · FMOD · Spatial Sound</p>
    <h1 class="font-head mt-4 text-6xl font-bold tracking-tight md:text-8xl">${brand}</h1>
    <div class="mx-auto mt-10 flex h-24 max-w-md items-end justify-center gap-1.5">
      ${[0.1, 0.3, 0.2, 0.5, 0.15, 0.4, 0.25, 0.6, 0.1, 0.35, 0.5, 0.2, 0.4, 0.15, 0.3, 0.55]
        .map((d, i) => `<span class="eq-bar w-2 rounded-full" style="height:${36 + ((i * 19) % 60)}%;animation-delay:${d}s;background:linear-gradient(180deg,${accent},${accent2})"></span>`)
        .join("")}
    </div>
  </section>
  <section id="details" class="mx-auto max-w-3xl px-6 pb-16">
    <h2 class="font-head mb-6 text-3xl font-semibold">Featured Audio Reels</h2>
    <div class="space-y-3">
      ${[
        ["01", "Adaptive Boss Combat Score", "Wwise · Dynamic Stems", "02:48"],
        ["02", "Cinematic Sci-Fi UI Pack", "Micro-interactions & Haptics", "01:15"],
        ["03", "Ambient Rain & Forest Foley", "Spatial Binaural Field Kit", "03:22"],
      ]
        .map(
          ([n, title, tag, dur]) => `<button onclick="this.querySelector('.st').textContent=this.querySelector('.st').textContent==='PLAY'?'STOP':'PLAY'" class="flex w-full items-center justify-between gap-4 rounded-2xl border hair px-5 py-4 text-left transition hover:border-white/35" style="background:${surface}"><div class="flex items-center gap-4"><span class="st flex h-9 w-9 items-center justify-center rounded-full text-[9px] font-bold" style="background:${spec.accentSoft};color:${accent}">PLAY</span><div><p class="text-sm font-semibold">${title}</p><p class="text-xs" style="color:${muted}">${n} · ${tag}</p></div></div><span class="font-mono text-xs" style="color:${muted}">${dur}</span></button>`
        )
        .join("")}
    </div>
  </section>
  ${contact}</body></html>`;
}

export const maxDuration = 60;

const GEMINI_MODEL_CONFIGS = [
  { id: "gemini-3-flash-preview", disableThinking: true, timeoutMs: 45000 },
  { id: "gemini-flash-lite-latest", disableThinking: false, timeoutMs: 25000 },
] as const;
const GEMINI_MODELS = GEMINI_MODEL_CONFIGS.map((m) => m.id);

function extractCleanHtml(raw: string): string | null {
  let text = raw.trim();
  const fenced = text.match(/```(?:html)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    text = fenced[1].trim();
  }
  const docStart = text.search(/<!doctype\s+html|<html[\s>]/i);
  if (docStart > 0) {
    text = text.slice(docStart);
  }
  const docEnd = text.toLowerCase().lastIndexOf("</html>");
  if (docEnd !== -1) {
    text = text.slice(0, docEnd + "</html>".length);
  } else if (text.length >= 1200 && /<(?:html|body|section|header|main)[\s>]/i.test(text)) {
    // Only as a last resort after continuation: safely close unclosed <style>/<script> before </body></html>
    const openScripts = (text.match(/<script\b/gi) ?? []).length;
    const closeScripts = (text.match(/<\/script>/gi) ?? []).length;
    if (openScripts > closeScripts) text += "\n</script>";
    const openStyles = (text.match(/<style\b/gi) ?? []).length;
    const closeStyles = (text.match(/<\/style>/gi) ?? []).length;
    if (openStyles > closeStyles) text += "\n</style>";
    if (!/<\/body>/i.test(text)) text += "\n</body>";
    text += "\n</html>";
  }
  if (!/<html[\s>]/i.test(text) || !/<\/html>/i.test(text) || text.length < 400) {
    return null;
  }
  if (!/^<!doctype\s+html/i.test(text)) {
    text = `<!DOCTYPE html>\n${text}`;
  }
  return text;
}

const GEMINI_SYSTEM_INSTRUCTION = `You are Soy, an elite Apple, Awwwards & Gemini-Canvas-grade web designer and frontend engineer inside NeuraGen's live Website Builder.

Return ONLY a single complete, self-contained HTML document starting with <!DOCTYPE html> and ending with </html>.
Do NOT wrap the output in markdown code fences. Do NOT include any explanation before or after the HTML.

COMPLETENESS IS CRITICAL:
- You MUST finish the entire page including header, hero, EVERY requested section, footer, complete working <script>...</script>, </body>, and </html>.
- NEVER leave placeholder comments like "<!-- rest of sections -->", "// add JS here", or truncated tags.
- Keep inline SVGs small and clean (simple geometric icons/emblems under 15 lines each — never giant multi-KB SVG illustrations that waste tokens).

Design & interactivity excellence bar (match top Gemini Canvas creations):
- Choose the most authentic, breathtaking color palette & typography pairing for the user's exact request (e.g., warm cream + italic serif coral for a cozy café, obsidian + gold for luxury watches, crisp Apple-white for minimal studios, vibrant glass gradients for AI SaaS). Do NOT default everything to dark mode!
- Pair expressive Google Fonts (e.g. Playfair Display / Instrument Serif / Fraunces with italic accent words + clean Inter / Plus Jakarta Sans / Space Grotesk body).
- Build REAL, DELIGHTFUL working vanilla JavaScript interactivity directly relevant to the business:
  - Sticky glassmorphic navbar with status pill and live mobile menu drawer.
  - Interactive category/filter tabs with smooth transitions.
  - Slide-out drawer/cart/order tray (if café/store/food/restaurant) with working add/remove/quantity/live total OR interactive booking modal/calculator/pricing toggle.
  - Scroll-reveal animations via IntersectionObserver and subtle floating ambient details.
  - Working contact/newsletter/booking forms with crisp toast confirmation notifications.
- Create rich visual depth with layered radial gradients, delicate shadows, glass cards, crisp small SVG icons, and generous whitespace. NEVER use broken or guessed external image URLs.
- Always include <meta charset="UTF-8" />, <meta name="viewport" content="width=device-width, initial-scale=1.0" />, and <script src="https://cdn.tailwindcss.com"></script>.
- Make it fully responsive across 390px mobile and 1440px desktop, and always finish cleanly with </body></html>.`;

async function generateWithGemini(args: {
  apiKey: string;
  prompt: string;
  spec: BuilderSpec;
  previousHtml?: string;
  isIterativeEdit: boolean;
  explicitTheme?: BuilderTheme;
  explicitFont?: BuilderFont;
  explicitSections?: string[];
}): Promise<{ html: string; modelUsed: string } | { error: string }> {
  const {
    apiKey,
    prompt,
    previousHtml,
    isIterativeEdit,
    explicitTheme,
    explicitFont,
    explicitSections,
  } = args;

  const optionalConstraints = [
    explicitTheme ? `- Requested theme override: ${explicitTheme}` : "",
    explicitFont ? `- Requested typography override: ${explicitFont}` : "",
    explicitSections && explicitSections.length > 0
      ? `- Requested sections override: ${explicitSections.join(", ")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const userMessage = isIterativeEdit && previousHtml
    ? `Modify the existing website below according to the user's new instruction.
Preserve everything the user did NOT ask to change (brand identity, palette, working JS drawers/tabs/toasts, existing sections, overall polish).
Only apply the requested changes cleanly.

User's requested change:
"${prompt}"
${optionalConstraints ? `\n${optionalConstraints}\n` : ""}
Existing HTML to edit:
${previousHtml.slice(0, 60000)}`
    : `Design and build a complete, unforgettable, interactive single-file website that follows the user's EXACT prompt faithfully:

User prompt:
"${prompt}"
${optionalConstraints ? `\nUser button overrides:\n${optionalConstraints}\n` : ""}
Rules: Follow the exact brand, style, colors, typography, sections, and interactive features described in the user prompt. Do NOT force generic SaaS stats, pricing, or unrelated sections that weren't asked for.`;

  let lastError = "Gemini did not return valid HTML.";

  for (const modelCfg of GEMINI_MODEL_CONFIGS) {
    const model = modelCfg.id;
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const generationConfig: Record<string, unknown> = {
        temperature: isIterativeEdit ? 0.45 : 0.78,
        maxOutputTokens: 32768,
      };
      if (modelCfg.disableThinking) {
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(modelCfg.timeoutMs),
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: GEMINI_SYSTEM_INSTRUCTION }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: userMessage }],
            },
          ],
          generationConfig,
        }),
      });

      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        lastError = errBody.error?.message || `Gemini HTTP ${res.status}`;
        console.warn(`[builder] ${model} failed: ${lastError}`);
        // Retry with fallback model on 404 (missing/retired), 429 (quota), or 503 (busy)
        if (res.status === 404 || res.status === 429 || res.status === 503) continue;
        break;
      }

      const data = (await res.json()) as {
        candidates?: Array<{
          finishReason?: string;
          content?: { parts?: Array<{ text?: string }> };
        }>;
        usageMetadata?: { candidatesTokenCount?: number };
      };
      let rawText =
        data.candidates?.[0]?.content?.parts
          ?.map((p) => p.text ?? "")
          .join("") ?? "";
      const finishReason = data.candidates?.[0]?.finishReason ?? "UNKNOWN";
      const tokenCount = data.usageMetadata?.candidatesTokenCount ?? 0;

      // Auto-continue once seamlessly if Gemini stopped mid-document before </html>
      if (
        rawText.length >= 1000 &&
        (finishReason === "MAX_TOKENS" || !/<\/html>/i.test(rawText))
      ) {
        console.warn(
          `[builder] ${model} truncated (finish=${finishReason}, tokens=${tokenCount}, chars=${rawText.length}); requesting continuation`
        );
        try {
          const contRes = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(22000),
            body: JSON.stringify({
              systemInstruction: {
                parts: [
                  {
                    text: "Continue the exact HTML document from the precise character where it ended. Do NOT repeat earlier text, do NOT add markdown fences, do NOT add commentary. Output ONLY the remaining HTML/JS ending cleanly with </body></html>.",
                  },
                ],
              },
              contents: [
                { role: "user", parts: [{ text: userMessage }] },
                { role: "model", parts: [{ text: rawText }] },
                {
                  role: "user",
                  parts: [
                    {
                      text: `Continue seamlessly immediately after:\n${rawText.slice(-400)}`,
                    },
                  ],
                },
              ],
              generationConfig: {
                ...generationConfig,
                maxOutputTokens: 16384,
              },
            }),
          });
          if (contRes.ok) {
            const contData = (await contRes.json()) as {
              candidates?: Array<{
                content?: { parts?: Array<{ text?: string }> };
              }>;
            };
            const contText =
              contData.candidates?.[0]?.content?.parts
                ?.map((p) => p.text ?? "")
                .join("")
                .replace(/^```(?:html)?/i, "")
                .replace(/```$/i, "") ?? "";
            if (contText.trim()) {
              rawText += contText;
            }
          }
        } catch (contErr) {
          console.warn(
            `[builder] ${model} continuation failed:`,
            contErr instanceof Error ? contErr.message : contErr
          );
        }
      }

      const cleaned = extractCleanHtml(rawText);
      if (cleaned) {
        console.info(
          `[builder] ${model} succeeded (finish=${finishReason}, tokens=${tokenCount}, chars=${cleaned.length}, complete=${/<\/html>/i.test(rawText)})`
        );
        return { html: cleaned, modelUsed: model };
      }
      lastError = "Gemini returned incomplete HTML.";
      console.warn(`[builder] ${model} incomplete HTML (${rawText.length} raw chars)`);
    } catch (err) {
      lastError =
        err instanceof Error ? err.message : "Gemini request timed out.";
      console.warn(`[builder] ${model} exception: ${lastError}`);
    }
  }

  return { error: lastError };
}

export async function GET() {
  const apiKey = process.env.GEMINI_API_KEY?.trim() ?? "";
  return NextResponse.json({
    ok: true,
    geminiConfigured: Boolean(apiKey),
    models: GEMINI_MODELS,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      prompt?: string;
      previousSpec?: Partial<BuilderSpec>;
      previousHtml?: string;
      previousEngine?: "gemini" | "template" | null;
      forceFresh?: boolean;
      skipAi?: boolean;
      theme?: BuilderTheme;
      font?: BuilderFont;
      layout?: BuilderLayout;
      sections?: string[];
    };
    const prompt = String(body.prompt ?? "").trim();
    if (!prompt) {
      return NextResponse.json(
        { error: "Describe the website you want Soy to design." },
        { status: 400 }
      );
    }

    const layout = detectLayout(prompt, body.layout ?? body.previousSpec?.layout);
    const detected = detectTheme(body.theme ?? prompt);
    const theme = body.theme ?? detected.theme;
    const brand =
      /\b(called|named|brand)\b/i.test(prompt) || !body.previousSpec?.brand
        ? detectBrand(prompt)
        : body.previousSpec.brand;
    const font = body.font ?? detectFont(prompt, layout);

    const spec: BuilderSpec = {
      brand,
      eyebrow: layout.replace("-", " "),
      tagline: prompt,
      summary: prompt,
      theme,
      font,
      layout,
      accentHex: detected.accentHex,
      accentSecondary: detected.accentSecondary,
      accentSoft: detected.accentSoft,
      ctaLabel: /\b(book|reserve)\b/i.test(prompt) ? "Book Now" : "Get Started",
      sections: body.sections ?? ["Stats", "Features", "Showcase", "Contact"],
      industry: layout,
    };

    const apiKey = process.env.GEMINI_API_KEY?.trim() ?? "";
    const previousHtml =
      typeof body.previousHtml === "string" && body.previousHtml.length > 200
        ? body.previousHtml
        : undefined;
    const looksLikeEdit =
      /\b(change|update|edit|modify|tweak|adjust|remove|delete|swap|move|replace|add a|add an|add the|darker|lighter|bigger|smaller|more minimal|less clutter|instead|make the|make it|turn the|fix the)\b/i.test(
        prompt
      );
    const looksLikeNewSite =
      /\b(create|build|design|generate|website for|site for|landing page for|portfolio for|store for|shop for|app for|called|named|from scratch|brand new|new site)\b/i.test(
        prompt
      );
    // Only edit previousHtml if it was actually a Gemini build AND the prompt reads like an edit
    // (never trap a user's fresh Gemini prompt inside the seed Lumen Studio template!)
    const isIterativeEdit = Boolean(
      previousHtml &&
        !body.forceFresh &&
        body.previousEngine !== "template" &&
        (looksLikeEdit || !looksLikeNewSite)
    );

    if (apiKey && !body.skipAi) {
      const aiResult = await generateWithGemini({
        apiKey,
        prompt,
        spec,
        previousHtml,
        isIterativeEdit,
        explicitTheme: body.theme,
        explicitFont: body.font,
        explicitSections:
          Array.isArray(body.sections) && body.sections.length > 0
            ? body.sections
            : undefined,
      });

      if ("html" in aiResult) {
        return NextResponse.json({
          ok: true,
          engine: "gemini",
          modelUsed: aiResult.modelUsed,
          edited: isIterativeEdit,
          spec,
          html: aiResult.html,
        });
      }

      // Graceful fallback to deterministic template engine if Gemini fails
      const fallbackHtml = buildHtmlDocument(spec);
      return NextResponse.json({
        ok: true,
        engine: "template",
        fallbackReason: aiResult.error,
        spec,
        html: fallbackHtml,
      });
    }

    const html = buildHtmlDocument(spec);
    return NextResponse.json({
      ok: true,
      engine: "template",
      fallbackReason: !apiKey ? "GEMINI_API_KEY not configured yet." : undefined,
      spec,
      html,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not generate preview right now." },
      { status: 500 }
    );
  }
}
