import type { BuilderFont, BuilderTheme } from "@/app/api/builder/route";

export type BuilderLayout =
  | "editorial-split"
  | "product-dashboard"
  | "apple-minimal"
  | "wellness-calm"
  | "architecture-grid"
  | "sonic-studio";

export interface BuilderTemplate {
  id: string;
  name: string;
  category: string;
  layout: BuilderLayout;
  description: string;
  dribbbleSearchUrl: string;
  theme: BuilderTheme;
  font: BuilderFont;
  accentHex: string;
  previewBg: string;
  isLight?: boolean;
  prompt: string;
  sections: string[];
}

export const TEMPLATE_CATEGORIES = [
  "All",
  "SaaS",
  "Coffee & Food",
  "Agency",
  "Wellness",
  "Architecture",
  "Audio",
] as const;

export const BUILDER_TEMPLATES: BuilderTemplate[] = [
  {
    id: "kova-coffee",
    name: "Kova Roasters",
    category: "Coffee & Food",
    layout: "editorial-split",
    description: "Asymmetric 50/50 split hero, tasting ledger menu, serif headlines, and warm reservation card.",
    dribbbleSearchUrl: "https://dribbble.com/search/shots/popular/web-design?q=coffee+shop+landing+page",
    theme: "warm",
    font: "editorial",
    accentHex: "#F59E0B",
    previewBg: "linear-gradient(135deg, #1b1107 0%, #0f0905 60%, #2f1b08 100%)",
    prompt: "Luxury specialty coffee shop called Kova Roasters with dark warm gold theme, tasting menu, and booking",
    sections: ["Stats", "Features", "Showcase", "Testimonials", "Contact"],
  },
  {
    id: "pulseflow-saas",
    name: "PulseFlow",
    category: "SaaS",
    layout: "product-dashboard",
    description: "Interactive app dashboard mockup window below the hero, live bar chart, and pricing toggle.",
    dribbbleSearchUrl: "https://dribbble.com/search/shots/popular/web-design?q=saas+dashboard+landing+page",
    theme: "midnight",
    font: "tech",
    accentHex: "#38BDF8",
    previewBg: "linear-gradient(135deg, #070b24 0%, #050614 60%, #0d2544 100%)",
    prompt: "Modern SaaS analytics platform called PulseFlow with midnight blue theme, dashboard mockup, and pricing",
    sections: ["Stats", "Features", "Showcase", "Pricing", "FAQ", "Contact"],
  },
  {
    id: "studio-zero",
    name: "Studio Zero",
    category: "Agency",
    layout: "apple-minimal",
    description: "Alternating Apple-white & pitch-black full-bleed product bands with razor-clean typography.",
    dribbbleSearchUrl: "https://dribbble.com/search/shots/popular/web-design?q=apple+minimal+agency+website",
    theme: "light",
    font: "modern",
    accentHex: "#1D1D1F",
    previewBg: "linear-gradient(135deg, #ffffff 0%, #f5f5f7 65%, #e5e5ea 100%)",
    isLight: true,
    prompt: "Minimal Apple-white digital design studio called Studio Zero with alternating light and dark bands",
    sections: ["Stats", "Features", "Showcase", "Testimonials", "Contact"],
  },
  {
    id: "vela-wellness",
    name: "Vela Studio",
    category: "Wellness",
    layout: "wellness-calm",
    description: "Serene emerald sanctuary with an interactive class schedule timetable and trial booking.",
    dribbbleSearchUrl: "https://dribbble.com/search/shots/popular/web-design?q=wellness+yoga+studio+website",
    theme: "emerald",
    font: "modern",
    accentHex: "#34D399",
    previewBg: "linear-gradient(135deg, #052017 0%, #04110d 60%, #0b3026 100%)",
    prompt: "Modern emerald wellness and yoga studio called Vela Studio with class schedule and booking",
    sections: ["Stats", "Features", "Showcase", "Testimonials", "Pricing", "Contact"],
  },
  {
    id: "atelier-haus",
    name: "Atelier Haus",
    category: "Architecture",
    layout: "architecture-grid",
    description: "Brutalist numbered gallery layout (01–04) with asymmetric tall cards and monolithic dark lines.",
    dribbbleSearchUrl: "https://dribbble.com/search/shots/popular/web-design?q=architecture+portfolio+dark+website",
    theme: "dark",
    font: "editorial",
    accentHex: "#F5F5F7",
    previewBg: "linear-gradient(135deg, #161618 0%, #050506 65%, #232326 100%)",
    prompt: "Monolithic dark architecture portfolio called Atelier Haus with numbered gallery and editorial serif font",
    sections: ["Features", "Showcase", "Testimonials", "Contact"],
  },
  {
    id: "echoforge-audio",
    name: "EchoForge",
    category: "Audio",
    layout: "sonic-studio",
    description: "Animated waveform hero, interactive audio reel list, violet studio glow, and brief booking.",
    dribbbleSearchUrl: "https://dribbble.com/search/shots/popular/web-design?q=audio+music+studio+dark+website",
    theme: "midnight",
    font: "tech",
    accentHex: "#A78BFA",
    previewBg: "linear-gradient(135deg, #190d38 0%, #060714 60%, #24124a 100%)",
    prompt: "Interactive game audio studio called EchoForge with animated waveform, track showcase, and violet theme",
    sections: ["Stats", "Features", "Showcase", "Testimonials", "Contact"],
  },
];

export interface DribbbleReference {
  id: string;
  title: string;
  category: string;
  sourceLabel: string;
  url: string;
  imageUrl?: string;
  note: string;
  accentHex: string;
}

export const DRIBBBLE_CURATED_COLLECTIONS: DribbbleReference[] = [
  {
    id: "drb-coffee-1",
    title: "Coffee Shop Landing Pages",
    category: "Coffee & Food",
    sourceLabel: "Dribbble Popular",
    url: "https://dribbble.com/search/shots/popular/web-design?q=coffee+shop+landing+page",
    note: "Warm palettes, serif menu ledgers, and cafe e-commerce heroes.",
    accentHex: "#F59E0B",
  },
  {
    id: "drb-saas-1",
    title: "SaaS Landing Page Tag",
    category: "SaaS",
    sourceLabel: "Dribbble Tag",
    url: "https://dribbble.com/tags/saas-landing-page",
    note: "Conversion-driven heroes with embedded dashboard previews and pricing.",
    accentHex: "#38BDF8",
  },
  {
    id: "drb-saas-2",
    title: "SaaS Dashboard UI Tag",
    category: "SaaS",
    sourceLabel: "Dribbble Tag",
    url: "https://dribbble.com/tags/saas-dashboard",
    note: "Analytics widgets, dark/light modes, and modular sidebar layouts.",
    accentHex: "#6366F1",
  },
  {
    id: "drb-agency-1",
    title: "Minimal Agency Tag",
    category: "Agency",
    sourceLabel: "Dribbble Tag",
    url: "https://dribbble.com/tags/minimal-agency",
    note: "Restrained palettes, crisp whitespace, and editorial typography.",
    accentHex: "#F5F5F7",
  },
  {
    id: "drb-agency-2",
    title: "Agency Portfolio Tag",
    category: "Agency",
    sourceLabel: "Dribbble Tag",
    url: "https://dribbble.com/tags/agency-portfolio",
    note: "Case study grids and asymmetric showcase layouts.",
    accentHex: "#A1A1AA",
  },
  {
    id: "drb-wellness-1",
    title: "Yoga Studio Website Tag",
    category: "Wellness",
    sourceLabel: "Dribbble Tag",
    url: "https://dribbble.com/tags/yoga-studio-website",
    note: "Calming sanctuaries with schedule cards and mindful booking flows.",
    accentHex: "#34D399",
  },
  {
    id: "drb-arch-1",
    title: "Dark Architecture Concept",
    category: "Architecture",
    sourceLabel: "PopArt Studio · Shot",
    url: "https://dribbble.com/shots/11487050-Dark-Architecture-Website-Concept",
    note: "Sleek minimalist dark UI for architects and structural studios.",
    accentHex: "#E5E7EB",
  },
  {
    id: "drb-arch-2",
    title: "Dark Theme Architecture",
    category: "Architecture",
    sourceLabel: "Outwrk Studio · Shot",
    url: "https://dribbble.com/shots/11132439-Dark-theme-Architecture-website",
    note: "Atmospheric dark layout with large-scale structural photography.",
    accentHex: "#A1A1A6",
  },
  {
    id: "drb-arch-3",
    title: "Dark Portfolio Tag",
    category: "Architecture",
    sourceLabel: "Dribbble Tag",
    url: "https://dribbble.com/tags/dark-portfolio",
    note: "High-contrast obsidian portfolios and zero-distraction grids.",
    accentHex: "#D4D4D8",
  },
  {
    id: "drb-audio-1",
    title: "Dark Music & Audio Studios",
    category: "Audio",
    sourceLabel: "Dribbble Popular",
    url: "https://dribbble.com/search/shots/popular/web-design?q=audio+music+studio+dark+website",
    note: "Waveform graphics, dark mode reels, and producer portfolios.",
    accentHex: "#A78BFA",
  },
];
