import { ServiceDetail } from "./service-types";

export const SERVICES_PART_2: ServiceDetail[] = [
  // ================= DIVISION 3: WEB & SOFTWARE DEVELOPMENT =================
  {
    slug: "web-development",
    title: "Web Development",
    divisionId: "web-software",
    divisionName: "Web & Software Development",
    divisionHref: "/services/web-development",
    isDivisionLanding: true,
    eyebrow: "DIVISION 03 — WEB & SOFTWARE DEVELOPMENT",
    heroHeadline: "Digital Products Built for Real-World Growth.",
    heroSubheadline:
      "Modern websites, custom web applications, and scalable software solutions engineered around your business goals.",
    seoTitle: "Website & Web Application Development Services | NeuraGen",
    seoDescription:
      "Corporate websites, SaaS platforms, custom software, frontend architecture, and API integrations engineered by NeuraGen.",
    keywords: [
      "Website development services",
      "Web application development",
      "Corporate websites",
      "SaaS development",
      "Custom software development",
    ],
    businessProblem: {
      heading: "Slow, templated websites erode credibility and stall conversions.",
      summary:
        "Modern B2B buyers evaluate technical competence within seconds of landing on your site. Generic templates, sluggish performance, and disconnected forms cost qualified leads.",
      painPoints: [
        "Generic templates that fail to differentiate complex technical products.",
        "Poor Core Web Vitals, accessibility gaps, and weak search architecture.",
        "Hard-to-maintain frontends that slow down product marketing updates.",
      ],
    },
    deliverablesHeading: "Web & Software Deliverables",
    deliverables: [
      { title: "Corporate & Studio Websites", description: "High-craft, responsive multi-page sites built for brand authority and SEO." },
      { title: "SaaS Platforms & MVPs", description: "Subscription workflows, auth, dashboards, and multi-tenant architecture." },
      { title: "Custom Business Software", description: "Internal portals, operations tools, and workflow web applications." },
      { title: "Frontend Architecture", description: "Next.js, React, TypeScript, accessible components, and fluid motion." },
      { title: "Backend & API Development", description: "Secure server-side endpoints, database schemas, and third-party APIs." },
      { title: "Technical SEO & Performance", description: "Semantic markup, JSON-LD, fast initial loads, and clean metadata." },
    ],
    useCases: [
      { title: "B2B Flagship Marketing Platform", detail: "Convert technical decision-makers with clear product storytelling and inquiry funnels." },
      { title: "Client Portals & Web Apps", detail: "Deliver authenticated web workspaces connecting users with live data." },
    ],
    targetIndustrySlugs: ["software-saas", "artificial-intelligence", "advertising-media", "ecommerce"],
    process: [
      { phase: "Architecture", detail: "Define sitemap, conversion flows, data model, and performance targets." },
      { phase: "Design & Prototype", detail: "Craft responsive UI layouts and component states." },
      { phase: "Engineering", detail: "Build frontend, backend APIs, and CMS/database integrations." },
      { phase: "QA & Launch", detail: "Audit responsiveness, accessibility, SEO tags, and production deployment." },
    ],
    relatedWorkSlugs: ["nexus-saas-command", "aether-commerce-core"],
    faqs: [
      {
        question: "What technology stack do you use for modern web development?",
        answer:
          "We primarily build with Next.js, React, TypeScript, and Tailwind CSS backed by secure serverless or containerized APIs and PostgreSQL/Supabase.",
      },
      {
        question: "Do you handle technical SEO and responsive accessibility?",
        answer:
          "Yes. Semantic HTML, structured schema markup, keyboard navigation, and mobile breakpoints are built in from day one.",
      },
    ],
    ctaLabel: "Explore Development Services",
    contactServiceValue: "Web Development",
    interactiveModule: "product",
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    divisionId: "web-software",
    divisionName: "Web & Software Development",
    divisionHref: "/services/web-development",
    eyebrow: "DIVISION 03 — SAAS DEVELOPMENT",
    heroHeadline: "From SaaS Concept to Scalable Multi-User Product.",
    heroSubheadline:
      "Design and engineer SaaS MVPs, subscription systems, authentication, admin panels, and intuitive customer dashboards.",
    seoTitle: "SaaS Development & MVP Engineering | NeuraGen",
    seoDescription:
      "Full-stack SaaS platform development, subscription billing, user auth, dashboards, and admin panels by NeuraGen.",
    keywords: ["SaaS development", "SaaS MVP development", "SaaS platforms", "Multi-user applications"],
    businessProblem: {
      heading: "Over-engineering delays launch; under-engineering breaks at your first customers.",
      summary:
        "Founders and product teams need clean foundations—authentication, role permissions, billing hooks, and responsive dashboards—built without technical debt.",
      painPoints: [
        "Months spent wiring auth, roles, and billing before core product value ships.",
        "Clunky admin interfaces that slow down onboarding and support.",
      ],
    },
    deliverablesHeading: "SaaS Platform Deliverables",
    deliverables: [
      { title: "SaaS MVP Architecture", description: "Lean, production-ready core workflows built to validate and scale." },
      { title: "Auth & Role Permissions", description: "Secure multi-user workspaces, team invites, and session security." },
      { title: "Subscription & Billing Flows", description: "Plan tiers, upgrade paths, and webhook-driven entitlement checks." },
      { title: "Customer & Admin Dashboards", description: "Clean operational interfaces for users and internal product operators." },
    ],
    useCases: [
      { title: "AI-Powered SaaS Launch", detail: "Combine subscription product architecture with embedded AI capabilities." },
      { title: "Legacy Tool SaaS Transformation", detail: "Turn internal spreadsheets or scripts into a multi-tenant web product." },
    ],
    targetIndustrySlugs: ["software-saas", "artificial-intelligence", "fintech"],
    process: [
      { phase: "Product Scoping", detail: "Prioritize core MVP workflows and tenant data boundaries." },
      { phase: "UX & Data Model", detail: "Design schemas, permissions, and dashboard views." },
      { phase: "Full-Stack Build", detail: "Ship iterative milestones with testable preview environments." },
      { phase: "Production Release", detail: "Configure monitoring, backups, and deployment pipelines." },
    ],
    relatedWorkSlugs: ["nexus-saas-command"],
    faqs: [
      {
        question: "Can you integrate AI features or analytics dashboards into our SaaS?",
        answer:
          "Yes. Our multidisciplinary structure lets us build the SaaS core, AI workflows, UI/UX, and BI analytics under one roof.",
      },
    ],
    ctaLabel: "Build Your SaaS Product",
    contactServiceValue: "SaaS Development",
    interactiveModule: "product",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    divisionId: "web-software",
    divisionName: "Web & Software Development",
    divisionHref: "/services/web-development",
    eyebrow: "DIVISION 03 — CUSTOM SOFTWARE DEVELOPMENT",
    heroHeadline: "Software Tailored to How Your Business Actually Works.",
    heroSubheadline:
      "Replace brittle spreadsheets and disconnected tools with custom operational software, internal portals, and modernized platforms.",
    seoTitle: "Custom Software Development & Internal Tools | NeuraGen",
    seoDescription:
      "Business management software, internal tools, workflow platforms, and application modernization engineered by NeuraGen.",
    keywords: ["Custom software development", "Internal business tools", "Workflow applications", "Application modernization"],
    businessProblem: {
      heading: "Off-the-shelf software forces teams into awkward workarounds.",
      summary:
        "When teams glue together five SaaS subscriptions and manual spreadsheets, errors multiply and visibility vanishes.",
      painPoints: [
        "Critical operational workflows living inside fragile multi-tab spreadsheets.",
        "Outdated internal portals that slow down staff and resist new integrations.",
      ],
    },
    deliverablesHeading: "Custom Software Deliverables",
    deliverables: [
      { title: "Internal Operations Portals", description: "Unified interfaces for approvals, inventory, fulfillment, or service delivery." },
      { title: "Workflow Applications", description: "Role-specific interfaces aligned to exact operational steps." },
      { title: "Application Modernization", description: "Refactor slow or brittle legacy interfaces onto modern maintainable stacks." },
      { title: "Database & Reporting Backends", description: "Structured relational schemas replacing scattered spreadsheets." },
    ],
    useCases: [
      { title: "Operations Command Center", detail: "Consolidate order tracking, QA steps, and reporting in one tool." },
      { title: "Client Collaboration Portal", detail: "Give external partners secure visibility into deliverables and status." },
    ],
    targetIndustrySlugs: ["software-saas", "ecommerce", "fintech", "healthcare-technology"],
    process: [
      { phase: "Workflow Shadowing", detail: "Map current manual steps and data bottlenecks." },
      { phase: "System Design", detail: "Architect clean relational models and user roles." },
      { phase: "Iterative Build", detail: "Deliver working modules tested directly by operators." },
      { phase: "Rollout", detail: "Migrate data safely and train staff on new workflows." },
    ],
    relatedWorkSlugs: ["nexus-saas-command", "aether-commerce-core"],
    faqs: [
      {
        question: "Do we retain ownership of custom software source code?",
        answer: "Yes. Custom client engagements deliver full agreed source code and documentation to your organization.",
      },
    ],
    ctaLabel: "Scope Custom Software",
    contactServiceValue: "Custom Software",
    interactiveModule: "product",
  },
  {
    slug: "api-integration",
    title: "API & Backend Integration",
    divisionId: "web-software",
    divisionName: "Web & Software Development",
    divisionHref: "/services/web-development",
    eyebrow: "DIVISION 03 — API & BACKEND INTEGRATION",
    heroHeadline: "Connect Systems Cleanly Without Fragile Glue Code.",
    heroSubheadline:
      "Design resilient backend architectures, REST/GraphQL integrations, authentication flows, and synchronized third-party pipelines.",
    seoTitle: "API Integration & Backend Architecture Services | NeuraGen",
    seoDescription:
      "Backend architecture, third-party API integrations, webhooks, database pipelines, and authentication systems by NeuraGen.",
    keywords: ["API integration", "Backend architecture", "Database-driven applications", "Third-party integrations"],
    businessProblem: {
      heading: "Disconnected tools create duplicate records and silent sync failures.",
      summary:
        "Modern businesses rely on payment gateways, CRMs, AI APIs, analytics, and storage services that must stay reliably synchronized.",
      painPoints: [
        "Silent webhook drops or rate-limit crashes during traffic spikes.",
        "Inconsistent data formats across third-party platforms.",
      ],
    },
    deliverablesHeading: "Backend & API Deliverables",
    deliverables: [
      { title: "Custom API Design", description: "Well-typed REST and server-side endpoints with clear validation." },
      { title: "Third-Party Integrations", description: "Resilient connectors for payments, CRMs, AI models, and cloud storage." },
      { title: "Webhook & Event Pipelines", description: "Signature verification, idempotency, retries, and structured error logs." },
      { title: "Authentication & Security", description: "Token management, RBAC, and zero secret exposure in frontend bundles." },
    ],
    useCases: [
      { title: "CRM & Billing Sync", detail: "Keep customer subscriptions, invoices, and operational status synchronized." },
      { title: "Unified Data Gateway", detail: "Aggregate multiple external feeds behind one clean internal API." },
    ],
    targetIndustrySlugs: ["software-saas", "fintech", "ecommerce"],
    process: [
      { phase: "Contract Mapping", detail: "Audit API docs, rate limits, auth methods, and data schemas." },
      { phase: "Gateway Build", detail: "Implement validated adapters, retries, and logging." },
      { phase: "Failure Testing", detail: "Test timeouts, malformed payloads, and edge-case responses." },
      { phase: "Deployment", detail: "Ship with environment-variable secret management." },
    ],
    relatedWorkSlugs: ["aether-commerce-core"],
    faqs: [
      {
        question: "How do you prevent duplicate processing on webhook retries?",
        answer: "We implement idempotency keys, signature verification, and transactional state updates.",
      },
    ],
    ctaLabel: "Discuss API Architecture",
    contactServiceValue: "Web Development",
    interactiveModule: "product",
  },

  // ================= DIVISION 4: UI/UX & DIGITAL PRODUCT DESIGN =================
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    divisionId: "ui-ux",
    divisionName: "UI/UX & Product Design",
    divisionHref: "/services/ui-ux-design",
    isDivisionLanding: true,
    eyebrow: "DIVISION 04 — UI/UX & DIGITAL PRODUCT DESIGN",
    heroHeadline: "Design Experiences People Understand.",
    heroSubheadline:
      "Thoughtful user research, information architecture, and modern interface design that make complex digital products intuitive and engaging.",
    seoTitle: "UI/UX Design & Interface Architecture | NeuraGen",
    seoDescription:
      "UX research, user journeys, wireframes, interface design, interactive prototypes, and design systems by NeuraGen.",
    keywords: [
      "UI/UX design",
      "UX research",
      "SaaS dashboard design",
      "Design systems",
      "Interface design",
    ],
    businessProblem: {
      heading: "Powerful technology fails when users cannot navigate it effortlessly.",
      summary:
        "Complex AI, SaaS, and analytics tools often overwhelm users with cluttered screens, unclear hierarchy, and inconsistent interactions.",
      painPoints: [
        "High onboarding drop-off due to confusing workflows and jargon-heavy screens.",
        "Inconsistent UI components slowing down frontend engineering.",
        "Interfaces that look good in screenshots but fail accessibility and responsiveness.",
      ],
    },
    deliverablesHeading: "UI/UX Design Deliverables",
    deliverables: [
      { title: "UX Research & Journey Mapping", description: "Clarify user goals, friction points, and end-to-end flows." },
      { title: "Wireframes & Information Architecture", description: "Structure navigation, layout priority, and multi-state screens early." },
      { title: "High-Fidelity Interface Design", description: "Refined visual systems for web apps, SaaS dashboards, and mobile experiences." },
      { title: "Interactive Prototypes", description: "Clickable flows to validate usability before committing engineering hours." },
      { title: "Scalable Design Systems", description: "Tokens, typography scales, accessible components, and usage specs." },
      { title: "Developer Handoff", description: "Clean specifications, edge states, and responsive breakpoints." },
    ],
    useCases: [
      { title: "Complex SaaS Redesign", detail: "Simplify dense multi-panel workflows into clear, guided interfaces." },
      { title: "AI Product Interface Design", detail: "Design transparent citation, prompt, and review patterns users trust." },
    ],
    targetIndustrySlugs: ["software-saas", "artificial-intelligence", "fintech", "ecommerce"],
    process: [
      { phase: "Research & Audit", detail: "Understand user personas, tasks, and existing usability bottlenecks." },
      { phase: "Structure & Wireframes", detail: "Map user flows and low-fidelity screen hierarchies." },
      { phase: "Visual System & UI", detail: "Craft high-contrast, accessible, modern interfaces." },
      { phase: "Prototype & Handoff", detail: "Validate interactions and prepare engineering specs." },
    ],
    relatedWorkSlugs: ["orbital-design-system", "nexus-saas-command"],
    faqs: [
      {
        question: "Can NeuraGen both design the UI/UX and build the frontend code?",
        answer:
          "Yes. Because our design and engineering workflows operate together, design tokens and interaction details translate directly into production code.",
      },
      {
        question: "Do you design accessible interfaces?",
        answer: "Yes, targeting WCAG 2.2 AA contrast, clear focus states, and logical reading order.",
      },
    ],
    ctaLabel: "Start a UI/UX Engagement",
    contactServiceValue: "UI/UX Design",
    interactiveModule: "uiux",
  },
  {
    slug: "product-design",
    title: "Digital Product Design",
    divisionId: "ui-ux",
    divisionName: "UI/UX & Product Design",
    divisionHref: "/services/ui-ux-design",
    eyebrow: "DIVISION 04 — DIGITAL PRODUCT DESIGN",
    heroHeadline: "Shape Digital Products From Early Concept to Design System.",
    heroSubheadline:
      "End-to-end product strategy, user flows, prototyping, SaaS interface architecture, and cohesive design systems built to scale.",
    seoTitle: "Digital Product Design & Design Systems | NeuraGen",
    seoDescription:
      "Product strategy, UX research, prototyping, design systems, and SaaS product design services from NeuraGen.",
    keywords: ["Product design", "Digital product design", "Design systems", "Interactive prototypes"],
    businessProblem: {
      heading: "Shipping features without cohesive product thinking creates fragmented UX.",
      summary:
        "Growing products accumulate bolted-on screens that confuse users and double engineering maintenance.",
      painPoints: [
        "Feature bloat obscuring the core value proposition.",
        "No shared component library across web, dashboard, and mobile surfaces.",
      ],
    },
    deliverablesHeading: "Product Design Deliverables",
    deliverables: [
      { title: "Product Architecture & Flows", description: "Align business objectives with intuitive user journeys." },
      { title: "Design Philosophy & Visual Direction", description: "Establish a distinctive, memorable aesthetic across every screen." },
      { title: "Component & Token Libraries", description: "Reusable UI primitives covering light/dark contrast and interaction states." },
      { title: "Usability & Handoff Reviews", description: "Ensure implemented builds match interaction intent cleanly." },
    ],
    useCases: [
      { title: "0-to-1 Product Definition", detail: "Turn a raw concept into a validated, clickable product blueprint." },
      { title: "Multi-Product Design Unification", detail: "Unify disparate tools under one cohesive design language." },
    ],
    targetIndustrySlugs: ["software-saas", "artificial-intelligence", "education-technology"],
    process: [
      { phase: "Product Discovery", detail: "Define target users, core jobs-to-be-done, and success signals." },
      { phase: "Flow Architecture", detail: "Structure onboarding, core loops, and edge cases." },
      { phase: "Design System", detail: "Build tokens, typography, and modular interface components." },
      { phase: "Validation & Handoff", detail: "Test interactive prototypes and support dev implementation." },
    ],
    relatedWorkSlugs: ["orbital-design-system"],
    faqs: [
      {
        question: "How is Product Design different from UI/UX Design here?",
        answer:
          "Product Design emphasizes end-to-end product strategy, onboarding architecture, and multi-release design systems alongside interface craft.",
      },
    ],
    ctaLabel: "Discuss Product Design",
    contactServiceValue: "UI/UX Design",
    interactiveModule: "uiux",
  },

  // ================= DIVISION 5: BUSINESS INTELLIGENCE & DATA ANALYTICS =================
  {
    slug: "business-intelligence",
    title: "Business Intelligence",
    divisionId: "bi-analytics",
    divisionName: "Business Intelligence",
    divisionHref: "/services/business-intelligence",
    isDivisionLanding: true,
    eyebrow: "DIVISION 05 — BUSINESS INTELLIGENCE & DATA ANALYTICS",
    heroHeadline: "Turn Business Data Into Better Decisions.",
    heroSubheadline:
      "Transform complex operational information into clear dashboards, structured KPIs, automated reporting, and actionable business intelligence.",
    seoTitle: "Business Intelligence & Data Analytics Services | NeuraGen",
    seoDescription:
      "Business intelligence, KPI dashboards, data analytics, reporting automation, and interactive data visualization by NeuraGen.",
    keywords: [
      "Business intelligence services",
      "Data analytics services",
      "Business dashboards",
      "Reporting automation",
      "Data visualization",
    ],
    businessProblem: {
      heading: "Data trapped in disconnected spreadsheets delays leadership decisions.",
      summary:
        "Organizations collect rich operational, sales, and product data yet still spend days manually assembling weekly reports that are outdated by the time they arrive.",
      painPoints: [
        "Conflicting metric definitions across finance, sales, and product teams.",
        "Manual CSV exports and error-prone spreadsheet consolidations every week.",
        "Charts that display raw numbers without context, trends, or decision clarity.",
      ],
    },
    deliverablesHeading: "Business Intelligence Capabilities",
    deliverables: [
      { title: "KPI & Executive Dashboards", description: "Clear, real-time views of revenue, retention, operations, and performance." },
      { title: "Data Cleaning & Consolidation", description: "Normalize multi-source tables into reliable analytical models." },
      { title: "Reporting Automation", description: "Scheduled reporting workflows eliminating repetitive spreadsheet assembly." },
      { title: "Interactive Data Visualization", description: "Filterable web charts, cohort views, and comparative trend breakdowns." },
      { title: "Operational & Financial Analytics", description: "Unit economics, margin drivers, throughput, and bottleneck tracking." },
      { title: "Embedded Product Analytics", description: "Customer-facing analytics dashboards built directly into SaaS apps." },
    ],
    useCases: [
      { title: "Executive Command Dashboard", detail: "Unify sales, marketing, and operational KPIs in a single interactive portal." },
      { title: "Automated Weekly Reporting", detail: "Replace manual spreadsheet stitching with automated validated pipelines." },
    ],
    targetIndustrySlugs: ["fintech", "ecommerce", "software-saas", "research-data-science"],
    process: [
      { phase: "Metric Alignment", detail: "Define canonical KPIs, formulas, and decision questions." },
      { phase: "Data Modeling", detail: "Clean, join, and normalize source data pipelines." },
      { phase: "Dashboard Design", detail: "Design intuitive visual hierarchy and interactive filters." },
      { phase: "Automation & QA", detail: "Validate calculations against source records and automate updates." },
    ],
    relatedWorkSlugs: ["meridian-bi-telemetry", "nexus-saas-command"],
    faqs: [
      {
        question: "Do you build custom web-based dashboards or work with BI platforms?",
        answer:
          "Both. We build custom interactive React/Next.js dashboards for SaaS and internal portals, as well as structured analytical models for dedicated BI tools.",
      },
      {
        question: "Can you clean and unify messy historical spreadsheets first?",
        answer: "Yes. Data cleaning, deduplication, and schema normalization are core parts of our BI engagements.",
      },
    ],
    ctaLabel: "Discuss Your BI Needs",
    contactServiceValue: "Business Intelligence",
    interactiveModule: "bi",
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    divisionId: "bi-analytics",
    divisionName: "Business Intelligence",
    divisionHref: "/services/business-intelligence",
    eyebrow: "DIVISION 05 — DATA ANALYTICS",
    heroHeadline: "Structured Analysis That Surfaces What Actually Matters.",
    heroSubheadline:
      "Exploratory data analysis, transformation, statistical evaluation, and clear narrative reporting grounded in your real operational records.",
    seoTitle: "Data Analytics & Exploratory Analysis Services | NeuraGen",
    seoDescription:
      "Data cleaning, transformation, exploratory and statistical analysis, and visual reporting services by NeuraGen.",
    keywords: ["Data analytics services", "Exploratory analysis", "Data transformation", "Performance monitoring"],
    businessProblem: {
      heading: "Raw metrics rarely explain why performance shifted.",
      summary:
        "Teams see headline numbers move without understanding underlying drivers, cohort behavior, or data anomalies.",
      painPoints: [
        "Noisy or incomplete datasets masking true operational patterns.",
        "Lack of structured cohort, funnel, or comparative analysis.",
      ],
    },
    deliverablesHeading: "Data Analytics Deliverables",
    deliverables: [
      { title: "Data Cleaning & Transformation", description: "Standardize timestamps, currencies, categories, and missing values." },
      { title: "Exploratory & Cohort Analysis", description: "Uncover retention, segmentation, and conversion patterns." },
      { title: "Statistical Analysis", description: "Hypothesis checks, variance analysis, and correlation modeling where appropriate." },
      { title: "Executive Insight Briefs", description: "Plain-language findings paired with reproducible visual charts." },
    ],
    useCases: [
      { title: "Customer Retention Deep Dive", detail: "Identify where and why user cohorts drop off over time." },
      { title: "Operational Bottleneck Audit", detail: "Measure cycle times and variance across fulfillment or support stages." },
    ],
    targetIndustrySlugs: ["ecommerce", "fintech", "research-data-science", "software-saas"],
    process: [
      { phase: "Data Ingestion", detail: "Audit completeness, outliers, and schema integrity." },
      { phase: "Preparation", detail: "Clean and transform datasets reproducibly." },
      { phase: "Analysis", detail: "Test hypotheses across segments and time windows." },
      { phase: "Presentation", detail: "Deliver clear charts, findings, and recommended actions." },
    ],
    relatedWorkSlugs: ["meridian-bi-telemetry"],
    faqs: [
      {
        question: "What data formats can we share for an analytics engagement?",
        answer: "Databases, CSV/Parquet exports, warehouse tables, or API endpoints.",
      },
    ],
    ctaLabel: "Request Data Analysis",
    contactServiceValue: "Data Analytics",
    interactiveModule: "bi",
  },
  {
    slug: "dashboard-development",
    title: "Dashboard Development",
    divisionId: "bi-analytics",
    divisionName: "Business Intelligence",
    divisionHref: "/services/business-intelligence",
    eyebrow: "DIVISION 05 — DASHBOARD DEVELOPMENT",
    heroHeadline: "Interactive Dashboards Engineered for Clarity and Speed.",
    heroSubheadline:
      "Custom executive, operational, sales, financial, and customer-facing dashboards designed with crisp visual hierarchy.",
    seoTitle: "Custom Dashboard Development Services | NeuraGen",
    seoDescription:
      "Executive, KPI, sales, financial, and operational dashboard development engineered for clarity and speed by NeuraGen.",
    keywords: ["Dashboard development", "KPI dashboards", "Executive dashboards", "Sales dashboards"],
    businessProblem: {
      heading: "Overcrowded dashboards bury critical signals in visual noise.",
      summary:
        "Good dashboards answer questions in seconds—combining clean UI/UX craft with accurate backend aggregations.",
      painPoints: [
        "Slow-loading charts that time out on larger date ranges.",
        "Cluttered widgets with no clear narrative or drill-down.",
      ],
    },
    deliverablesHeading: "Dashboard Deliverables",
    deliverables: [
      { title: "Executive & KPI Dashboards", description: "High-level health indicators with clean drill-down filters." },
      { title: "Sales & Revenue Dashboards", description: "Pipeline velocity, conversion stages, and period-over-period views." },
      { title: "Operational & Financial Views", description: "Cost tracking, resource utilization, and anomaly highlights." },
      { title: "Responsive Interactive UI", description: "Accessible charts, CSV exports, and role-based access." },
    ],
    useCases: [
      { title: "SaaS In-App Analytics", detail: "Provide your subscribers with crisp usage and ROI reporting." },
      { title: "Internal Operations Cockpit", detail: "Monitor daily KPIs across teams without manual exports." },
    ],
    targetIndustrySlugs: ["software-saas", "fintech", "ecommerce"],
    process: [
      { phase: "Requirement Spec", detail: "Define user roles, views, filters, and export needs." },
      { phase: "Wireframe & UI", detail: "Design clean information hierarchy and chart types." },
      { phase: "Build & Connect", detail: "Wire fast backend aggregations and responsive UI charts." },
      { phase: "Verify", detail: "Cross-check displayed figures against source ground truth." },
    ],
    relatedWorkSlugs: ["meridian-bi-telemetry"],
    faqs: [
      {
        question: "Can dashboards be embedded directly inside our existing web application?",
        answer: "Yes. We build modular React/TypeScript dashboard views that match your design system.",
      },
    ],
    ctaLabel: "Build Your Dashboard",
    contactServiceValue: "Dashboard Development",
    interactiveModule: "bi",
  },

  // ================= DIVISION 6: SOUND DESIGN & INTERACTIVE AUDIO =================
  {
    slug: "game-audio",
    title: "Game Audio & Sound Design",
    divisionId: "sound-audio",
    divisionName: "Sound & Interactive Audio",
    divisionHref: "/services/game-audio",
    isDivisionLanding: true,
    eyebrow: "DIVISION 06 — SOUND DESIGN & INTERACTIVE AUDIO",
    heroHeadline: "Make Digital Experiences Feel Alive.",
    heroSubheadline:
      "Custom sound design, interactive audio systems, UI soundscapes, AI product audio, and sonic branding crafted for games and modern technology.",
    seoTitle: "Game Audio & Interactive Sound Design Services | NeuraGen",
    seoDescription:
      "Game sound effects, adaptive music, Wwise/FMOD implementation, UI sound design, AI audio feedback, and sonic branding by NeuraGen.",
    keywords: [
      "Game audio services",
      "Game sound design",
      "UI sound design",
      "Wwise implementation",
      "FMOD integration",
      "Sonic branding",
    ],
    businessProblem: {
      heading: "Stock sound libraries make interactive worlds and products feel generic.",
      summary:
        "Great visuals and code only achieve half the immersion. Cohesive, tactile sound design communicates responsiveness, emotional weight, and unmistakable brand identity.",
      painPoints: [
        "Mismatched stock effects that clash tonally across gameplay or UI states.",
        "Static audio loops that feel repetitive instead of reacting dynamically to player actions.",
        "Missing technical bridge between sound design and game engines like Unity or Unreal.",
      ],
    },
    deliverablesHeading: "Sound & Interactive Audio Capabilities",
    deliverables: [
      { title: "Gameplay, Combat & Foley SFX", description: "Original weapon, movement, creature, environmental, and impact layers." },
      { title: "Adaptive Music & Ambience", description: "Interactive stems, dynamic transitions, and atmospheric soundscapes." },
      { title: "UI/UX & App Sound Design", description: "Tactile micro-interactions, notifications, alerts, and feedback cues." },
      { title: "AI & Tech Product Audio", description: "Voice assistant chimes, thinking states, and futuristic hardware cues." },
      { title: "Middleware & Engine Integration", description: "Wwise, FMOD, Unity, and Unreal Engine event wiring and spatialization." },
      { title: "Sonic Branding & Scoring", description: "Sonic logos, startup sounds, cinematic scoring, mixing, and mastering." },
    ],
    useCases: [
      { title: "Indie & AA Game Production", detail: "Deliver cohesive SFX libraries plus Wwise/FMOD adaptive integration." },
      { title: "AI & SaaS Product Tactility", detail: "Give voice assistants, hardware, and web apps a calm, recognizable sound identity." },
    ],
    targetIndustrySlugs: ["gaming", "artificial-intelligence", "software-saas", "advertising-media"],
    process: [
      { phase: "Sonic Direction", detail: "Establish tonal palette, references, and technical asset specs." },
      { phase: "Synthesis & Foley", detail: "Design bespoke layered assets tailored to visual pacing." },
      { phase: "Variation & Mastering", detail: "Deliver clean randomized variations, loops, and loudness specs." },
      { phase: "Engine Implementation", detail: "Wire events, RTPC parameters, and spatial mixes in Wwise/FMOD/engines." },
    ],
    relatedWorkSlugs: ["echoes-interactive-audio", "synthvoice-sonic-identity"],
    faqs: [
      {
        question: "Do you provide both asset creation and engine implementation?",
        answer:
          "Yes. We deliver mastered WAV libraries as well as Wwise, FMOD, Unity, and Unreal Engine event integration.",
      },
      {
        question: "Are all sound demonstrations on this site original?",
        answer:
          "Yes. Our Interactive Audio Laboratory synthesizes original audio demonstrations in real time using the Web Audio API so you can audition textures directly.",
      },
    ],
    ctaLabel: "Start Your Game Audio Project",
    contactServiceValue: "Game Audio",
    interactiveModule: "audio",
  },
  {
    slug: "ui-ux-sound-design",
    title: "UI/UX Sound Design",
    divisionId: "sound-audio",
    divisionName: "Sound & Interactive Audio",
    divisionHref: "/services/game-audio",
    eyebrow: "DIVISION 06 — UI/UX & APPLICATION SOUND DESIGN",
    heroHeadline: "Subtle Sonic Feedback That Makes Interfaces Feel Tactile.",
    heroSubheadline:
      "Precision button clicks, calm notifications, loading textures, and cohesive sound identities for web, mobile, and hardware apps.",
    seoTitle: "UI/UX & Application Sound Design | NeuraGen",
    seoDescription:
      "Custom UI sound effects, notification chimes, micro-interaction audio, and application sound identities by NeuraGen.",
    keywords: ["UI sound design", "Application sound effects", "Micro-interactions audio", "Notification sounds"],
    businessProblem: {
      heading: "Harsh default beeps irritate users; thoughtful audio builds delight.",
      summary:
        "Modern software interfaces benefit from subtle, non-fatiguing acoustic feedback that confirms actions cleanly without overwhelming users.",
      painPoints: [
        "Sharp, fatiguing notification tones that users immediately mute.",
        "Inconsistent audio volume and timbre across screens.",
      ],
    },
    deliverablesHeading: "UI Sound Design Deliverables",
    deliverables: [
      { title: "Micro-Interaction Cues", description: "Hover, press, toggle, drag, and confirmation textures." },
      { title: "Notifications & Alerts", description: "Distinct harmonic tiers for info, success, warning, and error states." },
      { title: "Transitions & Loading Audio", description: "Subtle ambient sweeps and completion resolves." },
      { title: "Web & Mobile Ready Formats", description: "Loudness-normalized WAV, WebM/Opus, and AAC packages." },
    ],
    useCases: [
      { title: "Fintech & Trading Apps", detail: "Crisp, trustworthy confirmation chimes for high-stakes actions." },
      { title: "Productivity & Messaging Tools", detail: "Calm notification hierarchies that respect user focus." },
    ],
    targetIndustrySlugs: ["software-saas", "fintech", "gaming"],
    process: [
      { phase: "Interaction Map", detail: "Catalog every interactive trigger and urgency tier." },
      { phase: "Timbre Palette", detail: "Craft organic, glass, or synthetic acoustic signatures." },
      { phase: "Prototype Testing", detail: "Audition cues directly inside interactive prototypes." },
      { phase: "Multi-Format Export", detail: "Deliver lightweight normalized assets ready for deployment." },
    ],
    relatedWorkSlugs: ["synthvoice-sonic-identity"],
    faqs: [
      {
        question: "How do you keep UI sounds from becoming annoying over repeated use?",
        answer:
          "We control high-frequency transients, design short decay envelopes, and provide subtle pitch/velocity variations.",
      },
    ],
    ctaLabel: "Design Your App Audio",
    contactServiceValue: "UI/UX Sound Design",
    interactiveModule: "audio",
  },
  {
    slug: "ai-technology-sound-design",
    title: "AI & Technology Sound Design",
    divisionId: "sound-audio",
    divisionName: "Sound & Interactive Audio",
    divisionHref: "/services/game-audio",
    eyebrow: "DIVISION 06 — AI & TECHNOLOGY SOUND DESIGN",
    heroHeadline: "Give Intelligent Systems a Recognizable Acoustic Presence.",
    heroSubheadline:
      "Bespoke assistant wake cues, thinking-state textures, voice interaction feedback, and smart-device sound identities.",
    seoTitle: "AI & Technology Product Sound Design | NeuraGen",
    seoDescription:
      "AI assistant sound identities, voice interaction feedback, synthetic SFX, and smart device audio by NeuraGen.",
    keywords: ["AI sound design", "AI assistant sound identity", "Voice interaction feedback", "Smart device audio"],
    businessProblem: {
      heading: "Latency and state transitions in AI products feel awkward in silence.",
      summary:
        "Voice interfaces, copilots, and hardware AI devices need intuitive audio signals for listening, processing, completion, and handoff.",
      painPoints: [
        "Users unsure whether an AI assistant is listening, thinking, or stalled.",
        "Generic sci-fi clichés instead of refined, trustworthy modern product tones.",
      ],
    },
    deliverablesHeading: "AI Audio Deliverables",
    deliverables: [
      { title: "Wake, Listen & Resolve Cues", description: "Cohesive harmonic states guiding voice and copilot turns." },
      { title: "Processing & Thinking Loops", description: "Seamless low-fatigue ambient beds signaling active inference." },
      { title: "Smart Device & Hardware Audio", description: "Speaker-tuned tones engineered for small embedded transducers." },
      { title: "Synthetic Identity Libraries", description: "Original modular synthesis tailored to your brand personality." },
    ],
    useCases: [
      { title: "Voice AI Assistants", detail: "Communicate listening and response transitions cleanly." },
      { title: "Connected Hardware & Robotics", detail: "Provide reassuring status feedback across physical environments." },
    ],
    targetIndustrySlugs: ["artificial-intelligence", "robotics", "software-saas"],
    process: [
      { phase: "State Architecture", detail: "Map assistant conversation and hardware states." },
      { phase: "Acoustic Synthesis", detail: "Design warm, futuristic tones aligned to hardware specs." },
      { phase: "Playback Testing", detail: "Test across web speakers, headphones, and device drivers." },
      { phase: "Delivery", detail: "Export loops, one-shots, and implementation notes." },
    ],
    relatedWorkSlugs: ["synthvoice-sonic-identity"],
    faqs: [
      {
        question: "Can you design seamless loops for AI processing delays?",
        answer: "Yes. We craft zero-click loopable thinking textures with smooth entry and exit tails.",
      },
    ],
    ctaLabel: "Craft Your AI Sound Identity",
    contactServiceValue: "UI/UX Sound Design",
    interactiveModule: "audio",
  },
  {
    slug: "audio-implementation",
    title: "Audio Implementation",
    divisionId: "sound-audio",
    divisionName: "Sound & Interactive Audio",
    divisionHref: "/services/game-audio",
    eyebrow: "DIVISION 06 — AUDIO IMPLEMENTATION",
    heroHeadline: "Bridge Sound Design and Real-Time Game Engines.",
    heroSubheadline:
      "Structured Wwise, FMOD, Unity, and Unreal Engine audio integration with adaptive parameters, spatialization, and clean event hooks.",
    seoTitle: "Wwise, FMOD, Unity & Unreal Audio Implementation | NeuraGen",
    seoDescription:
      "Interactive audio implementation in Wwise, FMOD, Unity, and Unreal Engine with adaptive mixing and spatial sound design.",
    keywords: ["Wwise implementation", "FMOD integration", "Unity audio", "Unreal Engine audio"],
    businessProblem: {
      heading: "Great WAV files fall flat when dropped statically into engine triggers.",
      summary:
        "Without proper attenuation curves, voice limiting, pitch randomization, and state-driven mixing, even high-budget sound effects sound flat.",
      painPoints: [
        "Voice starvation or clipping during intense gameplay moments.",
        "Developers manually hardcoding audio logic instead of clean middleware events.",
      ],
    },
    deliverablesHeading: "Implementation Deliverables",
    deliverables: [
      { title: "Wwise & FMOD Project Architecture", description: "Clean event hierarchies, RTPCs, switches, states, and buses." },
      { title: "Unity & Unreal Integration", description: "Trigger wiring, surface switches, and spatial attenuation tuning." },
      { title: "Adaptive Music Systems", description: "Beat-synced transitions, horizontal/vertical remixing, and stingers." },
      { title: "Mix & Memory Optimization", description: "Voice limits, ducking snapshots, and compression profiles." },
    ],
    useCases: [
      { title: "Combat & Movement Sound Systems", detail: "Randomize layers and surface materials dynamically per footstep or hit." },
      { title: "Dynamic Acoustic Environments", detail: "Blend indoor/outdoor reverb zones and occlusion smoothly." },
    ],
    targetIndustrySlugs: ["gaming", "education-technology"],
    process: [
      { phase: "Pipeline Audit", detail: "Review engine version, middleware setup, and platform targets." },
      { phase: "Event Schema", detail: "Standardize naming conventions and parameter hooks with devs." },
      { phase: "Integration & Mixing", detail: "Wire events, attenuation, snapshots, and adaptive states." },
      { phase: "In-Engine QA", detail: "Profile voice counts, clipping, and spatial balance in live builds." },
    ],
    relatedWorkSlugs: ["echoes-interactive-audio"],
    faqs: [
      {
        question: "Do you work with existing studio sound libraries as well as custom assets?",
        answer: "Yes. We can implement assets we design or organize and wire your studio's existing library.",
      },
    ],
    ctaLabel: "Discuss Audio Implementation",
    contactServiceValue: "Audio Implementation",
    interactiveModule: "audio",
  },
  {
    slug: "sonic-branding",
    title: "Sonic Branding",
    divisionId: "sound-audio",
    divisionName: "Sound & Interactive Audio",
    divisionHref: "/services/game-audio",
    eyebrow: "DIVISION 06 — SONIC BRANDING & SCORING",
    heroHeadline: "Make Your Brand Instantly Recognizable Before a Word Is Spoken.",
    heroSubheadline:
      "Bespoke sonic logos, product startup signatures, custom brand sound libraries, cinematic scoring, and commercial mastering.",
    seoTitle: "Sonic Branding, Sonic Logos & Custom Scoring | NeuraGen",
    seoDescription:
      "Sonic logos, brand sound identities, product startup sounds, cinematic scoring, and commercial audio production by NeuraGen.",
    keywords: ["Sonic branding", "Sonic logos", "Brand sound identity", "Product startup sounds"],
    businessProblem: {
      heading: "Visual identity alone misses the emotional dimension of sound.",
      summary:
        "From product launches and commercial films to software startup chimes, consistent sonic branding builds instant recall across every touchpoint.",
      painPoints: [
        "Disjointed licensed music tracks across campaigns with zero signature motif.",
        "No cohesive sonic anchor linking commercials, apps, and product hardware.",
      ],
    },
    deliverablesHeading: "Sonic Branding & Scoring Deliverables",
    deliverables: [
      { title: "Sonic Logo & Mnemonic", description: "2–4 second signature harmonic motif adaptable across mediums." },
      { title: "Brand Sound Guidelines & Library", description: "Cohesive stems, transitions, and UI cues derived from your sonic DNA." },
      { title: "Cinematic & Commercial Scoring", description: "Original orchestral, electronic, and hybrid compositions for trailers and films." },
      { title: "Mixing & Mastering", description: "Broadcast, streaming, and interactive loudness-compliant final masters." },
    ],
    useCases: [
      { title: "Tech Brand Launch", detail: "Pair visual rebrands with an unforgettable startup tone and trailer score." },
      { title: "Agency Campaign Audio", detail: "Original commercial scoring and sound design with clean licensing." },
    ],
    targetIndustrySlugs: ["advertising-media", "software-saas", "gaming", "artificial-intelligence"],
    process: [
      { phase: "Brand Discovery", detail: "Translate brand personality traits into tempo, timbre, and harmony." },
      { phase: "Motif Concepts", detail: "Present 2–3 distinct melodic and textural directions." },
      { phase: "Refinement & Variations", detail: "Adapt the selected motif across long, short, and UI stems." },
      { phase: "Mastering & Guidelines", detail: "Deliver mastered stems and sonic usage documentation." },
    ],
    relatedWorkSlugs: ["synthvoice-sonic-identity", "echoes-interactive-audio"],
    faqs: [
      {
        question: "Do we receive full commercial stems and clean usage rights?",
        answer: "Yes. Deliverables include mastered stereo mixes, stems, and agreed commercial licensing terms.",
      },
    ],
    ctaLabel: "Build Your Sonic Identity",
    contactServiceValue: "Sonic Branding",
    interactiveModule: "audio",
  },
];
