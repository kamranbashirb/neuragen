export type WorkCategory =
  | "AI & Automation"
  | "Data Annotation"
  | "Computer Vision"
  | "Web Development"
  | "SaaS"
  | "UI/UX"
  | "Business Analytics"
  | "Game Audio"
  | "Sonic Branding";

export interface CaseStudy {
  slug: string;
  title: string;
  statusLabel: "Conceptual Demonstration" | "Studio Prototype";
  industry: string;
  homepageCategory: string;
  categories: WorkCategory[];
  summary: string;
  servicesDelivered: string[];
  accentHue: string;
  overview: string;
  context: string;
  businessProblem: string;
  objectives: string[];
  approach: string;
  execution: string[];
  deliverables: string[];
  outcomesNote: string;
  visualHighlights: { label: string; caption: string }[];
  relatedSlugs: string[];
  ctaService: string;
}

export const WORK_CATEGORIES: WorkCategory[] = [
  "AI & Automation",
  "Data Annotation",
  "Computer Vision",
  "Web Development",
  "SaaS",
  "UI/UX",
  "Business Analytics",
  "Game Audio",
  "Sonic Branding",
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "neural-knowledge-copilot",
    title: "Helios Enterprise Knowledge Copilot",
    statusLabel: "Conceptual Demonstration",
    industry: "Software & SaaS",
    homepageCategory: "AI & Automation",
    categories: ["AI & Automation", "SaaS", "UI/UX"],
    summary:
      "A retrieval-grounded AI workspace connecting multi-format technical manuals, policy records, and workflow actions with source citations.",
    servicesDelivered: ["AI Development", "AI Agents", "UI/UX Design"],
    accentHue: "#7196FF",
    overview:
      "Helios is a studio-built conceptual demonstration illustrating how NeuraGen architects reliable, citation-first AI knowledge assistants for operations and support teams.",
    context:
      "Internal studio reference architecture designed to show B2B SaaS and enterprise buyers how grounded LLM interfaces behave cleanly in production.",
    businessProblem:
      "Teams lose hours hunting across scattered PDFs, wikis, and tickets, while ungrounded chatbots hallucinate policy clauses.",
    objectives: [
      "Enforce strict source citations on every generated response.",
      "Separate read-only retrieval from confirmation-gated workflow actions.",
      "Deliver a calm, high-contrast interface for fast scanning.",
    ],
    approach:
      "Combined chunked semantic retrieval, JSON schema validation, and explicit tool-approval cards inside a responsive Next.js workspace.",
    execution: [
      "Document ingestion pipeline with metadata-aware chunking.",
      "Streaming response renderer with inline clickable source badges.",
      "Human-in-the-loop review drawer before executing external updates.",
    ],
    deliverables: [
      "Interactive AI Copilot UI Prototype",
      "Retrieval & Citation Architecture Spec",
      "Guardrail & Evaluation Checklist",
    ],
    outcomesNote:
      "Conceptual studio demonstration built to showcase architecture and UX patterns. No fabricated client metrics are claimed.",
    visualHighlights: [
      { label: "Grounded Citation Drawer", caption: "Every claim links directly to source document passages." },
      { label: "Action Confirmation Gate", caption: "Structured preview before triggering downstream API calls." },
    ],
    relatedSlugs: ["visionguard-annotation-pipeline", "nexus-saas-command"],
    ctaService: "AI Development",
  },
  {
    slug: "visionguard-annotation-pipeline",
    title: "VisionGuard Multi-Modal Annotation Suite",
    statusLabel: "Conceptual Demonstration",
    industry: "Robotics & Computer Vision",
    homepageCategory: "Data & Computer Vision",
    categories: ["Data Annotation", "Computer Vision"],
    summary:
      "Structured object detection, polygon segmentation, and automated QA validation blueprint for visual inspection models.",
    servicesDelivered: ["Data Annotation", "Computer Vision", "Data Quality Assurance"],
    accentHue: "#91AFFF",
    overview:
      "VisionGuard demonstrates NeuraGen's end-to-end data curation, spatial labeling, and visual QA workflow for computer vision engineering teams.",
    context:
      "Built as an interactive reference demonstration (also testable directly on our Data Annotation service page).",
    businessProblem:
      "Vision teams struggle with loose bounding boxes, inconsistent occlusion labels, and undetected schema corruption across training splits.",
    objectives: [
      "Show side-by-side raw vs. bounding box, segmentation, and keypoint layers.",
      "Establish clear taxonomy rules for occluded and small-scale targets.",
      "Integrate programmatic schema checks prior to dataset handoff.",
    ],
    approach:
      "Designed a unified visual inspection canvas pairing tight spatial geometry with structured class metadata and automated coordinate validation.",
    execution: [
      "Interactive layer toggles for Boxes, Polygons, Keypoints, and OCR spans.",
      "Standardized COCO/YOLO manifest export rules.",
      "Stratified review checklists to catch label drift early.",
    ],
    deliverables: [
      "Annotation Taxonomy Guideline Template",
      "Interactive Dataset Preview Interface",
      "Schema Validation & QA Checklist",
    ],
    outcomesNote:
      "Conceptual demonstration designed to illustrate annotation structure and QA methodology rather than fabricated throughput claims.",
    visualHighlights: [
      { label: "Tight Bounding Geometry", caption: "Consistent pixel margins and occlusion attribute flags." },
      { label: "Polygon Segmentation Overlay", caption: "Clean boundary contours for irregular object classes." },
    ],
    relatedSlugs: ["neural-knowledge-copilot", "meridian-bi-telemetry"],
    ctaService: "Data Annotation",
  },
  {
    slug: "nexus-saas-command",
    title: "Nexus Multi-Tenant SaaS Platform",
    statusLabel: "Studio Prototype",
    industry: "Software & SaaS",
    homepageCategory: "Web & SaaS",
    categories: ["Web Development", "SaaS", "UI/UX"],
    summary:
      "A modern multi-workspace SaaS architecture featuring role-based access, subscription flows, and an illuminated dark-mode interface.",
    servicesDelivered: ["SaaS Development", "Web Development", "UI/UX Design"],
    accentHue: "#C9DBFF",
    overview:
      "Nexus showcases how NeuraGen combines product engineering, clean information architecture, and subtle motion into a cohesive B2B SaaS platform.",
    context:
      "Studio product blueprint representing our approach to 0-to-1 SaaS MVPs and platform modernizations.",
    businessProblem:
      "Early-stage SaaS products often ship fragmented admin panels, inconsistent component states, and clunky mobile responsiveness.",
    objectives: [
      "Unify desktop and mobile workflows under one clean design system.",
      "Establish clear workspace switching, permissions, and onboarding states.",
      "Optimize Core Web Vitals and keyboard accessibility.",
    ],
    approach:
      "Engineered with Next.js App Router, TypeScript, Tailwind design tokens, and modular server-validated API boundaries.",
    execution: [
      "12-column responsive layout with clear visual hierarchy.",
      "Reusable table, filter, and modal primitives with WCAG focus states.",
      "Integrated telemetry summary panel for tenant activity.",
    ],
    deliverables: [
      "Full-Stack SaaS UI Architecture",
      "Responsive Component Library",
      "API & Auth Boundary Specification",
    ],
    outcomesNote:
      "Studio prototype demonstrating UI, component architecture, and multi-tenant workflows.",
    visualHighlights: [
      { label: "Workspace Switcher & RBAC", caption: "Clear role indicators across team environments." },
      { label: "Responsive Command Layout", caption: "Seamless transition from wide desktop grids to mobile views." },
    ],
    relatedSlugs: ["orbital-design-system", "meridian-bi-telemetry"],
    ctaService: "SaaS Development",
  },
  {
    slug: "orbital-design-system",
    title: "Orbital Product Design System",
    statusLabel: "Conceptual Demonstration",
    industry: "Artificial Intelligence",
    homepageCategory: "UI/UX Design",
    categories: ["UI/UX"],
    summary:
      "A midnight-spectrum component library, wireframe-to-UI architecture, and accessibility-first token system for technical products.",
    servicesDelivered: ["UI/UX Design", "Product Design"],
    accentHue: "#91AFFF",
    overview:
      "Orbital demonstrates how NeuraGen builds cohesive design languages that scale cleanly from early wireframes to production React components.",
    context:
      "Internal studio design system powering complex data, AI, and SaaS interfaces without visual clutter.",
    businessProblem:
      "Growing engineering teams lose velocity when spacing, typography, contrast, and interactive states are improvised screen by screen.",
    objectives: [
      "Define strict contrast ratios on dark surfaces targeting WCAG 2.2 AA.",
      "Standardize typography scales, surface elevation, and interactive states.",
      "Bridge Figma-style specs directly into clean Tailwind/CSS tokens.",
    ],
    approach:
      "Built a disciplined token hierarchy separating backgrounds, glass surfaces, luminous accents, and technical monospace metadata.",
    execution: [
      "Interactive wireframe vs. polished UI inspection mode.",
      "Accessible button, input, card, and navigation primitives.",
      "Reduced-motion safe hover and focus states.",
    ],
    deliverables: [
      "Color, Type & Elevation Tokens",
      "Interactive Component Showcase",
      "Developer Handoff Guidelines",
    ],
    outcomesNote:
      "Conceptual design system showcasing NeuraGen's UI/UX methodology.",
    visualHighlights: [
      { label: "Surface Elevation Scale", caption: "Layered #05091C to #111B38 surfaces with crisp 13% borders." },
      { label: "Accessible Focus States", caption: "High-visibility keyboard rings across dark cards and controls." },
    ],
    relatedSlugs: ["nexus-saas-command", "aether-commerce-core"],
    ctaService: "UI/UX Design",
  },
  {
    slug: "meridian-bi-telemetry",
    title: "Meridian Executive BI & Revenue Cockpit",
    statusLabel: "Conceptual Demonstration",
    industry: "Financial Technology",
    homepageCategory: "Business Analytics",
    categories: ["Business Analytics", "UI/UX", "SaaS"],
    summary:
      "An interactive executive intelligence dashboard turning multi-source operational feeds into clean cohort, pipeline, and KPI clarity.",
    servicesDelivered: ["Business Intelligence", "Data Analytics", "Dashboard Development"],
    accentHue: "#7196FF",
    overview:
      "Meridian illustrates NeuraGen's approach to Business Intelligence: replacing cluttered spreadsheets with fast, decision-focused visual storytelling.",
    context:
      "Conceptual demonstration using clearly labeled synthetic demonstration telemetry (testable interactively on our Business Intelligence page).",
    businessProblem:
      "Leadership teams struggle with conflicting weekly spreadsheet exports and dashboards packed with unreadable vanity charts.",
    objectives: [
      "Surface top-level KPIs, period comparisons, and segment splits cleanly.",
      "Provide instant timeframe filtering without page reloads.",
      "Highlight actionable variance drivers clearly.",
    ],
    approach:
      "Designed a modular KPI architecture pairing crisp SVG data visualizations with clean tabular breakdowns.",
    execution: [
      "Interactive 30D / 90D / 12M demonstration switcher.",
      "Responsive trend charts with accessible hover inspection.",
      "Division breakdown matrix comparing utilization and margins.",
    ],
    deliverables: [
      "Interactive BI Dashboard Preview",
      "KPI Formula & Governance Spec",
      "Automated Reporting Workflow Blueprint",
    ],
    outcomesNote:
      "Demonstration dataset explicitly labeled as sample data for interface and analytics visualization.",
    visualHighlights: [
      { label: "Multi-Horizon Trend View", caption: "Switch cleanly between 30-day, quarterly, and annual windows." },
      { label: "Segment Attribution Matrix", caption: "Compare contribution across channels at a glance." },
    ],
    relatedSlugs: ["nexus-saas-command", "neural-knowledge-copilot"],
    ctaService: "Business Intelligence",
  },
  {
    slug: "echoes-interactive-audio",
    title: "Echoes of Eclipse — Adaptive Game Audio",
    statusLabel: "Conceptual Demonstration",
    industry: "Gaming & Interactive Media",
    homepageCategory: "Game Audio",
    categories: ["Game Audio", "Sonic Branding"],
    summary:
      "Interactive gameplay SFX, spatial ambience, and parameter-driven adaptive audio architecture built for sci-fi and atmospheric worlds.",
    servicesDelivered: ["Game Audio", "Audio Implementation", "Sonic Branding"],
    accentHue: "#C9DBFF",
    overview:
      "Echoes of Eclipse showcases NeuraGen's Sound & Interactive Audio division—pairing expressive synthesis with Wwise/FMOD-ready event logic.",
    context:
      "Original studio audio demonstration synthesized and playable live via our Interactive Audio Laboratory.",
    businessProblem:
      "Repetitive static loops and untuned combat effects break player immersion during long gameplay sessions.",
    objectives: [
      "Design layered gameplay cues with clean transient punch.",
      "Demonstrate dry vs. processed spatial audio depth.",
      "Structure events for dynamic intensity parameters.",
    ],
    approach:
      "Synthesized custom harmonic beds, sub-bass impacts, and crystalline UI resonances mapped cleanly to game-state intensity.",
    execution: [
      "Playable Web Audio API sound laboratory with live waveform visualizer.",
      "Before/after dry-vs-spatial processing toggle.",
      "Wwise/FMOD event hierarchy specification.",
    ],
    deliverables: [
      "Original Playable Audio Demonstrations",
      "Middleware Event Naming Schema",
      "Loudness & Mastering Spec",
    ],
    outcomesNote:
      "All audio textures are synthesized originally in-browser by NeuraGen as interactive demonstrations.",
    visualHighlights: [
      { label: "Real-Time Waveform Lab", caption: "Audition combat, ambience, UI, and AI audio cues instantly." },
      { label: "Dry vs. Spatial Mix", caption: "Hear the transformation from raw synthesis to mastered space." },
    ],
    relatedSlugs: ["synthvoice-sonic-identity"],
    ctaService: "Game Audio",
  },
  {
    slug: "synthvoice-sonic-identity",
    title: "SynthVoice AI Assistant Sonic Identity",
    statusLabel: "Conceptual Demonstration",
    industry: "Artificial Intelligence",
    homepageCategory: "Game Audio",
    categories: ["Sonic Branding", "Game Audio", "UI/UX"],
    summary:
      "A cohesive acoustic vocabulary for AI assistants and digital products: wake chimes, thinking textures, confirmation cues, and sonic logos.",
    servicesDelivered: ["AI & Tech Sound Design", "UI/UX Sound Design", "Sonic Branding"],
    accentHue: "#91AFFF",
    overview:
      "SynthVoice demonstrates how thoughtful sound design humanizes AI interactions and reinforces brand recall across software and smart devices.",
    context:
      "Original conceptual sonic branding showcase playable in our Audio Laboratory.",
    businessProblem:
      "Voice and AI products often leave users guessing during inference pauses or rely on harsh generic notification tones.",
    objectives: [
      "Create warm, non-fatiguing cues for wake, listen, think, and complete states.",
      "Design a concise 3-second brand sonic mnemonic.",
      "Keep frequency curves clean on both studio monitors and laptop speakers.",
    ],
    approach:
      "Used harmonic interval progressions and gentle envelope shaping to convey intelligence without sci-fi clichés.",
    execution: [
      "Playable state-by-state AI interaction triggers.",
      "Harmonized sonic brand logo progression.",
      "Volume-normalized browser playback controls.",
    ],
    deliverables: [
      "AI State Cue Pack Concept",
      "Brand Sonic Logo Motif",
      "Cross-Device Playback Guidelines",
    ],
    outcomesNote:
      "Original in-browser synthesis demonstration created by NeuraGen.",
    visualHighlights: [
      { label: "State-Mapped Cues", caption: "Distinct acoustic signatures for wake, process, and success." },
      { label: "Brand Mnemonic", caption: "Subtle harmonic anchor aligned with futuristic tech brands." },
    ],
    relatedSlugs: ["echoes-interactive-audio", "neural-knowledge-copilot"],
    ctaService: "Sonic Branding",
  },
  {
    slug: "aether-commerce-core",
    title: "Aether Headless Commerce & API Hub",
    statusLabel: "Studio Prototype",
    industry: "E-commerce",
    homepageCategory: "Web & SaaS",
    categories: ["Web Development", "UI/UX", "Data Annotation"],
    summary:
      "A high-speed headless storefront paired with catalog attribute normalization and automated fulfillment webhook orchestration.",
    servicesDelivered: ["Web Development", "API Integration", "Data Labeling"],
    accentHue: "#7196FF",
    overview:
      "Aether illustrates how NeuraGen bridges modern frontend engineering, resilient API middleware, and clean catalog data.",
    context:
      "Studio prototype uniting web development, API integration, and structured product data labeling.",
    businessProblem:
      "Growing commerce catalogs suffer from messy attribute tags, slow mobile product pages, and brittle ERP inventory syncs.",
    objectives: [
      "Deliver sub-second storefront browsing across mobile breakpoints.",
      "Standardize product taxonomy attributes for faceted search.",
      "Ensure reliable webhook handling across inventory updates.",
    ],
    approach:
      "Paired a clean Next.js storefront architecture with idempotent API adapters and normalized attribute schemas.",
    execution: [
      "Responsive product grid and instant filter state.",
      "Webhook queue pattern with retry and signature verification.",
      "Consistent SKU taxonomy rules.",
    ],
    deliverables: [
      "Headless Storefront Architecture",
      "API Integration Specification",
      "Catalog Taxonomy Schema",
    ],
    outcomesNote:
      "Studio reference prototype illustrating architecture and cross-discipline integration.",
    visualHighlights: [
      { label: "Idempotent Sync Layer", caption: "Prevents duplicate inventory mutations on retries." },
      { label: "Normalized Attribute Tree", caption: "Powers clean multi-facet product filtering." },
    ],
    relatedSlugs: ["nexus-saas-command", "orbital-design-system"],
    ctaService: "Web Development",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
