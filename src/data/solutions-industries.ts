export interface SolutionProfile {
  slug: string;
  audience: string;
  headline: string;
  summary: string;
  problemsSolved: string[];
  recommendedServices: { label: string; href: string; reason: string }[];
  deliverableHighlights: string[];
  ctaLabel: string;
  contactService: string;
}

export const SOLUTIONS: SolutionProfile[] = [
  {
    slug: "ai-startups",
    audience: "For AI Startups",
    headline: "Move From Model Prototype to Polished Commercial Product.",
    summary:
      "AI startups need more than model weights—they need reliable interfaces, curated evaluation data, workflow automation, and a distinct product identity.",
    problemsSolved: [
      "Shipping an intuitive, trustworthy SaaS interface around complex LLM or ML capabilities.",
      "Curating clean, labeled datasets for fine-tuning and evaluation benchmarks.",
      "Designing cohesive AI voice cues, thinking states, and product sound identities.",
    ],
    recommendedServices: [
      { label: "AI Development", href: "/services/ai-development", reason: "Build full-stack AI apps and evaluation pipelines." },
      { label: "Data Annotation & Curation", href: "/services/data-annotation", reason: "Prepare ground-truth training and eval datasets." },
      { label: "SaaS & UI/UX Design", href: "/services/saas-development", reason: "Launch multi-user platforms with refined interfaces." },
      { label: "AI & Tech Sound Design", href: "/services/ai-technology-sound-design", reason: "Craft recognizable assistant chimes and feedback." },
    ],
    deliverableHighlights: [
      "Production Next.js AI web applications",
      "Curated & validated JSONL/COCO datasets",
      "Multi-tenant SaaS auth, billing & UI systems",
      "Original AI interaction sound libraries",
    ],
    ctaLabel: "Launch Your AI Product",
    contactService: "AI Development",
  },
  {
    slug: "saas-companies",
    audience: "For SaaS Companies",
    headline: "Elevate Product Experience, Intelligence, and Customer Analytics.",
    summary:
      "Established and growing SaaS teams partner with NeuraGen to modernize UX, embed practical AI capabilities, and build customer-facing dashboards.",
    problemsSolved: [
      "Adding AI copilots and semantic search without disrupting core product stability.",
      "Replacing fragmented legacy dashboards with fast, intuitive BI reporting.",
      "Eliminating usability friction across onboarding and complex settings screens.",
    ],
    recommendedServices: [
      { label: "SaaS Development", href: "/services/saas-development", reason: "Architect new modules, portals, and APIs." },
      { label: "AI Integration", href: "/services/ai-integration", reason: "Embed secure, grounded LLM capabilities." },
      { label: "Dashboard Development", href: "/services/dashboard-development", reason: "Deliver crisp analytics inside your product." },
      { label: "UI/UX & Sound Design", href: "/services/ui-ux-design", reason: "Elevate interface clarity and tactile feedback." },
    ],
    deliverableHighlights: [
      "Modular design systems & React components",
      "Permission-scoped AI API gateways",
      "Interactive executive & tenant dashboards",
      "Lightweight UI micro-interaction audio",
    ],
    ctaLabel: "Upgrade Your SaaS Platform",
    contactService: "SaaS Development",
  },
  {
    slug: "game-studios",
    audience: "For Game Studios",
    headline: "Immersive Soundscapes and Engine-Ready Interactive Audio.",
    summary:
      "Independent and mid-size studios rely on NeuraGen for bespoke gameplay SFX, adaptive scoring, and clean Wwise/FMOD implementation.",
    problemsSolved: [
      "Eliminating generic stock audio that breaks player immersion.",
      "Translating sound assets into dynamic, parameter-driven engine events.",
      "Balancing combat, ambience, dialogue, and UI clarity across platforms.",
    ],
    recommendedServices: [
      { label: "Game Audio & Sound Design", href: "/services/game-audio", reason: "Custom SFX, foley, creatures, weapons & ambience." },
      { label: "Audio Implementation", href: "/services/audio-implementation", reason: "Wwise, FMOD, Unity & Unreal Engine wiring." },
      { label: "UI/UX Sound Design", href: "/services/ui-ux-sound-design", reason: "Tactile HUD, inventory & menu audio." },
      { label: "Sonic Branding", href: "/services/sonic-branding", reason: "Studio intro stingers & trailer scoring." },
    ],
    deliverableHighlights: [
      "Mastered multi-variation WAV libraries",
      "Wwise / FMOD banks & RTPC architecture",
      "Unity & Unreal Engine event integration",
      "Adaptive vertical/horizontal music stems",
    ],
    ctaLabel: "Start Your Game Audio Project",
    contactService: "Game Audio",
  },
  {
    slug: "computer-vision-companies",
    audience: "For Computer Vision Companies",
    headline: "Disciplined Visual Ground Truth Built for Model Reliability.",
    summary:
      "Vision and robotics engineering teams work with NeuraGen for structured image annotation, video object tracking, curation, and independent QA audits.",
    problemsSolved: [
      "Noisy bounding boxes and loose polygon edges hurting mAP.",
      "Frame-by-frame ID switching across occluded video sequences.",
      "Duplicate raw imagery leaking across train/validation splits.",
    ],
    recommendedServices: [
      { label: "Computer Vision Data", href: "/services/computer-vision", reason: "Detection, segmentation, keypoint & OCR datasets." },
      { label: "Image Annotation", href: "/services/image-annotation", reason: "Tight spatial localization and polygon masks." },
      { label: "Video Annotation", href: "/services/video-annotation", reason: "Persistent multi-object tracking & temporal tagging." },
      { label: "Data Quality Assurance", href: "/services/data-quality-assurance", reason: "Schema checks, visual overlays & sample audits." },
    ],
    deliverableHighlights: [
      "Pilot calibration batches before scaling",
      "Clean COCO, YOLO & Pascal VOC exports",
      "Deduplicated, manifest-verified splits",
      "Transparent QA findings & edge-case docs",
    ],
    ctaLabel: "Request a Vision Data Quote",
    contactService: "Computer Vision",
  },
  {
    slug: "enterprises",
    audience: "For Enterprises",
    headline: "Connect Automation, Intelligence, Analytics, and Custom Software.",
    summary:
      "Organizations seeking practical modernization work with NeuraGen across AI strategy, workflow automation, BI reporting, and bespoke web tools.",
    problemsSolved: [
      "Disjointed spreadsheets and manual document triage across departments.",
      "Uncertainty around where AI delivers real operational value safely.",
      "Lack of unified executive visibility across operational KPIs.",
    ],
    recommendedServices: [
      { label: "AI Consulting", href: "/services/ai-consulting", reason: "Prioritized adoption roadmaps & feasibility audits." },
      { label: "AI Workflow Automation", href: "/services/ai-automation", reason: "Structured document extraction & process orchestration." },
      { label: "Business Intelligence", href: "/services/business-intelligence", reason: "Automated KPI consolidation & dashboards." },
      { label: "Custom Software", href: "/services/custom-software-development", reason: "Replace brittle legacy tools with modern web apps." },
    ],
    deliverableHighlights: [
      "Vendor-neutral AI architecture roadmaps",
      "Human-in-the-loop automation workflows",
      "Automated executive BI reporting",
      "Maintainable custom operational portals",
    ],
    ctaLabel: "Discuss an Enterprise Engagement",
    contactService: "AI Consulting",
  },
  {
    slug: "creative-agencies",
    audience: "For Creative Agencies",
    headline: "Your Technical & Sonic Execution Partner Behind Bold Concepts.",
    summary:
      "Advertising, brand, and digital agencies extend their capabilities with NeuraGen for flagship interactive web engineering, AI experiences, and bespoke sound.",
    problemsSolved: [
      "Delivering ambitious interactive web experiences without compromising performance.",
      "Adding custom sonic branding, commercial audio, or interactive soundscapes.",
      "Building reliable custom integrations and campaign dashboards under tight timelines.",
    ],
    recommendedServices: [
      { label: "Web Development", href: "/services/web-development", reason: "Motion-rich, high-craft flagship brand sites." },
      { label: "Sonic Branding", href: "/services/sonic-branding", reason: "Sonic logos, trailer scoring & commercial mix." },
      { label: "UI/UX Design", href: "/services/ui-ux-design", reason: "Interactive prototypes & component systems." },
      { label: "AI Training & Workshops", href: "/services/ai-training", reason: "Practical generative AI enablement for creative teams." },
    ],
    deliverableHighlights: [
      "GSAP & Framer Motion flagship websites",
      "Original commercial audio & sonic logos",
      "White-label friendly technical collaboration",
      "Accessible, Lighthouse-focused builds",
    ],
    ctaLabel: "Partner With NeuraGen",
    contactService: "Web Development",
  },
];

export interface IndustryProfile {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  industryChallenges: string[];
  relevantServices: { label: string; href: string }[];
  note?: string;
}

export const INDUSTRIES: IndustryProfile[] = [
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    headline: "Engineering, Training Data & Interfaces for AI Builders.",
    summary:
      "Supporting AI-first companies across model application architecture, curated annotation pipelines, UX clarity, and assistant sound identities.",
    industryChallenges: [
      "Bridging raw model capabilities with dependable full-stack web experiences.",
      "Sourcing clean, consistent evaluation and fine-tuning datasets.",
      "Communicating model state, citations, and voice cues clearly to users.",
    ],
    relevantServices: [
      { label: "AI Development", href: "/services/ai-development" },
      { label: "AI Agents", href: "/services/ai-agents" },
      { label: "Data Annotation", href: "/services/data-annotation" },
      { label: "AI & Tech Sound Design", href: "/services/ai-technology-sound-design" },
    ],
  },
  {
    slug: "gaming",
    name: "Gaming & Interactive Media",
    headline: "Bespoke Game Audio, Adaptive Mixing & Engine Implementation.",
    summary:
      "Helping game studios and interactive media teams elevate immersion through original sound design, scoring, and Wwise/FMOD integration.",
    industryChallenges: [
      "Crafting memorable audio identities that distinguish new IP.",
      "Building responsive middleware systems in Wwise, FMOD, Unity, and Unreal.",
      "Designing clean UI/HUD audio across complex menus.",
    ],
    relevantServices: [
      { label: "Game Audio", href: "/services/game-audio" },
      { label: "Audio Implementation", href: "/services/audio-implementation" },
      { label: "UI/UX Sound Design", href: "/services/ui-ux-sound-design" },
      { label: "Sonic Branding", href: "/services/sonic-branding" },
    ],
  },
  {
    slug: "software-saas",
    name: "Software & SaaS",
    headline: "Full-Stack Product Engineering, UX & Embedded Intelligence.",
    summary:
      "Helping software companies ship scalable platforms, intuitive interfaces, AI features, and customer-facing analytics.",
    industryChallenges: [
      "Accelerating roadmap delivery across frontend, APIs, and UX design.",
      "Integrating AI features safely into multi-tenant architectures.",
      "Giving customers crisp dashboards and actionable product reporting.",
    ],
    relevantServices: [
      { label: "SaaS Development", href: "/services/saas-development" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "AI Integration", href: "/services/ai-integration" },
      { label: "Dashboard Development", href: "/services/dashboard-development" },
    ],
  },
  {
    slug: "fintech",
    name: "Financial Technology",
    headline: "High-Clarity Interfaces, Analytics & Workflow Automation.",
    summary:
      "Supporting fintech product teams with transparent UI/UX, KPI dashboards, document automation, and crisp interface sound feedback.",
    industryChallenges: [
      "Presenting complex financial metrics cleanly without overwhelming users.",
      "Automating structured document parsing and operational reconciliation.",
      "Ensuring reliable API integration and validation workflows.",
    ],
    relevantServices: [
      { label: "Business Intelligence", href: "/services/business-intelligence" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "API Integration", href: "/services/api-integration" },
      { label: "UI/UX Sound Design", href: "/services/ui-ux-sound-design" },
    ],
    note: "NeuraGen provides software, UX, analytics, and workflow engineering; clients oversee regulatory licensing and financial compliance governance.",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    headline: "Modern Storefronts, Visual Data Labeling & Revenue Intelligence.",
    summary:
      "Helping commerce brands optimize digital storefronts, standardize product catalogs, and track cohort profitability.",
    industryChallenges: [
      "Inconsistent product attributes and unstandardized catalog imagery.",
      "Fragmented sales, fulfillment, and retention metrics across channels.",
      "Generic storefront UX that underperforms on mobile conversions.",
    ],
    relevantServices: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Data Labeling", href: "/services/data-labeling" },
      { label: "Data Analytics", href: "/services/data-analytics" },
      { label: "AI Automation", href: "/services/ai-automation" },
    ],
  },
  {
    slug: "robotics",
    name: "Robotics & Computer Vision",
    headline: "Spatial Ground Truth, Tracking Datasets & QA Audits.",
    summary:
      "Supporting perception and robotics researchers with tight bounding boxes, segmentation masks, temporal tracking, and dataset curation.",
    industryChallenges: [
      "Maintaining consistent object IDs across occlusion and camera motion.",
      "Filtering duplicate frames and validating coordinate schemas.",
      "Enforcing unambiguous spatial annotation rules across edge cases.",
    ],
    relevantServices: [
      { label: "Computer Vision", href: "/services/computer-vision" },
      { label: "Video Annotation", href: "/services/video-annotation" },
      { label: "Data Curation", href: "/services/data-curation" },
      { label: "Data Quality Assurance", href: "/services/data-quality-assurance" },
    ],
  },
  {
    slug: "healthcare-technology",
    name: "Healthcare Technology",
    headline: "Accessible Product Design, Analytics & Workflow Tooling.",
    summary:
      "Supporting digital health software builders with intuitive patient/clinician UX, operational dashboards, and document workflow tooling.",
    industryChallenges: [
      "Designing low-friction, WCAG-accessible interfaces for busy care teams.",
      "Structuring operational reporting and intake automation.",
    ],
    relevantServices: [
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Custom Software", href: "/services/custom-software-development" },
      { label: "Dashboard Development", href: "/services/dashboard-development" },
    ],
    note: "Note: NeuraGen focuses on software, interface design, and non-clinical workflow tooling and does not claim clinical certification or HIPAA/MDR regulatory compliance unless explicitly structured within client-hosted environments.",
  },
  {
    slug: "advertising-media",
    name: "Advertising & Creative Agencies",
    headline: "Flagship Interactive Web Builds, Sonic Branding & AI Enablement.",
    summary:
      "Partnering with creative teams on motion-driven websites, commercial sound design, sonic logos, and practical AI workshops.",
    industryChallenges: [
      "Translating ambitious visual concepts into fast, responsive web code.",
      "Producing original brand music, sonic identities, and commercial SFX.",
      "Training creative staff to adopt AI tools responsibly.",
    ],
    relevantServices: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Sonic Branding", href: "/services/sonic-branding" },
      { label: "AI Training & Workshops", href: "/services/ai-training" },
    ],
  },
  {
    slug: "education-technology",
    name: "Education Technology",
    headline: "Engaging Learning Interfaces, AI Tutors & Interactive Audio.",
    summary:
      "Helping EdTech platforms build accessible web apps, guided AI study assistants, and rewarding audio feedback.",
    industryChallenges: [
      "Keeping learners engaged through intuitive, responsive UI/UX.",
      "Grounding AI study assistants strictly in curated curriculum materials.",
      "Adding positive, non-distracting micro-interaction sound cues.",
    ],
    relevantServices: [
      { label: "Product Design", href: "/services/product-design" },
      { label: "AI Integration", href: "/services/ai-integration" },
      { label: "UI/UX Sound Design", href: "/services/ui-ux-sound-design" },
      { label: "Web Development", href: "/services/web-development" },
    ],
  },
  {
    slug: "research-data-science",
    name: "Research & Data Science",
    headline: "Structured Datasets, Exploratory Analysis & Research Portals.",
    summary:
      "Supporting research groups with dataset curation, multi-modal annotation, statistical reporting, and custom web visualization tools.",
    industryChallenges: [
      "Cleaning heterogeneous raw datasets before analysis or modeling.",
      "Building reproducible annotation taxonomies and QA audits.",
      "Sharing findings interactively through custom web dashboards.",
    ],
    relevantServices: [
      { label: "Data Curation", href: "/services/data-curation" },
      { label: "Text Annotation", href: "/services/text-annotation" },
      { label: "Data Analytics", href: "/services/data-analytics" },
      { label: "Dashboard Development", href: "/services/dashboard-development" },
    ],
  },
];

export function getSolutionBySlug(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug);
}

export function getIndustryBySlug(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
