export const SITE_CONFIG = {
  name: "NEURAGEN",
  legalName: "NeuraGen",
  tagline: "Intelligence. Engineering. Creative Experiences.",
  altTagline: "Where Technology Meets Possibility.",
  description:
    "NeuraGen is an independent, remotely operated technology, AI, data, software engineering, business intelligence, and creative sound studio based in India, helping businesses worldwide build digital products and experiences.",
  location: "India (Remotely Operated Worldwide)",
  country: "India",
  operatingModel:
    "100% remotely operated digital studio based in India, collaborating with global teams across time zones.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.neuragen.in",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@neuragen.in",
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.com/neuragen/discovery",
  founder: {
    name: "Kamran Bashir",
    role: "Founder & Multidisciplinary Lead",
    linkedin: "https://www.linkedin.com/in/kamran-raja99/",
  },
  social: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kamran-raja99/",
    },
  ],
  keywords: [
    "Technology solutions company",
    "AI development services",
    "Digital solutions studio",
    "Software development company",
    "Creative technology services",
    "Data annotation services",
    "Business intelligence services",
    "Game audio services",
  ],
};

export interface NavDivisionItem {
  id: string;
  title: string;
  shortDesc: string;
  href: string;
  iconName:
    | "BrainCircuit"
    | "ScanEye"
    | "Code2"
    | "Layers"
    | "BarChart3"
    | "AudioWaveform";
  featuredLinks: { label: string; href: string }[];
}

export const SERVICE_DIVISIONS: NavDivisionItem[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    shortDesc:
      "Custom AI applications, workflow automation, agents, and advisory.",
    href: "/services/ai-development",
    iconName: "BrainCircuit",
    featuredLinks: [
      { label: "AI Development", href: "/services/ai-development" },
      { label: "AI Workflow Automation", href: "/services/ai-automation" },
      { label: "AI Integration", href: "/services/ai-integration" },
      { label: "AI Agents", href: "/services/ai-agents" },
      { label: "AI Consulting", href: "/services/ai-consulting" },
      { label: "AI Training & Workshops", href: "/services/ai-training" },
    ],
  },
  {
    id: "data-cv",
    title: "Data & Computer Vision",
    shortDesc:
      "Structured annotation, labeling, dataset curation, and quality checks.",
    href: "/services/data-annotation",
    iconName: "ScanEye",
    featuredLinks: [
      { label: "Data Annotation", href: "/services/data-annotation" },
      { label: "Data Labeling", href: "/services/data-labeling" },
      { label: "Data Curation", href: "/services/data-curation" },
      { label: "Computer Vision", href: "/services/computer-vision" },
      { label: "Image Annotation", href: "/services/image-annotation" },
      { label: "Video Annotation", href: "/services/video-annotation" },
      { label: "Text Annotation", href: "/services/text-annotation" },
      { label: "Data Quality Assurance", href: "/services/data-quality-assurance" },
    ],
  },
  {
    id: "web-software",
    title: "Web & Software Development",
    shortDesc:
      "Modern websites, SaaS platforms, custom tools, and API integrations.",
    href: "/services/web-development",
    iconName: "Code2",
    featuredLinks: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "SaaS Development", href: "/services/saas-development" },
      {
        label: "Custom Software",
        href: "/services/custom-software-development",
      },
      { label: "API Integration", href: "/services/api-integration" },
    ],
  },
  {
    id: "ui-ux",
    title: "UI/UX & Product Design",
    shortDesc:
      "UX research, interface systems, prototypes, and digital product design.",
    href: "/services/ui-ux-design",
    iconName: "Layers",
    featuredLinks: [
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Product Design", href: "/services/product-design" },
    ],
  },
  {
    id: "bi-analytics",
    title: "Business Intelligence",
    shortDesc:
      "Interactive dashboards, KPI frameworks, and reporting automation.",
    href: "/services/business-intelligence",
    iconName: "BarChart3",
    featuredLinks: [
      {
        label: "Business Intelligence",
        href: "/services/business-intelligence",
      },
      { label: "Data Analytics", href: "/services/data-analytics" },
      { label: "Dashboard Development", href: "/services/dashboard-development" },
    ],
  },
  {
    id: "sound-audio",
    title: "Sound & Interactive Audio",
    shortDesc:
      "Game audio, UI sound design, AI audio feedback, and sonic branding.",
    href: "/services/game-audio",
    iconName: "AudioWaveform",
    featuredLinks: [
      { label: "Game Audio", href: "/services/game-audio" },
      { label: "UI/UX Sound Design", href: "/services/ui-ux-sound-design" },
      {
        label: "AI & Tech Sound Design",
        href: "/services/ai-technology-sound-design",
      },
      { label: "Audio Implementation", href: "/services/audio-implementation" },
      { label: "Sonic Branding", href: "/services/sonic-branding" },
    ],
  },
];

export const SOLUTION_NAV_ITEMS = [
  {
    title: "For AI Startups",
    desc: "AI engineering, training data, workflows & product audio.",
    href: "/solutions/ai-startups",
  },
  {
    title: "For SaaS Companies",
    desc: "Full-stack platforms, AI features, dashboards & UI/UX.",
    href: "/solutions/saas-companies",
  },
  {
    title: "For Game Studios",
    desc: "Interactive game audio, Wwise/FMOD & engine integration.",
    href: "/solutions/game-studios",
  },
  {
    title: "For Computer Vision Teams",
    desc: "Image/video annotation, curation & QA workflows.",
    href: "/solutions/computer-vision-companies",
  },
  {
    title: "For Enterprises",
    desc: "Automation, BI analytics, consulting & custom software.",
    href: "/solutions/enterprises",
  },
  {
    title: "For Creative Agencies",
    desc: "Web engineering, sonic branding & technical execution.",
    href: "/solutions/creative-agencies",
  },
];
