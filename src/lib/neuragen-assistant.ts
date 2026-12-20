import { FOUNDER_PROFILE } from "@/data/founder";
import { INSIGHTS } from "@/data/insights";
import { ALL_SERVICES } from "@/data/services";
import { SERVICE_DIVISIONS, SITE_CONFIG } from "@/data/site";
import { INDUSTRIES, SOLUTIONS } from "@/data/solutions-industries";
import { CASE_STUDIES } from "@/data/work";

export type AssistantMode = "chat" | "scope" | "voice";

export interface AssistantHistoryItem {
  role: "user" | "assistant";
  content: string;
}

export interface NavigationTarget {
  href: string;
  label: string;
}

export interface AssistantReply {
  text: string;
  navigateTo?: NavigationTarget;
  suggestedLinks: NavigationTarget[];
  serviceOption?: string;
}

interface IndexedPage {
  href: string;
  label: string;
  aliases: string[];
  keywords: string[];
  summary: string;
}

const CORE_PAGES: IndexedPage[] = [
  {
    href: "/",
    label: "Home",
    aliases: ["home", "homepage", "main page", "landing page", "start page"],
    keywords: ["neuragen", "overview", "studio", "home"],
    summary:
      "NeuraGen is an independent, remotely operated studio based in India bridging AI & ML, Data & Computer Vision, Web & SaaS, UI/UX Design, Business Intelligence, and Interactive Sound Design.",
  },
  {
    href: "/services",
    label: "All Services",
    aliases: ["services", "all services", "what you do", "offerings", "capabilities"],
    keywords: ["services", "divisions", "28 services", "capabilities", "build"],
    summary:
      "We offer 28 specialized services across 6 divisions: AI & Machine Learning, Data & Computer Vision, Web & Software Development, UI/UX & Product Design, Business Intelligence, and Sound & Interactive Audio.",
  },
  {
    href: "/solutions",
    label: "Solutions",
    aliases: ["solutions", "who you work with", "for startups", "for enterprises"],
    keywords: ["solutions", "startups", "saas companies", "game studios", "enterprises", "agencies"],
    summary:
      "Tailored multi-disciplinary delivery tracks for AI startups, SaaS companies, game studios, computer vision teams, enterprises, and creative agencies.",
  },
  {
    href: "/industries",
    label: "Industries",
    aliases: ["industries", "sectors", "verticals"],
    keywords: ["industries", "healthcare", "finance", "retail", "gaming", "logistics", "automotive", "media", "edtech"],
    summary:
      "We support 10 core industries including Artificial Intelligence, Gaming & Media, Software & SaaS, Robotics, Healthcare, Retail, EdTech, FinTech, and Logistics.",
  },
  {
    href: "/work",
    label: "Work & Interactive Demos",
    aliases: ["work", "portfolio", "demos", "case studies", "projects", "examples", "prototypes"],
    keywords: ["work", "portfolio", "case studies", "demos", "helios", "visionguard", "nexus", "echoes", "examples"],
    summary:
      "Explore interactive studio demonstrations and prototypes across AI copilots, computer vision QA pipelines, SaaS command consoles, BI cockpits, and adaptive game audio.",
  },
  {
    href: "/tools",
    label: "Free AI & Audio Tools",
    aliases: ["tools", "calculators", "roi calculator", "decision tree", "token estimator", "prompt tester", "audio naming"],
    keywords: ["tools", "roi", "calculator", "decision tree", "token", "cost", "prompt", "wwise", "fmod", "naming"],
    summary:
      "Free interactive tools right on the site: AI Automation ROI Calculator, RAG vs Fine-Tuning vs Agents Decision Tree, Token Cost Estimator, Prompt Tester, and Wwise/FMOD Audio Naming Generator.",
  },
  {
    href: "/tools#roi-calculator",
    label: "AI ROI Calculator",
    aliases: ["roi calculator", "roi tool", "savings calculator"],
    keywords: ["roi", "savings", "payback", "automation cost"],
    summary: "Estimate monthly hours saved, annual value, and payback period for AI automation workflows.",
  },
  {
    href: "/tools#token-estimator",
    label: "Token Cost Estimator",
    aliases: ["token estimator", "token cost", "llm cost calculator"],
    keywords: ["token", "tokens", "llm cost", "context window"],
    summary: "Estimate monthly LLM token throughput and API run cost before committing to an architecture.",
  },
  {
    href: "/tools#audio-naming",
    label: "Wwise / FMOD Audio Naming Generator",
    aliases: ["audio naming", "wwise generator", "fmod generator", "naming generator"],
    keywords: ["wwise", "fmod", "audio naming", "sound naming"],
    summary: "Generate clean, standardized interactive audio event naming conventions for Wwise and FMOD.",
  },
  {
    href: "/templates",
    label: "BI Dashboard Templates",
    aliases: ["templates", "dashboard templates", "meridian", "sql schemas", "bi templates"],
    keywords: ["templates", "meridian", "cockpit", "sql", "kpi schemas", "dashboard templates"],
    summary:
      "Includes the interactive Meridian Executive BI Cockpit plus downloadable JSON + SQL KPI schemas for SaaS retention, AI unit economics, and RevOps velocity.",
  },
  {
    href: "/stack",
    label: "Technology Stack",
    aliases: ["stack", "tech stack", "technology", "tools we use", "architecture"],
    keywords: ["stack", "nextjs", "react", "typescript", "pytorch", "python", "wwise", "fmod", "supabase", "postgres"],
    summary:
      "Built on Next.js, React 19, TypeScript, Tailwind CSS, Python/PyTorch, CVAT/Label Studio, PostgreSQL/Supabase, Power BI/Metabase, and Wwise/FMOD/Unity/Unreal.",
  },
  {
    href: "/insights",
    label: "Insights & Journal",
    aliases: ["insights", "blog", "articles", "journal", "guides"],
    keywords: ["insights", "articles", "blog", "guides", "how we qa", "wwise", "copilot"],
    summary:
      "Engineering and creative field notes covering dataset QA, adaptive Wwise audio architecture, citation-first copilots, BI metrics, and SaaS UX craft.",
  },
  {
    href: "/about",
    label: "About NeuraGen",
    aliases: ["about", "about neuragen", "founder", "kamran", "team", "company", "who are you"],
    keywords: ["about", "kamran bashir", "founder", "india", "remote", "who", "transparency"],
    summary:
      "Founded by Kamran Bashir, NeuraGen is an independent, 100% remotely operated multidisciplinary technology and creative studio based in India serving global teams.",
  },
  {
    href: "/contact",
    label: "Contact & Quote Form",
    aliases: ["contact", "quote", "get a quote", "estimator", "pricing", "hire", "book a call", "reach out", "talk to team"],
    keywords: ["contact", "quote", "pricing", "cost", "budget", "estimator", "book", "email", "hire", "start project"],
    summary:
      "Start a project inquiry, explore scope estimates on our interactive estimator, email hello@neuragen.in, or book a discovery call via Cal.com.",
  },
  {
    href: "/privacy-policy",
    label: "Privacy Policy",
    aliases: ["privacy", "privacy policy", "data protection"],
    keywords: ["privacy", "policy", "gdpr", "data deletion"],
    summary: "Details on how project inquiry details are collected, protected, and handled cleanly.",
  },
  {
    href: "/terms-and-conditions",
    label: "Terms & Conditions",
    aliases: ["terms", "terms and conditions", "legal"],
    keywords: ["terms", "conditions", "legal", "ip", "intellectual property"],
    summary: "Website terms of use, conceptual demo disclaimers, and intellectual property notices.",
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s/-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function hasNavigationCommand(q: string): boolean {
  return /\b(take me|go to|open|navigate|bring me|show me|visit|head to|jump to|scroll to|direct me|switch to)\b/i.test(
    q
  );
}

function dedupeLinks(items: NavigationTarget[]): NavigationTarget[] {
  const seen = new Set<string>();
  const out: NavigationTarget[] = [];
  for (const item of items) {
    if (!seen.has(item.href)) {
      seen.add(item.href);
      out.push(item);
    }
  }
  return out;
}

function findBestNavigationTarget(query: string): NavigationTarget | undefined {
  const q = query.toLowerCase().trim();
  const tokens = tokenize(q);

  // 1. Exact alias match on core pages & tools
  let bestCore: { page: IndexedPage; score: number } | null = null;
  for (const page of CORE_PAGES) {
    let score = 0;
    for (const alias of page.aliases) {
      if (q.includes(alias)) score += alias.length > 5 ? 16 : 10;
    }
    for (const kw of page.keywords) {
      if (tokens.includes(kw)) score += 3;
      else if (q.includes(kw) && kw.length > 3) score += 2;
    }
    if (score > (bestCore?.score ?? 0)) {
      bestCore = { page, score };
    }
  }

  // 2. Services match (28 services)
  let bestService: { title: string; href: string; score: number } | null = null;
  for (const svc of ALL_SERVICES) {
    let score = 0;
    const titleL = svc.title.toLowerCase();
    const slugWords = svc.slug.replace(/-/g, " ");
    if (q.includes(titleL) || q.includes(slugWords)) score += 18;
    for (const tok of tokens) {
      if (tok.length <= 2) continue;
      if (titleL.includes(tok)) score += 5;
      if (svc.divisionName.toLowerCase().includes(tok)) score += 2;
      if (svc.keywords.some((k) => k.toLowerCase().includes(tok))) score += 3;
    }
    if (score > (bestService?.score ?? 0)) {
      bestService = {
        title: svc.title,
        href: `/services/${svc.slug}`,
        score,
      };
    }
  }

  // 3. Solutions / Industries / Case Studies / Insights
  let bestOther: { label: string; href: string; score: number } | null = null;
  for (const sol of SOLUTIONS) {
    let score = 0;
    if (q.includes(sol.slug.replace(/-/g, " ")) || q.includes(sol.audience.toLowerCase())) {
      score += 15;
    }
    if (score > (bestOther?.score ?? 0)) {
      bestOther = { label: sol.audience, href: `/solutions/${sol.slug}`, score };
    }
  }
  for (const ind of INDUSTRIES) {
    let score = 0;
    if (q.includes(ind.name.toLowerCase()) || q.includes(ind.slug.replace(/-/g, " "))) {
      score += 14;
    }
    if (score > (bestOther?.score ?? 0)) {
      bestOther = { label: ind.name, href: `/industries/${ind.slug}`, score };
    }
  }
  for (const cs of CASE_STUDIES) {
    let score = 0;
    if (q.includes(cs.title.toLowerCase()) || q.includes(cs.slug.replace(/-/g, " "))) {
      score += 16;
    }
    if (score > (bestOther?.score ?? 0)) {
      bestOther = { label: cs.title, href: `/work/${cs.slug}`, score };
    }
  }
  for (const art of INSIGHTS) {
    let score = 0;
    if (q.includes(art.title.toLowerCase()) || q.includes(art.slug.replace(/-/g, " "))) {
      score += 16;
    }
    if (score > (bestOther?.score ?? 0)) {
      bestOther = { label: art.title, href: `/insights/${art.slug}`, score };
    }
  }

  const candidates: Array<{ href: string; label: string; score: number }> = [];
  if (bestCore && bestCore.score >= 8) {
    candidates.push({
      href: bestCore.page.href,
      label: bestCore.page.label,
      score: bestCore.score,
    });
  }
  if (bestService && bestService.score >= 8) {
    candidates.push({
      href: bestService.href,
      label: bestService.title,
      score: bestService.score,
    });
  }
  if (bestOther && bestOther.score >= 10) {
    candidates.push(bestOther);
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates[0]
    ? { href: candidates[0].href, label: candidates[0].label }
    : undefined;
}

function matchTopServices(query: string) {
  const q = query.toLowerCase();
  const tokens = tokenize(q).filter((t) => t.length > 2);

  return ALL_SERVICES.map((svc) => {
    let score = 0;
    const titleL = svc.title.toLowerCase();
    const divL = svc.divisionName.toLowerCase();
    const hay = `${titleL} ${divL} ${svc.heroSubheadline} ${svc.seoDescription} ${svc.keywords.join(" ")} ${svc.deliverables.map((d) => d.title).join(" ")}`.toLowerCase();

    if (q.includes(titleL)) score += 12;
    for (const tok of tokens) {
      if (titleL.includes(tok)) score += 5;
      if (divL.includes(tok)) score += 3;
      if (hay.includes(tok)) score += 2;
    }
    return { svc, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.svc);
}

function matchTopFaq(query: string) {
  const tokens = tokenize(query).filter((t) => t.length > 2);
  if (tokens.length === 0) return null;

  let best: {
    question: string;
    answer: string;
    serviceTitle: string;
    serviceHref: string;
    score: number;
  } | null = null;

  for (const svc of ALL_SERVICES) {
    for (const faq of svc.faqs) {
      const hay = `${faq.question} ${faq.answer} ${svc.title}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if (faq.question.toLowerCase().includes(tok)) score += 4;
        else if (hay.includes(tok)) score += 2;
      }
      if (score > (best?.score ?? 5)) {
        best = {
          question: faq.question,
          answer: faq.answer,
          serviceTitle: svc.title,
          serviceHref: `/services/${svc.slug}`,
          score,
        };
      }
    }
  }
  return best;
}

function matchCaseStudies(query: string) {
  const tokens = tokenize(query).filter((t) => t.length > 2);
  return CASE_STUDIES.map((cs) => {
    const hay = `${cs.title} ${cs.industry} ${cs.homepageCategory} ${cs.summary} ${cs.servicesDelivered.join(" ")}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (cs.title.toLowerCase().includes(tok)) score += 5;
      if (hay.includes(tok)) score += 2;
    }
    return { cs, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((x) => x.cs);
}

function matchInsights(query: string) {
  const tokens = tokenize(query).filter((t) => t.length > 2);
  return INSIGHTS.map((art) => {
    const hay = `${art.title} ${art.category} ${art.excerpt}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (art.title.toLowerCase().includes(tok)) score += 5;
      if (hay.includes(tok)) score += 2;
    }
    return { art, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((x) => x.art);
}

function buildContextAwareQuery(
  currentMessage: string,
  history: AssistantHistoryItem[]
): string {
  const trimmed = currentMessage.trim();
  const prevUser = [...history]
    .reverse()
    .find((m) => m.role === "user" && m.content !== trimmed);

  if (
    prevUser &&
    trimmed.split(/\s+/).length <= 5 &&
    /\b(that|it|this|pricing|cost|how much|timeline|take me there|open it|more|details)\b/i.test(
      trimmed
    )
  ) {
    return `${prevUser.content} ${trimmed}`;
  }
  return trimmed;
}

export function generateNeuraGenReply(params: {
  messages: AssistantHistoryItem[];
  mode?: AssistantMode;
  currentPath?: string;
}): AssistantReply {
  const mode: AssistantMode = params.mode ?? "chat";
  const currentPath = params.currentPath || "/";
  const lastUser = [...params.messages]
    .reverse()
    .find((m) => m.role === "user")?.content.trim() ?? "";

  if (!lastUser) {
    return {
      text: `Hey! Welcome to NeuraGen. Ask me about our 28 services, pricing & pilot workflow, free tools, or just tell me where you'd like to go on the site.`,
      suggestedLinks: [
        { label: "Explore All Services", href: "/services" },
        { label: "Try Free AI Tools", href: "/tools" },
        { label: "Get a Quote", href: "/contact" },
      ],
    };
  }

  const expandedQuery = buildContextAwareQuery(lastUser, params.messages);
  const q = expandedQuery.toLowerCase();
  const explicitNav = hasNavigationCommand(lastUser);
  const navTarget = findBestNavigationTarget(expandedQuery);

  // Scope / Brief Drafter Mode
  if (mode === "scope") {
    const matches = matchTopServices(expandedQuery);
    const primary = matches[0] ?? ALL_SERVICES[0];
    const secondary = matches.slice(1);
    const cleanGoal = lastUser
      .replace(/^Scope Blueprint Request\s*—\s*/i, "")
      .trim();

    if (mode === "scope") {
      return {
        text: [
          `Here's a clean project brief we can send straight to the team for **${primary.title}**:`,
          "",
          `- **Primary Track:** ${primary.title} (/services/${primary.slug})`,
          secondary.length > 0
            ? `- **Supporting Capabilities:** ${secondary
                .map((s) => `${s.title} (/services/${s.slug})`)
                .join(", ")}`
            : "",
          `- **Your Focus:** ${cleanGoal}`,
          `- **Recommended First Step:** Start with a focused 2–4 week Calibration Pilot (${primary.process[0]?.phase ?? "Discovery & Alignment"}) so you see validated results early before scaling.`,
          "",
          `Hit **Use Brief in Quote Form** below to pre-fill /contact, or we can jump right to our [Contact & Estimator](/contact).`,
        ]
          .filter(Boolean)
          .join("\n"),
        serviceOption: primary.contactServiceValue,
        navigateTo: explicitNav ? { href: "/contact", label: "Contact & Quote Form" } : undefined,
        suggestedLinks: dedupeLinks([
          { label: primary.title, href: `/services/${primary.slug}` },
          { label: "Open Quote Form", href: "/contact" },
          { label: "AI ROI Calculator", href: "/tools#roi-calculator" },
        ]),
      };
    }
  }

  // Greeting
  if (
    /^(hi|hello|hey|yo|hola|namaste|good morning|good afternoon|good evening|whats up|what's up|how are you)[!.?\s]*$/i.test(
      lastUser
    )
  ) {
    const pageHint =
      currentPath !== "/"
        ? ` Looks like you're browsing \`${currentPath}\` right now.`
        : "";
    return {
      text:
        mode === "voice"
          ? `Hey there, welcome to NeuraGen! You can ask me anything about what we build—from AI agents and data annotation to web apps, dashboards, or game audio—or just ask me to open any page.`
          : `Hey! Great to have you here.${pageHint} I'm **Soy**, your NeuraGen studio AI.\n\nYou can ask me anything about our **28 services**, pricing & calibration pilots, team & remote model, or just say *"take me to Game Audio"* or *"open the ROI calculator"* and I'll take you right there.`,
      suggestedLinks: [
        { label: "All 28 Services", href: "/services" },
        { label: "Interactive Demos", href: "/work" },
        { label: "Free Tools", href: "/tools" },
        { label: "Get a Quote", href: "/contact" },
      ],
    };
  }

  // Pure Navigation Command ("take me to contact", "open tools", "go to game audio")
  if (explicitNav && navTarget) {
    const matchedPage = CORE_PAGES.find((p) => p.href === navTarget.href);
    const matchedSvc = ALL_SERVICES.find(
      (s) => `/services/${s.slug}` === navTarget.href
    );
    const summaryText = matchedSvc
      ? matchedSvc.heroSubheadline
      : matchedPage?.summary ?? `Opening ${navTarget.label} now.`;

    return {
      text:
        mode === "voice"
          ? `Sure thing, taking you to ${navTarget.label} right now. ${summaryText}`
          : `Sure thing—taking you over to **${navTarget.label}** (${navTarget.href}) now.\n\n${summaryText}`,
      navigateTo: navTarget,
      serviceOption: matchedSvc?.contactServiceValue,
      suggestedLinks: dedupeLinks([
        navTarget,
        { label: "Get a Quote", href: "/contact" },
      ]),
    };
  }

  // Location / Address / Remote Operating Model
  if (
    /\b(where are you|location|address|located|headquarter|office|city|country|london|remote|timezone|time zone)\b/i.test(
      q
    )
  ) {
    return {
      text:
        mode === "voice"
          ? `NeuraGen is based in India and operates 100 percent remotely for clients worldwide. We don't have a physical walk-in office in London or anywhere else—you can reach our team anytime on Contact.`
          : `NeuraGen is based in **India** and operates **100% remotely** with clients worldwide—we don't maintain a physical walk-in office in London or any street storefront.\n\nBecause we're remote-first, we overlap smoothly across North America, Europe, the Middle East, and APAC time zones. Reach out anytime at **${SITE_CONFIG.email}** or book a slot on /contact.`,
      suggestedLinks: [
        { label: "Contact Us", href: "/contact" },
        { label: "About NeuraGen", href: "/about" },
      ],
    };
  }

  // Founder / About / Team / Identity
  if (
    /\b(founder|who founded|kamran|about neuragen|who runs|who built this|linkedin|credentials)\b/i.test(
      q
    )
  ) {
    return {
      text:
        mode === "voice"
          ? `NeuraGen is based in India and operates 100% remotely worldwide. It was founded by Kamran Bashir to unite AI engineering, structured data, web software, business intelligence, and interactive sound in one cohesive studio.`
          : `NeuraGen is based in **India** and operates **100% remotely worldwide** (with no London or UK office). Founded by **${FOUNDER_PROFILE.name}** (${FOUNDER_PROFILE.title}), the studio bridges AI, training data, web & SaaS engineering, UI/UX, analytics, and interactive sound under one roof.\n\nRead our full story on /about or connect directly via [LinkedIn](${FOUNDER_PROFILE.linkedinUrl}).`,
      suggestedLinks: [
        { label: "About & Founder", href: "/about" },
        { label: "Our Tech Stack", href: "/stack" },
        { label: "Contact Team", href: "/contact" },
      ],
    };
  }

  // Pricing / Cost / Timeline / Pilots / Book a Call
  if (
    /\b(price|pricing|cost|how much|budget|quote|estimate|estimator|timeline|how long|pilot|call|meeting|schedule|calendar|book)\b/i.test(
      q
    )
  ) {
    const isBooking = /\b(call|meeting|schedule|calendar|book)\b/i.test(q);
    return {
      text:
        mode === "voice"
          ? isBooking
            ? `You can book a quick discovery call directly from our Contact page, or send your scope through the form and we'll follow up quickly.`
            : `Rather than locking you into inflated retainers, we usually kick off with a focused 2 to 4 week calibration pilot so you see measurable output first. You can model ROI on our Tools page or send your budget range on Contact for a clean estimate.`
          : isBooking
            ? `You can schedule a discovery call directly via our booking link (${SITE_CONFIG.bookingUrl}) or drop your project details on /contact and we'll follow up with tailored questions and next steps.`
            : `We keep scoping transparent rather than hiding behind one-size-fits-all retainers. Most engagements start with a focused **2–4 week Calibration Pilot** or a scoped milestone before scaling.\n\n- **Test Savings First:** Run numbers in our **AI ROI Calculator** or **Token Cost Estimator** on /tools\n- **Get a Custom Estimate:** Share your service, timeline, and budget band on /contact (usually responds quickly with a scoped plan)`,
      suggestedLinks: [
        { label: "Start Quote / Estimator", href: "/contact" },
        { label: "AI ROI Calculator", href: "/tools#roi-calculator" },
        { label: "Token Cost Estimator", href: "/tools#token-estimator" },
      ],
    };
  }

  // Privacy / NDA / Security / Legal
  if (/\b(privacy|nda|confidential|security|terms|legal|data safe|gdpr)\b/i.test(q)) {
    return {
      text:
        mode === "voice"
          ? `We treat client data strictly—your details aren't shared with third parties, and formal deliverables are governed by clear agreements and NDAs. Check our Privacy Policy or Terms for full details.`
          : `We keep client confidentiality straightforward: inquiry details submitted on the site are never sold or shared with brokers, and project scopes, deliverables, and NDAs are governed cleanly by written client agreements.\n\nYou can review /privacy-policy and /terms-and-conditions anytime, or ask your specific compliance requirement via /contact.`,
      suggestedLinks: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
        { label: "Contact Us", href: "/contact" },
      ],
    };
  }

  // Overview of all 6 divisions / "What do you do"
  if (
    /\b(what do you do|what does neuragen|all services|your services|help me pick|what can you build|divisions)\b/i.test(
      q
    )
  ) {
    const divisionSummary = SERVICE_DIVISIONS.map(
      (d) => `- **${d.title}** (${d.href}) — ${d.shortDesc}`
    ).join("\n");

    return {
      text:
        mode === "voice"
          ? `NeuraGen works across six areas: AI & Machine Learning, Data Annotation & Computer Vision, Web & SaaS development, UI/UX Design, Business Intelligence, and Game & AI Sound Design. Tell me what you're building and I'll point you to the best service.`
          : `We partner with teams across **6 connected divisions** (28 services total):\n\n${divisionSummary}\n\nTell me a bit about what you're building—or tap any division below—and I'll narrow down the cleanest starting point.`,
      suggestedLinks: SERVICE_DIVISIONS.slice(0, 4).map((d) => ({
        label: d.title,
        href: d.href,
      })),
    };
  }

  // Tools / Templates / Tech Stack specific questions
  if (/\b(tools|roi|decision tree|token|prompt tester|wwise|fmod naming|template|meridian|sql|tech stack|what tech)\b/i.test(q)) {
    if (/\b(template|meridian|cockpit|sql)\b/i.test(q)) {
      return {
        text:
          mode === "voice"
            ? `Our Dashboard Templates page features the interactive Meridian BI Cockpit plus downloadable JSON and SQL KPI schemas for SaaS and RevOps teams.`
            : `Check out our **BI Dashboard Templates** on /templates! You can test the live **Meridian Executive BI Cockpit** right in the browser and download structured JSON + SQL KPI schemas for SaaS retention, AI unit economics, and RevOps velocity.`,
        navigateTo: /\b(show|open|view|see)\b/i.test(lastUser)
          ? { href: "/templates", label: "BI Dashboard Templates" }
          : undefined,
        suggestedLinks: [
          { label: "Dashboard Templates", href: "/templates" },
          { label: "BI & Analytics", href: "/services/business-intelligence" },
        ],
      };
    }

    if (/\b(stack|tech stack|nextjs|react|python|pytorch|language|framework)\b/i.test(q) && !/\b(audio|naming|roi|token|prompt)\b/i.test(q)) {
      return {
        text:
          mode === "voice"
            ? `We build web and SaaS apps on Next.js, React 19, and TypeScript, AI systems with Python, PyTorch, and hybrid RAG pipelines, vision workflows on CVAT and Label Studio, and audio inside Wwise and FMOD.`
            : `Here's what runs under the hood at NeuraGen:\n\n- **Web & SaaS:** Next.js, React 19, TypeScript, Tailwind CSS, Node.js / FastAPI, PostgreSQL / Supabase\n- **AI & ML:** Multimodal LLM pipelines, Python & PyTorch, pgvector hybrid retrieval, JSON Schema eval suites\n- **Data & Vision:** CVAT, Label Studio, OpenCV, FFmpeg, COCO / YOLO validators\n- **Sound & Interactive Audio:** Wwise, FMOD Studio, Unity, Unreal Engine\n\nExplore the full interactive matrix on /stack.`,
        suggestedLinks: [
          { label: "Full Tech Stack", href: "/stack" },
          { label: "Web Development", href: "/services/web-development" },
          { label: "AI Development", href: "/services/ai-development" },
        ],
      };
    }

    return {
      text:
        mode === "voice"
          ? `We have five free interactive tools on our Tools page—including an AI ROI Calculator, an AI Approach Decision Tree, a Token Cost Estimator, a Prompt Tester, and a Wwise/FMOD Audio Naming Generator.`
          : `We built **5 free interactive engineering & audio tools** on /tools that you can use right now:\n\n- **AI ROI Calculator** (/tools#roi-calculator) — automation payback & savings\n- **AI Approach Decision Tree** (/tools#decision-tree) — RAG vs Fine-Tuning vs Agents\n- **Token Cost Estimator** (/tools#token-estimator) — monthly LLM spend projection\n- **Prompt Tester** (/tools#prompt-tester) — variable & guardrail testing\n- **Wwise / FMOD Audio Naming Generator** (/tools#audio-naming) — clean event naming specs`,
      suggestedLinks: [
        { label: "Open All Free Tools", href: "/tools" },
        { label: "AI ROI Calculator", href: "/tools#roi-calculator" },
        { label: "Token Estimator", href: "/tools#token-estimator" },
      ],
    };
  }

  // Match FAQs, Services, Solutions, Case Studies, Insights dynamically
  const faqMatch = matchTopFaq(expandedQuery);
  const topServices = matchTopServices(expandedQuery);
  const topWork = matchCaseStudies(expandedQuery);
  const topArticles = matchInsights(expandedQuery);

  if (faqMatch && topServices.length > 0 && faqMatch.score >= 8) {
    const primary = topServices[0];
    return {
      text:
        mode === "voice"
          ? `${faqMatch.answer} You can explore more on our ${faqMatch.serviceTitle} page or ask me to switch there for you.`
          : `Great question—here's how we handle that for **${faqMatch.serviceTitle}**:\n\n${faqMatch.answer}\n\nYou can dive deeper into deliverables and interactive previews on ${faqMatch.serviceHref}, or jump right to /contact to discuss your dataset or project.`,
      serviceOption: primary.contactServiceValue,
      suggestedLinks: dedupeLinks([
        { label: faqMatch.serviceTitle, href: faqMatch.serviceHref },
        ...topWork.map((w) => ({ label: `Demo: ${w.title}`, href: `/work/${w.slug}` })),
        { label: "Get a Quote", href: "/contact" },
      ]).slice(0, 4),
    };
  }

  if (topServices.length > 0) {
    const primary = topServices[0];
    const deliverables = primary.deliverables
      .slice(0, 3)
      .map((d) => `- **${d.title}:** ${d.description}`)
      .join("\n");
    const related = topServices.slice(1).map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
    }));

    if (mode === "voice") {
      return {
        text: `For that, our ${primary.title} service is your best match. ${primary.heroSubheadline} We typically start with ${primary.process[0]?.phase ?? "a quick pilot"} before scaling. Want me to open the ${primary.title} page for you?`,
        serviceOption: primary.contactServiceValue,
        suggestedLinks: dedupeLinks([
          { label: primary.title, href: `/services/${primary.slug}` },
          ...related,
          { label: "Get a Quote", href: "/contact" },
        ]).slice(0, 4),
      };
    }

    return {
      text: [
        `For what you're looking into, **${primary.title}** (/services/${primary.slug}) is the closest fit—${primary.heroSubheadline}`,
        "",
        `**What we typically deliver:**`,
        deliverables,
        topWork.length > 0
          ? `\nYou can also check our related prototype **${topWork[0].title}** (/work/${topWork[0].slug}).`
          : "",
        `\nWant me to open **${primary.title}**, switch to **Brief Drafter** to prepare a quote, or take you to /contact?`,
      ]
        .filter(Boolean)
        .join("\n"),
      serviceOption: primary.contactServiceValue,
      suggestedLinks: dedupeLinks([
        { label: `Open ${primary.title}`, href: `/services/${primary.slug}` },
        ...related,
        ...topWork.map((w) => ({ label: w.title, href: `/work/${w.slug}` })),
        ...topArticles.map((a) => ({ label: a.title, href: `/insights/${a.slug}` })),
        { label: "Request Quote", href: "/contact" },
      ]).slice(0, 4),
    };
  }

  // Case study or insight match even if no specific service dominated
  if (topWork.length > 0 || topArticles.length > 0) {
    const primaryWork = topWork[0];
    const primaryArt = topArticles[0];
    if (primaryWork) {
      return {
        text:
          mode === "voice"
            ? `${primaryWork.title} is one of our studio concepts—${primaryWork.summary} Want me to open that showcase page?`
            : `**${primaryWork.title}** (/work/${primaryWork.slug}) explores exactly that: ${primaryWork.summary}\n\nYou can explore the architecture breakdown and live demo on /work/${primaryWork.slug}.`,
        suggestedLinks: dedupeLinks([
          { label: primaryWork.title, href: `/work/${primaryWork.slug}` },
          { label: "All Work & Demos", href: "/work" },
          { label: "Get a Quote", href: "/contact" },
        ]),
      };
    }
    if (primaryArt) {
      return {
        text:
          mode === "voice"
            ? `We wrote an insight guide called ${primaryArt.title}—${primaryArt.excerpt} I've linked it for you.`
            : `We covered this in our Insights article **${primaryArt.title}** (/insights/${primaryArt.slug}):\n\n${primaryArt.excerpt}`,
        suggestedLinks: dedupeLinks([
          { label: primaryArt.title, href: `/insights/${primaryArt.slug}` },
          { label: "All Articles", href: "/insights" },
        ]),
      };
    }
  }

  // Check if they matched a core page indirectly
  if (navTarget) {
    const pageInfo = CORE_PAGES.find((p) => p.href === navTarget.href);
    return {
      text:
        mode === "voice"
          ? `${pageInfo?.summary ?? ""} Let me know if you want me to open ${navTarget.label} for you.`
          : `${pageInfo?.summary ?? `Here's our **${navTarget.label}** page.`}\n\nJust say *"take me there"* or tap **${navTarget.label}** below to jump straight to ${navTarget.href}.`,
      suggestedLinks: [
        navTarget,
        { label: "Explore All Services", href: "/services" },
        { label: "Contact Us", href: "/contact" },
      ],
    };
  }

  // Intelligent conversational fallback — still helpful across general site topics!
  return {
    text:
      mode === "voice"
        ? `Got it! NeuraGen specializes in AI engineering, training data and computer vision, web and SaaS software, UI/UX design, BI dashboards, and game audio. Tell me a bit more about what you want to build—or tell me a page you'd like to visit.`
        : `I'd love to point you to the exact right spot. Here at **NeuraGen**, we cover **AI & Agents**, **Data Annotation & Computer Vision**, **Web & SaaS**, **UI/UX Design**, **BI Dashboards**, and **Game/UI Audio**—plus free tools and downloadable BI templates.\n\nTry asking something specific like:\n- *"Can you help annotate video frames or text?"*\n- *"Take me to the ROI calculator"*\n- *"Draft a brief for a custom SaaS platform"*`,
    suggestedLinks: [
      { label: "Explore 28 Services", href: "/services" },
      { label: "Work & Live Demos", href: "/work" },
      { label: "Free AI & Audio Tools", href: "/tools" },
      { label: "Get a Quote", href: "/contact" },
    ],
  };
}
