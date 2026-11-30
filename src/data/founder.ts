export interface SkillMapping {
  tier: "A" | "B" | "C";
  tierLabel: string;
  capability: string;
  businessProblem: string;
  serviceOffered: string;
  serviceHref: string;
  deliverables: string[];
  targetIndustries: string[];
}

export const FOUNDER_PROFILE = {
  name: "Kamran Bashir",
  title: "Founder & Multidisciplinary Lead — NeuraGen",
  linkedinUrl: "https://www.linkedin.com/in/kamran-raja99/",
  summary:
    "Kamran Bashir founded NeuraGen to bridge disciplines that are usually siloed: artificial intelligence, structured data preparation, web and software engineering, analytical business intelligence, and interactive sound design.",
  verifiedNotice:
    "In alignment with NeuraGen's strict transparency standard, this profile does not fabricate unverified employers, academic degrees, awards, or third-party certifications. Verified LinkedIn PDF export entries can be populated directly in src/data/founder.ts.",
  linkedinFields: {
    employmentHistoryStatus:
      "Available via verified LinkedIn profile (linkedin.com/in/kamran-raja99/) — ready for direct PDF export sync without synthetic filler.",
    educationStatus:
      "Pending verified LinkedIn export attachment — intentionally kept accurate and uninflated.",
    certificationsStatus:
      "No unverified certifications listed; only documented credentials are published.",
  },
  coreDisciplines: [
    {
      area: "Technology, AI & Software",
      items: [
        "AI Application Architecture & LLM Workflows",
        "Next.js, React, TypeScript & Modern Web Systems",
        "API Integration & Workflow Automation",
        "UI/UX Product & Interface Design",
      ],
    },
    {
      area: "Data & Analytical Systems",
      items: [
        "Data Annotation, Labeling & Quality Workflows",
        "Dataset Curation & Schema Normalization",
        "Business Intelligence & KPI Dashboards",
        "Exploratory Data Analysis & Reporting",
      ],
    },
    {
      area: "Creative & Interactive Audio",
      items: [
        "Game Audio & Interactive Sound Design",
        "UI/UX & AI Product Sound Identities",
        "Sonic Branding, Scoring & Mastering",
        "Engine & Middleware Audio Pipelines",
      ],
    },
  ],
  skillsToServicesMap: [
    {
      tier: "A",
      tierLabel: "Demonstrated Core Studio Capability",
      capability: "Full-Stack Web, UI/UX & Interactive Product Engineering",
      businessProblem:
        "Businesses struggle with slow, fragmented web products that fail to communicate complex offerings or convert B2B buyers.",
      serviceOffered: "Web, SaaS & UI/UX Product Design",
      serviceHref: "/services/web-development",
      deliverables: [
        "Production Next.js & TypeScript websites",
        "SaaS interfaces & design systems",
        "Accessible responsive frontends & APIs",
      ],
      targetIndustries: ["Software & SaaS", "AI Startups", "Creative Agencies"],
    },
    {
      tier: "A",
      tierLabel: "Demonstrated Core Studio Capability",
      capability: "AI Integration, Workflow Automation & Copilot Architecture",
      businessProblem:
        "Teams need practical AI integrations grounded in real documents and safe guardrails rather than fragile demos.",
      serviceOffered: "AI Development, Automation & Agents",
      serviceHref: "/services/ai-development",
      deliverables: [
        "Grounded LLM applications & API gateways",
        "Automated document extraction workflows",
        "Human-reviewed agent pipelines",
      ],
      targetIndustries: ["AI Startups", "Software & SaaS", "Enterprises"],
    },
    {
      tier: "A",
      tierLabel: "Demonstrated Core Studio Capability",
      capability: "Sound Design, Audio Synthesis & Interactive Sonic Craft",
      businessProblem:
        "Games, apps, and AI tools feel lifeless or generic when relying on mismatched stock sound libraries.",
      serviceOffered: "Game Audio, UI Sound & Sonic Branding",
      serviceHref: "/services/game-audio",
      deliverables: [
        "Bespoke gameplay & UI sound libraries",
        "AI assistant audio identities & sonic logos",
        "Wwise, FMOD, Unity & Unreal audio integration",
      ],
      targetIndustries: ["Game Studios", "AI Startups", "Creative Agencies"],
    },
    {
      tier: "B",
      tierLabel: "Related Service Supported by Studio Experience",
      capability: "Structured Data Preparation, Annotation & BI Dashboards",
      businessProblem:
        "ML teams and executives lose momentum on messy raw datasets and disconnected manual spreadsheet reporting.",
      serviceOffered: "Data Annotation, Curation & Business Intelligence",
      serviceHref: "/services/data-annotation",
      deliverables: [
        "Calibrated image, video, text & audio annotation",
        "Deduplicated datasets & QA audit reports",
        "Interactive KPI & operational dashboards",
      ],
      targetIndustries: ["Computer Vision Companies", "Fintech", "E-commerce"],
    },
    {
      tier: "C",
      tierLabel: "Scoped Collaboratively / Specialist Validation",
      capability: "Regulated-Domain Systems & Large-Scale Enterprise Rollouts",
      businessProblem:
        "Organizations in heavily regulated domains require formal compliance governance and domain sign-off alongside technical delivery.",
      serviceOffered: "AI Consulting & Custom Software Scoping",
      serviceHref: "/services/ai-consulting",
      deliverables: [
        "Technical feasibility & readiness audits",
        "Scoped pilot architectures with client compliance teams",
      ],
      targetIndustries: ["Healthcare Technology", "Financial Technology"],
    },
  ] as SkillMapping[],
};
