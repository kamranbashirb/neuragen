import { ServiceDetail } from "./service-types";

export const SERVICES_PART_1: ServiceDetail[] = [
  // ================= DIVISION 1: AI & MACHINE LEARNING =================
  {
    slug: "ai-development",
    title: "AI Development",
    divisionId: "ai-ml",
    divisionName: "AI & Machine Learning",
    divisionHref: "/services/ai-development",
    isDivisionLanding: true,
    eyebrow: "DIVISION 01 — ARTIFICIAL INTELLIGENCE & MACHINE LEARNING",
    heroHeadline: "Make Intelligence Work for Your Business.",
    heroSubheadline:
      "Build smarter applications, streamline operations, and integrate practical artificial intelligence into the way your organization operates.",
    seoTitle: "AI Development Services & Custom AI Applications | NeuraGen",
    seoDescription:
      "Custom AI development services, LLM-based applications, workflow automation, AI integration, agents, and consulting engineered by NeuraGen.",
    keywords: [
      "AI development services",
      "Custom AI applications",
      "LLM-based applications",
      "AI integration",
      "AI automation services",
    ],
    businessProblem: {
      heading: "Moving beyond generic AI demos to dependable software.",
      summary:
        "Many organizations want to adopt AI but struggle with disconnected prototypes, unpredictable model outputs, security boundaries, and unclear ROI. We engineer AI around real business workflows, structured validation, and clean product interfaces.",
      painPoints: [
        "Off-the-shelf tools that fail on domain-specific documents, terminology, and edge cases.",
        "Fragmented manual handoffs between knowledge bases, CRMs, and internal operations.",
        "Lack of structured evaluation, guardrails, and observability in AI-enabled features.",
        "Unclear technical roadmaps between proof-of-concept and maintainable software.",
      ],
    },
    deliverablesHeading: "AI & Machine Learning Capabilities",
    deliverables: [
      {
        title: "Custom AI Applications",
        description:
          "End-to-end web applications powered by modern language and multimodal models with tailored UX.",
      },
      {
        title: "LLM-Based Product Features",
        description:
          "Semantic search, structured extraction, summarization, and guided copilot interfaces.",
      },
      {
        title: "AI-Enabled Business Tools",
        description:
          "Internal portals, triage assistants, and knowledge synthesis systems grounded in company data.",
      },
      {
        title: "Retrieval & Knowledge Pipelines",
        description:
          "Document chunking, vector indexing, citation grounding, and permission-aware retrieval.",
      },
      {
        title: "Evaluation & Guardrail Architecture",
        description:
          "Prompt versioning, structured JSON output validation, fallback paths, and human-in-the-loop review.",
      },
      {
        title: "Full-Stack Deployment",
        description:
          "Type-safe APIs, streaming responses, telemetry hooks, and clear documentation for your team.",
      },
    ],
    useCases: [
      {
        title: "Intelligent SaaS Copilots",
        detail:
          "Embed context-aware assistants inside existing SaaS products to accelerate user workflows.",
      },
      {
        title: "Knowledge Synthesis Portals",
        detail:
          "Turn technical documentation, policies, and research archives into searchable, cited answers.",
      },
      {
        title: "Automated Triage & Classification",
        detail:
          "Route incoming requests, tickets, or submissions with structured schema extraction.",
      },
    ],
    targetIndustrySlugs: [
      "artificial-intelligence",
      "software-saas",
      "fintech",
      "research-data-science",
    ],
    process: [
      {
        phase: "Discover",
        detail:
          "Audit existing workflows, data availability, latency needs, and failure tolerances.",
      },
      {
        phase: "Architect",
        detail:
          "Select models, retrieval design, schema contracts, and fallback guardrails.",
      },
      {
        phase: "Build & Validate",
        detail:
          "Develop application layers, test against representative edge cases, and refine prompts.",
      },
      {
        phase: "Launch & Handover",
        detail:
          "Deploy into production with monitoring hooks and clear operational documentation.",
      },
    ],
    relatedWorkSlugs: ["neural-knowledge-copilot", "nexus-saas-command"],
    faqs: [
      {
        question: "Do you build custom AI applications from scratch or integrate into existing apps?",
        answer:
          "Both. We build standalone AI-native web products and integrate targeted AI modules into existing SaaS platforms or internal software.",
      },
      {
        question: "Which AI models and providers do you support?",
        answer:
          "We design model-agnostic architectures supporting leading commercial APIs as well as self-hosted open-weight models depending on your latency, privacy, and cost goals.",
      },
      {
        question: "How do you reduce hallucinations in business applications?",
        answer:
          "We rely on retrieval grounding with source citations, strict schema validation, constrained tool calling, and human-review checkpoints for high-impact actions.",
      },
      {
        question: "Can NeuraGen help prepare training or evaluation datasets too?",
        answer:
          "Yes. Our Data & Computer Vision division curates, annotates, and validates datasets that support model fine-tuning and systematic evaluation.",
      },
    ],
    ctaLabel: "Discuss Your AI Project",
    contactServiceValue: "AI Development",
    interactiveModule: "ai",
  },
  {
    slug: "ai-automation",
    title: "AI Workflow Automation",
    divisionId: "ai-ml",
    divisionName: "AI & Machine Learning",
    divisionHref: "/services/ai-development",
    eyebrow: "DIVISION 01 — AI WORKFLOW AUTOMATION",
    heroHeadline: "Eliminate Repetitive Bottlenecks With Intelligent Automation.",
    heroSubheadline:
      "Connect documents, APIs, and decision rules into reliable automated pipelines with human oversight where it counts.",
    seoTitle: "AI Automation Services & Workflow Orchestration | NeuraGen",
    seoDescription:
      "Streamline business operations with AI workflow automation, document extraction, and intelligent task orchestration from NeuraGen.",
    keywords: [
      "AI automation services",
      "Business process automation",
      "Document processing workflows",
      "Workflow orchestration",
    ],
    businessProblem: {
      heading: "Manual data entry and fragmented operational handoffs slow teams down.",
      summary:
        "Teams spend hours copying information between PDFs, emails, spreadsheets, and internal tools. Traditional rule-based scripts break whenever formats change. AI-assisted workflows handle unstructured inputs reliably when paired with validation.",
      painPoints: [
        "High volume of unstructured emails, invoices, forms, or reports.",
        "Brittle legacy scripts that fail on minor layout variations.",
        "Delayed internal approvals caused by manual triage and formatting.",
      ],
    },
    deliverablesHeading: "Automation Deliverables",
    deliverables: [
      {
        title: "Document Processing Workflows",
        description:
          "Automated parsing and structured extraction from PDFs, forms, and operational records.",
      },
      {
        title: "Automated Information Extraction",
        description:
          "Normalize unstructured text into validated JSON schemas ready for databases or CRMs.",
      },
      {
        title: "Workflow Orchestration",
        description:
          "Multi-step pipelines connecting webhooks, APIs, queues, and notification channels.",
      },
      {
        title: "Exception & Review Queues",
        description:
          "Confidence thresholds that escalate ambiguous cases to human operators cleanly.",
      },
    ],
    useCases: [
      {
        title: "Inbound Inquiry & Lead Enrichment",
        detail:
          "Classify, summarize, and route incoming business requests into CRM pipelines automatically.",
      },
      {
        title: "Operations Report Consolidation",
        detail:
          "Aggregate multi-source updates into standardized executive summaries on schedule.",
      },
    ],
    targetIndustrySlugs: ["software-saas", "ecommerce", "fintech", "advertising-media"],
    process: [
      { phase: "Process Mapping", detail: "Document every trigger, exception, and manual touchpoint." },
      { phase: "Pipeline Design", detail: "Define schema outputs, API connectors, and retry policies." },
      { phase: "Implementation", detail: "Build orchestration workflows with logging and safeguards." },
      { phase: "Rollout", detail: "Test in shadow mode before enabling live execution." },
    ],
    relatedWorkSlugs: ["neural-knowledge-copilot"],
    faqs: [
      {
        question: "What happens when an automated workflow encounters uncertain data?",
        answer:
          "We design explicit confidence checks and schema validation so uncertain records route to a clean human review queue rather than corrupting downstream systems.",
      },
      {
        question: "Can workflows integrate with our existing CRM, ERP, or spreadsheets?",
        answer:
          "Yes, via REST/GraphQL APIs, webhooks, or structured export pipelines.",
      },
    ],
    ctaLabel: "Automate Your Workflows",
    contactServiceValue: "AI Automation",
    interactiveModule: "ai",
  },
  {
    slug: "ai-integration",
    title: "AI Integration",
    divisionId: "ai-ml",
    divisionName: "AI & Machine Learning",
    divisionHref: "/services/ai-development",
    eyebrow: "DIVISION 01 — AI INTEGRATION",
    heroHeadline: "Integrate AI Into the Software You Already Trust.",
    heroSubheadline:
      "Add LLM APIs, knowledge-base search, and intelligent customer workflows directly into your existing products without rebuilding from scratch.",
    seoTitle: "AI Integration & LLM API Engineering Services | NeuraGen",
    seoDescription:
      "Integrate AI APIs, LLMs, semantic search, and intelligent support capabilities into your existing applications with NeuraGen.",
    keywords: [
      "AI integration",
      "AI API integration",
      "LLM integration",
      "Knowledge-base integration",
    ],
    businessProblem: {
      heading: "Rebuilding your core product just to add AI is unnecessary.",
      summary:
        "Established software teams need clean, modular AI integrations that respect existing authentication, permissions, UI patterns, and latency budgets.",
      painPoints: [
        "Difficulty retrofitting streaming AI interfaces into traditional request-response backends.",
        "Concerns around exposing sensitive customer data or exceeding API budgets.",
        "Disconnected knowledge bases that users struggle to search effectively.",
      ],
    },
    deliverablesHeading: "Integration Deliverables",
    deliverables: [
      {
        title: "AI API & LLM Integration",
        description:
          "Secure server-side integration with rate limiting, caching, and token cost telemetry.",
      },
      {
        title: "Knowledge-Base Integration",
        description:
          "Permission-scoped semantic search and cited Q&A across help centers and docs.",
      },
      {
        title: "AI-Enabled Customer Support",
        description:
          "Drafting assistants, ticket summarization, and intelligent self-service portals.",
      },
      {
        title: "UI/UX Component Integration",
        description:
          "Seamless interface states for streaming text, citations, feedback, and error recovery.",
      },
    ],
    useCases: [
      {
        title: "In-App Smart Search",
        detail: "Upgrade keyword-only search to natural-language semantic retrieval.",
      },
      {
        title: "Support Agent Assist",
        detail: "Surface relevant help articles and draft grounded responses inside support desks.",
      },
    ],
    targetIndustrySlugs: ["software-saas", "ecommerce", "education-technology"],
    process: [
      { phase: "Architecture Review", detail: "Inspect your stack, auth model, and API boundaries." },
      { phase: "Adapter Layer", detail: "Build secure backend AI gateways and caching." },
      { phase: "UI Integration", detail: "Ship responsive components matching your design system." },
      { phase: "Verification", detail: "Validate latency, permission boundaries, and edge cases." },
    ],
    relatedWorkSlugs: ["nexus-saas-command", "neural-knowledge-copilot"],
    faqs: [
      {
        question: "Are API keys kept secure on the server?",
        answer:
          "Always. All model calls, prompt templates, and retrieval queries execute behind authenticated server-side endpoints.",
      },
      {
        question: "Can we switch model providers later?",
        answer:
          "Yes. We abstract provider calls behind clean internal interfaces so model upgrades don't require UI rewrites.",
      },
    ],
    ctaLabel: "Plan Your AI Integration",
    contactServiceValue: "AI Integration",
    interactiveModule: "ai",
  },
  {
    slug: "ai-agents",
    title: "AI Agents",
    divisionId: "ai-ml",
    divisionName: "AI & Machine Learning",
    divisionHref: "/services/ai-development",
    eyebrow: "DIVISION 01 — AI AGENTS",
    heroHeadline: "Task-Specific AI Assistants Engineered With Clear Boundaries.",
    heroSubheadline:
      "Design and deploy purpose-built AI agents that reason across tools, follow business rules, and execute structured multi-step workflows.",
    seoTitle: "AI Agent Development & Business Assistants | NeuraGen",
    seoDescription:
      "Build task-specific AI assistants, internal workflow agents, and knowledge assistants with reliable tool calling and human oversight.",
    keywords: [
      "AI agent development",
      "Task-specific AI assistants",
      "Business knowledge assistants",
      "Agent-based process automation",
    ],
    businessProblem: {
      heading: "Unconstrained autonomous agents create operational risk.",
      summary:
        "Businesses need assistants that can inspect data, call approved tools, and prepare actions reliably—without going off-script or taking unverified irreversible actions.",
      painPoints: [
        "Chatbots that can only answer static text without interacting with live systems.",
        "Lack of audit trails, tool permission scopes, and confirmation steps.",
      ],
    },
    deliverablesHeading: "AI Agent Capabilities",
    deliverables: [
      {
        title: "Task-Specific AI Assistants",
        description: "Focused agents built around concrete operational roles and toolsets.",
      },
      {
        title: "Business Knowledge Assistants",
        description: "Multi-source synthesis across internal docs, specs, and structured tables.",
      },
      {
        title: "Customer Support Assistants",
        description: "Guided resolution flows with clean escalation to human specialists.",
      },
      {
        title: "Tool-Calling & Approval Guardrails",
        description: "Strict schema validation, action logging, and human confirmation gates.",
      },
    ],
    useCases: [
      {
        title: "Internal Operations Concierge",
        detail: "Answer policy questions, look up records, and draft operational briefs.",
      },
      {
        title: "Research & Analyst Assistant",
        detail: "Query structured datasets and summarize findings with linked references.",
      },
    ],
    targetIndustrySlugs: ["artificial-intelligence", "software-saas", "fintech"],
    process: [
      { phase: "Scope Tools", detail: "Define exact read/write actions the agent may access." },
      { phase: "Design Guardrails", detail: "Establish confirmation gates and failure fallbacks." },
      { phase: "Build & Eval", detail: "Test multi-step reasoning trajectories on real scenarios." },
      { phase: "Deploy", detail: "Launch with conversation logs and feedback capture." },
    ],
    relatedWorkSlugs: ["neural-knowledge-copilot"],
    faqs: [
      {
        question: "How do you keep an AI agent from executing unintended actions?",
        answer:
          "Read actions and write actions are strictly separated, with schema checks and explicit user confirmation required before mutating external state.",
      },
    ],
    ctaLabel: "Design Your AI Agent",
    contactServiceValue: "AI Agents",
    interactiveModule: "ai",
  },
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    divisionId: "ai-ml",
    divisionName: "AI & Machine Learning",
    divisionHref: "/services/ai-development",
    eyebrow: "DIVISION 01 — AI CONSULTING",
    heroHeadline: "Practical AI Strategy Grounded in Engineering Reality.",
    heroSubheadline:
      "Assess opportunities, evaluate data readiness, and chart a clear technical roadmap before committing capital to development.",
    seoTitle: "AI Consulting & Adoption Strategy | NeuraGen",
    seoDescription:
      "AI opportunity assessment, workflow analysis, technology selection, and implementation roadmaps tailored to your business.",
    keywords: [
      "AI consulting",
      "AI adoption planning",
      "AI opportunity assessment",
      "AI implementation roadmap",
    ],
    businessProblem: {
      heading: "Adopting AI without a clear operational thesis wastes budget.",
      summary:
        "Leadership teams face pressure to 'add AI' while sorting through hype, vendor lock-in, and unclear data readiness. We provide vendor-neutral technical guidance.",
      painPoints: [
        "Unclear prioritization among dozens of potential AI use cases.",
        "Uncertainty over build vs. buy vs. API integration tradeoffs.",
      ],
    },
    deliverablesHeading: "Advisory Deliverables",
    deliverables: [
      {
        title: "AI Opportunity Assessment",
        description: "Prioritized matrix of high-leverage workflows ranked by feasibility and impact.",
      },
      {
        title: "Workflow & Data Readiness Audit",
        description: "Assessment of data quality, structure, privacy constraints, and gaps.",
      },
      {
        title: "Architecture & Stack Recommendations",
        description: "Concrete guidance on models, infrastructure, evaluation, and cost structure.",
      },
      {
        title: "Phased Implementation Plan",
        description: "Milestone-driven execution blueprint ready for internal teams or NeuraGen delivery.",
      },
    ],
    useCases: [
      {
        title: "Executive AI Roadmap",
        detail: "Align product, engineering, and operations leadership around realistic 90-day milestones.",
      },
      {
        title: "Pre-Build Technical Validation",
        detail: "De-risk an upcoming AI product feature before full-scale engineering.",
      },
    ],
    targetIndustrySlugs: ["software-saas", "fintech", "healthcare-technology", "ecommerce"],
    process: [
      { phase: "Discovery Interviews", detail: "Speak with stakeholders across product and operations." },
      { phase: "Systems Audit", detail: "Review data sources, tooling, and workflow bottlenecks." },
      { phase: "Analysis", detail: "Evaluate feasibility, build/buy options, and risk controls." },
      { phase: "Roadmap Delivery", detail: "Present actionable specifications and next steps." },
    ],
    relatedWorkSlugs: ["neural-knowledge-copilot"],
    faqs: [
      {
        question: "Do we have to build with NeuraGen after an AI consulting engagement?",
        answer:
          "No. You receive full documentation and architecture recommendations that your internal team or any engineering partner can execute.",
      },
    ],
    ctaLabel: "Book an AI Strategy Review",
    contactServiceValue: "AI Consulting",
    interactiveModule: "ai",
  },
  {
    slug: "ai-training",
    title: "AI Training & Workshops",
    divisionId: "ai-ml",
    divisionName: "AI & Machine Learning",
    divisionHref: "/services/ai-development",
    eyebrow: "DIVISION 01 — AI TRAINING & WORKSHOPS",
    heroHeadline: "Equip Your Team to Work Intelligently With Modern AI.",
    heroSubheadline:
      "Practical workshops and structured corporate training sessions focused on real workflows, critical evaluation, and productive adoption.",
    seoTitle: "Corporate AI Training & Practical Workshops | NeuraGen",
    seoDescription:
      "Hands-on corporate AI training, productivity workshops, and generative AI education tailored to business and product teams.",
    keywords: [
      "Corporate AI training",
      "Practical AI workshops",
      "AI productivity training",
      "Business AI adoption",
    ],
    businessProblem: {
      heading: "Access to AI tools doesn't automatically create organizational capability.",
      summary:
        "Without structured guidance, teams either underuse AI tools or introduce quality, brand, and data-handling risks.",
      painPoints: [
        "Inconsistent AI literacy across product, marketing, operations, and leadership.",
        "Lack of repeatable prompting, verification, and workflow habits.",
      ],
    },
    deliverablesHeading: "Training Formats",
    deliverables: [
      {
        title: "Executive & Leadership Briefings",
        description: "Clear framing of capabilities, limitations, governance, and strategic opportunities.",
      },
      {
        title: "Hands-On Team Workshops",
        description: "Role-specific sessions tailored to operations, product, design, or analysis teams.",
      },
      {
        title: "Prompt & Verification Playbooks",
        description: "Practical internal reference guides customized to your workflows.",
      },
      {
        title: "Safe Adoption Guidelines",
        description: "Clear practices around data privacy, fact-checking, and human accountability.",
      },
    ],
    useCases: [
      {
        title: "Cross-Department AI Enablement",
        detail: "Align teams on practical daily workflows and review standards.",
      },
      {
        title: "Creative & Product Team Upskilling",
        detail: "Show designers, writers, and analysts how to integrate AI without losing craft.",
      },
    ],
    targetIndustrySlugs: ["advertising-media", "education-technology", "software-saas"],
    process: [
      { phase: "Needs Assessment", detail: "Identify team roles, current tools, and skill baselines." },
      { phase: "Curriculum Tailoring", detail: "Build exercises using relevant domain scenarios." },
      { phase: "Live Workshop", detail: "Interactive sessions with guided exercises and Q&A." },
      { phase: "Playbook Handover", detail: "Deliver summary guides for ongoing reference." },
    ],
    relatedWorkSlugs: ["neural-knowledge-copilot"],
    faqs: [
      {
        question: "Are sessions tailored to non-technical teams as well as developers?",
        answer:
          "Yes. We design separate tracks for leadership, non-technical business teams, and technical builders.",
      },
    ],
    ctaLabel: "Request Team AI Training",
    contactServiceValue: "AI Training",
    interactiveModule: "ai",
  },

  // ================= DIVISION 2: DATA SERVICES, ANNOTATION & CURATION =================
  {
    slug: "data-annotation",
    title: "Data Annotation",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    isDivisionLanding: true,
    eyebrow: "DIVISION 02 — DATA SERVICES, ANNOTATION & CURATION",
    heroHeadline: "Better Data. Better Intelligence.",
    heroSubheadline:
      "Structured, annotated, and quality-checked data services supporting machine learning, AI development, and computer vision workflows.",
    seoTitle: "Data Annotation & ML Training Data Services | NeuraGen",
    seoDescription:
      "Structured image, video, text, and audio data annotation, dataset curation, and quality assurance for machine learning and computer vision.",
    keywords: [
      "Data annotation services",
      "Machine learning training data",
      "Image annotation",
      "Video annotation",
      "Computer vision datasets",
    ],
    businessProblem: {
      heading: "Models are only as dependable as the ground truth behind them.",
      summary:
        "Machine learning and computer vision teams frequently hit accuracy ceilings caused not by model architecture, but by inconsistent labels, ambiguous taxonomy guidelines, and unvalidated edge cases.",
      painPoints: [
        "Inconsistent bounding boxes, polygon edges, or class definitions across batches.",
        "Raw unstructured media collections requiring cleaning before annotation can even begin.",
        "Engineering time wasted inspecting noisy datasets instead of improving models.",
      ],
    },
    deliverablesHeading: "Annotation & Data Capabilities",
    deliverables: [
      {
        title: "Image & Computer Vision Annotation",
        description:
          "Bounding boxes, polygons, semantic/instance segmentation, keypoints, and OCR regions.",
      },
      {
        title: "Video & Temporal Annotation",
        description:
          "Multi-frame object tracking, action segmentation, and event boundary tagging.",
      },
      {
        title: "Text & NLP Annotation",
        description:
          "Named entity recognition, intent classification, sentiment tagging, and evaluation pairs.",
      },
      {
        title: "Audio Transcription & Event Tagging",
        description:
          "Time-aligned transcripts, speaker diarization labels, and acoustic event markers.",
      },
      {
        title: "Dataset Curation & Cleaning",
        description:
          "Deduplication, metadata normalization, taxonomy structuring, and format conversion.",
      },
      {
        title: "Structured Quality Assurance",
        description:
          "Guideline refinement, multi-pass consistency sampling, and structured QA reporting.",
      },
    ],
    useCases: [
      {
        title: "Object Detection & Visual Inspection",
        detail:
          "Prepare clean labeled imagery for industrial quality checks, retail, or spatial perception.",
      },
      {
        title: "Domain-Specific NLP Pipelines",
        detail:
          "Annotate technical text, customer intents, and entities for classification or fine-tuning.",
      },
    ],
    targetIndustrySlugs: [
      "artificial-intelligence",
      "robotics",
      "research-data-science",
      "ecommerce",
    ],
    process: [
      {
        phase: "Taxonomy & Guidelines",
        detail: "Align on label definitions, edge-case rules, and target export schema (COCO, YOLO, JSONL).",
      },
      {
        phase: "Pilot Batch",
        detail: "Annotate a calibration sample and review edge cases together before scaling.",
      },
      {
        phase: "Structured Annotation",
        detail: "Execute labeling across agreed modalities with documented consistency checks.",
      },
      {
        phase: "QA & Export",
        detail: "Run validation scripts, sample audits, and deliver clean structured datasets.",
      },
    ],
    relatedWorkSlugs: ["visionguard-annotation-pipeline"],
    faqs: [
      {
        question: "What export formats do you deliver?",
        answer:
          "We support COCO JSON, YOLO, Pascal VOC, JSONL, CSV, and custom schema formats tailored to your training pipeline.",
      },
      {
        question: "Do you start with a pilot batch before full dataset annotation?",
        answer:
          "Yes. We strongly recommend a small calibration batch so taxonomy ambiguities are resolved early.",
      },
      {
        question: "Can you help create or refine our annotation guidelines?",
        answer:
          "Yes. Clear visual examples and edge-case rules are part of our structured onboarding process.",
      },
    ],
    ctaLabel: "Request a Data Annotation Quote",
    contactServiceValue: "Data Annotation",
    interactiveModule: "annotation",
  },
  {
    slug: "data-labeling",
    title: "Data Labeling",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    eyebrow: "DIVISION 02 — DATA LABELING",
    heroHeadline: "Consistent Classification & Multi-Modal Labeling.",
    heroSubheadline:
      "Turn raw images, text, audio, and video clips into clearly categorized datasets aligned with your model taxonomy.",
    seoTitle: "Data Labeling Services for AI & ML | NeuraGen",
    seoDescription:
      "Image classification, object detection labeling, sentiment and entity labeling, and video activity tagging by NeuraGen.",
    keywords: [
      "Data labeling services",
      "Image classification",
      "Named entity recognition",
      "Sentiment labeling",
    ],
    businessProblem: {
      heading: "Ambiguous category boundaries confuse classifiers.",
      summary:
        "When multiple labelers interpret classes differently, models inherit noise. Structured class definitions and calibration reviews keep label distributions clean.",
      painPoints: [
        "Overlapping or poorly documented taxonomy categories.",
        "Class imbalance or unflagged edge cases degrading evaluation benchmarks.",
      ],
    },
    deliverablesHeading: "Labeling Services",
    deliverables: [
      { title: "Image Classification", description: "Single-label and multi-label scene, product, and attribute tagging." },
      { title: "Object Detection Labeling", description: "Class-verified bounding localization across varied lighting and scales." },
      { title: "Text & Sentiment Labeling", description: "Document categorization, tone, intent, and relevance scoring." },
      { title: "Named Entity Recognition", description: "Span-level tagging for domain entities, dates, codes, and attributes." },
      { title: "Audio & Video Activity Labeling", description: "Timestamped speaker, sound event, and action classification." },
    ],
    useCases: [
      { title: "Catalog Attribute Enrichment", detail: "Standardize product attributes across thousands of visual listings." },
      { title: "Intent & Triage Model Training", detail: "Label customer utterances for accurate automated routing." },
    ],
    targetIndustrySlugs: ["artificial-intelligence", "ecommerce", "research-data-science"],
    process: [
      { phase: "Taxonomy Setup", detail: "Define clear class hierarchy and decision trees." },
      { phase: "Calibration", detail: "Validate edge cases on an initial subset." },
      { phase: "Labeling", detail: "Apply labels systematically with ongoing spot checks." },
      { phase: "Delivery", detail: "Export clean schema with class distribution summary." },
    ],
    relatedWorkSlugs: ["visionguard-annotation-pipeline"],
    faqs: [
      {
        question: "Can you work with multi-label taxonomies?",
        answer: "Yes. We handle hierarchical, multi-label, and attribute-rich taxonomies across text, image, audio, and video.",
      },
    ],
    ctaLabel: "Discuss Data Labeling",
    contactServiceValue: "Data Labeling",
    interactiveModule: "annotation",
  },
  {
    slug: "data-curation",
    title: "Data Curation",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    eyebrow: "DIVISION 02 — DATA CURATION",
    heroHeadline: "Clean, Organized, Model-Ready Datasets.",
    heroSubheadline:
      "Prepare raw collections through deduplication, normalization, metadata structuring, and thoughtful dataset organization.",
    seoTitle: "Data Curation & Dataset Preparation Services | NeuraGen",
    seoDescription:
      "Data collection organization, cleaning, duplicate detection, normalization, and metadata structuring for ML teams.",
    keywords: [
      "Data curation services",
      "Dataset preparation",
      "Data cleaning",
      "Metadata organization",
    ],
    businessProblem: {
      heading: "Unorganized, duplicated raw data inflates training cost and skews validation.",
      summary:
        "Before annotation or training begins, datasets often contain near-duplicates, corrupted files, inconsistent metadata, and train/test leakage.",
      painPoints: [
        "Near-duplicate images or text records inflating validation scores.",
        "Inconsistent file naming, missing metadata, and broken encoding.",
      ],
    },
    deliverablesHeading: "Curation Deliverables",
    deliverables: [
      { title: "Dataset Organization & Taxonomy", description: "Structured folder hierarchies, manifest files, and split integrity." },
      { title: "Data Cleaning & Filtering", description: "Removal of corrupt, illegible, blurry, or out-of-scope samples." },
      { title: "Duplicate Detection", description: "Exact and near-duplicate identification to protect evaluation splits." },
      { title: "Normalization & Enrichment", description: "Consistent formats, resolutions, encodings, and structured metadata." },
    ],
    useCases: [
      { title: "Pre-Training Archive Cleanup", detail: "Consolidate multi-source assets into a single versioned manifest." },
      { title: "Benchmark Split Hygiene", detail: "Ensure zero overlap between training and evaluation sets." },
    ],
    targetIndustrySlugs: ["artificial-intelligence", "research-data-science", "robotics"],
    process: [
      { phase: "Audit", detail: "Profile file health, formats, duplicates, and metadata gaps." },
      { phase: "Clean", detail: "Filter invalid records and deduplicate responsibly." },
      { phase: "Normalize", detail: "Standardize schemas, naming, and metadata tags." },
      { phase: "Package", detail: "Deliver clean splits and curation audit report." },
    ],
    relatedWorkSlugs: ["visionguard-annotation-pipeline"],
    faqs: [
      {
        question: "Do you preserve traceability back to original raw files?",
        answer: "Yes. Every curated manifest maintains clear provenance mapping to original source identifiers.",
      },
    ],
    ctaLabel: "Curate Your Dataset",
    contactServiceValue: "Data Curation",
    interactiveModule: "annotation",
  },
  {
    slug: "computer-vision",
    title: "Computer Vision Data",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    eyebrow: "DIVISION 02 — COMPUTER VISION DATASETS",
    heroHeadline: "High-Precision Visual Ground Truth for Vision Models.",
    heroSubheadline:
      "Object detection, segmentation, tracking, and visual inspection datasets structured for real-world computer vision performance.",
    seoTitle: "Computer Vision Datasets & Annotation | NeuraGen",
    seoDescription:
      "Object detection datasets, semantic segmentation, video tracking, and OCR workflows for computer vision teams.",
    keywords: [
      "Computer vision datasets",
      "Object detection datasets",
      "Segmentation datasets",
      "OCR annotation workflows",
    ],
    businessProblem: {
      heading: "Edge cases in lighting, occlusion, and scale break vision models.",
      summary:
        "Computer vision pipelines require tight spatial boundaries, consistent occlusion rules, and clean handling of partially visible objects.",
      painPoints: [
        "Loose bounding boxes and jagged polygon masks causing noisy localization.",
        "Inconsistent handling of occluded or truncated objects.",
      ],
    },
    deliverablesHeading: "Computer Vision Deliverables",
    deliverables: [
      { title: "Object Detection Datasets", description: "Tight 2D bounding boxes with occlusion and truncation attributes." },
      { title: "Semantic & Instance Segmentation", description: "Pixel-accurate polygon masks for complex shapes and boundaries." },
      { title: "Keypoint & Pose Annotation", description: "Structured landmark coordinates for spatial alignment and tracking." },
      { title: "OCR & Document Layout Datasets", description: "Text region localization paired with verified transcription." },
    ],
    useCases: [
      { title: "Visual Quality Inspection", detail: "Highlight surface defects, alignment issues, and component classes." },
      { title: "Document & Receipt Parsing", detail: "Annotate tables, fields, and text blocks for layout models." },
    ],
    targetIndustrySlugs: ["robotics", "artificial-intelligence", "ecommerce", "healthcare-technology"],
    process: [
      { phase: "Geometry Rules", detail: "Agree on tight-box tolerances, occlusion flags, and mask fidelity." },
      { phase: "Sample Calibration", detail: "Review complex visual edge cases before full batching." },
      { phase: "Spatial Annotation", detail: "Execute detection, segmentation, or keypoint workflows." },
      { phase: "Visual QA", detail: "Inspect overlay renders and validate coordinate schemas." },
    ],
    relatedWorkSlugs: ["visionguard-annotation-pipeline"],
    faqs: [
      {
        question: "How do you handle occluded objects in detection datasets?",
        answer:
          "We define explicit rules in the project spec—labeling visible bounds and attaching occlusion/truncated metadata attributes consistently.",
      },
    ],
    ctaLabel: "Scope a Vision Dataset",
    contactServiceValue: "Computer Vision",
    interactiveModule: "annotation",
  },
  {
    slug: "image-annotation",
    title: "Image Annotation",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    eyebrow: "DIVISION 02 — IMAGE ANNOTATION",
    heroHeadline: "Pixel-Disciplined Image Annotation Across Complex Scenes.",
    heroSubheadline:
      "Bounding boxes, polygons, semantic masks, and keypoints executed against clear visual guidelines.",
    seoTitle: "Image Annotation Services (Boxes, Polygons, Keypoints) | NeuraGen",
    seoDescription:
      "Precision bounding-box, polygon, keypoint, and segmentation image annotation services for machine learning.",
    keywords: ["Image annotation", "Bounding-box annotation", "Polygon annotation", "Semantic segmentation"],
    businessProblem: {
      heading: "Sloppy spatial annotations teach models imprecise boundaries.",
      summary: "Consistent pixel-level discipline makes training convergence cleaner and reduces false positives.",
      painPoints: [
        "Background padding inside bounding boxes.",
        "Missing small or distant instances in crowded frames.",
      ],
    },
    deliverablesHeading: "Image Annotation Formats",
    deliverables: [
      { title: "2D Bounding Boxes", description: "Tightly fitted rectangular localization for object detection." },
      { title: "Polygon & Polyline Annotation", description: "Multi-vertex contours for irregular objects, lanes, or regions." },
      { title: "Semantic & Instance Segmentation", description: "Class-coded pixel masks separating overlapping subjects." },
      { title: "Keypoints & Landmarks", description: "Ordered point skeletons with visibility state tags." },
    ],
    useCases: [
      { title: "Retail Shelf & Inventory Recognition", detail: "Annotate dense product arrangements with class and SKU metadata." },
      { title: "Spatial Scene Understanding", detail: "Separate foreground subjects, pathways, and structural boundaries." },
    ],
    targetIndustrySlugs: ["robotics", "ecommerce", "artificial-intelligence"],
    process: [
      { phase: "Spec Alignment", detail: "Confirm minimum box sizes and boundary tolerances." },
      { phase: "Pilot Review", detail: "Inspect 50–100 sample overlays together." },
      { phase: "Batch Execution", detail: "Complete annotation with visual overlay checks." },
      { phase: "Schema Export", detail: "Deliver validated COCO, YOLO, or mask PNGs." },
    ],
    relatedWorkSlugs: ["visionguard-annotation-pipeline"],
    faqs: [
      {
        question: "Can we inspect sample annotations visually before accepting delivery?",
        answer: "Yes, we provide rendered overlay previews alongside raw coordinate files.",
      },
    ],
    ctaLabel: "Start Image Annotation",
    contactServiceValue: "Data Annotation",
    interactiveModule: "annotation",
  },
  {
    slug: "video-annotation",
    title: "Video Annotation",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    eyebrow: "DIVISION 02 — VIDEO ANNOTATION",
    heroHeadline: "Temporal Consistency Across Every Frame.",
    heroSubheadline:
      "Frame-accurate object tracking, persistent ID assignment, action recognition, and temporal event labeling for video intelligence.",
    seoTitle: "Video Annotation & Object Tracking Services | NeuraGen",
    seoDescription:
      "Video object tracking, temporal action labeling, and frame-level annotation services for AI and computer vision.",
    keywords: ["Video annotation", "Video object tracking", "Action recognition labeling", "Temporal annotation"],
    businessProblem: {
      heading: "Frame-by-frame flicker and ID switching break temporal models.",
      summary:
        "Video datasets require identity persistence across occlusions, camera motion, and varying frame rates.",
      painPoints: [
        "Object IDs resetting whenever a subject briefly leaves view.",
        "Imprecise start/end timestamps for action recognition clips.",
      ],
    },
    deliverablesHeading: "Video Annotation Capabilities",
    deliverables: [
      { title: "Multi-Object Tracking", description: "Persistent track IDs across continuous and interpolated frames." },
      { title: "Action & Event Segmentation", description: "Exact start/end timestamp boundaries for behaviors and transitions." },
      { title: "Keyframe Interpolation Review", description: "Manual verification on motion inflection frames to eliminate drift." },
      { title: "Audio-Visual Synchronization", description: "Paired event and transcript markers for multimodal video models." },
    ],
    useCases: [
      { title: "Activity & Gesture Recognition", detail: "Label temporal human-object interactions cleanly." },
      { title: "Scene & Traffic Flow Analysis", detail: "Maintain consistent entity tracking across multi-second clips." },
    ],
    targetIndustrySlugs: ["robotics", "artificial-intelligence", "gaming"],
    process: [
      { phase: "FPS & ID Rules", detail: "Establish frame sampling rate and re-entry ID conventions." },
      { phase: "Track Calibration", detail: "Verify tracking continuity on complex sample clips." },
      { phase: "Temporal Annotation", detail: "Annotate tracks and action intervals across footage." },
      { phase: "Continuity QA", detail: "Check ID jumps, box drift, and timestamp alignment." },
    ],
    relatedWorkSlugs: ["visionguard-annotation-pipeline"],
    faqs: [
      {
        question: "Do you annotate at native frame rate or sampled FPS?",
        answer: "Either, depending on your model requirements and motion speed.",
      },
    ],
    ctaLabel: "Discuss Video Annotation",
    contactServiceValue: "Data Annotation",
    interactiveModule: "annotation",
  },
  {
    slug: "text-annotation",
    title: "Text & NLP Annotation",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    eyebrow: "DIVISION 02 — TEXT & NLP ANNOTATION",
    heroHeadline: "Structured Language Data for Reliable NLP & LLMs.",
    heroSubheadline:
      "Entity recognition, intent classification, sentiment tagging, and human evaluation datasets tailored to your domain language.",
    seoTitle: "Text & NLP Annotation Services | NeuraGen",
    seoDescription:
      "Named entity recognition, text classification, sentiment annotation, and NLP training data preparation by NeuraGen.",
    keywords: ["Text annotation", "NLP training data", "Entity recognition", "Intent classification"],
    businessProblem: {
      heading: "Domain jargon, sarcasm, and multi-intent messages trip up generic models.",
      summary:
        "High-performing language classifiers and extraction models require carefully curated domain examples and consistent span boundaries.",
      painPoints: [
        "Inconsistent entity boundary rules (e.g., titles, units, punctuation).",
        "Lack of clean evaluation sets for LLM prompt or fine-tuning regression testing.",
      ],
    },
    deliverablesHeading: "Text & NLP Deliverables",
    deliverables: [
      { title: "Named Entity Recognition (NER)", description: "Exact character/token span annotations for custom entity types." },
      { title: "Intent & Topic Classification", description: "Multi-class and hierarchical categorization of tickets, queries, or documents." },
      { title: "Sentiment & Stance Tagging", description: "Nuanced polarity and aspect-based sentiment annotations." },
      { title: "LLM Evaluation Datasets", description: "Structured prompt-response review sets and preference rubrics." },
    ],
    useCases: [
      { title: "Support Ticket Routing", detail: "Build gold-standard training sets for automated classification." },
      { title: "Contract & Document Extraction", detail: "Label clauses, dates, obligations, and named parties." },
    ],
    targetIndustrySlugs: ["artificial-intelligence", "fintech", "research-data-science"],
    process: [
      { phase: "Guideline Spec", detail: "Define span rules, label hierarchy, and tie-breaker criteria." },
      { phase: "Sample Alignment", detail: "Review ambiguous sentences together." },
      { phase: "Annotation", detail: "Execute labeling across documents or utterances." },
      { phase: "Validation", detail: "Run schema checks and export JSONL/CoNLL." },
    ],
    relatedWorkSlugs: ["neural-knowledge-copilot"],
    faqs: [
      {
        question: "Can you build evaluation benchmarks for our RAG or LLM system?",
        answer: "Yes. We help assemble grounded Q&A pairs and rubric-scored evaluation datasets.",
      },
    ],
    ctaLabel: "Request NLP Data Support",
    contactServiceValue: "Data Labeling",
    interactiveModule: "annotation",
  },
  {
    slug: "data-quality-assurance",
    title: "Data Quality Assurance",
    divisionId: "data-cv",
    divisionName: "Data & Computer Vision",
    divisionHref: "/services/data-annotation",
    eyebrow: "DIVISION 02 — DATA QUALITY ASSURANCE",
    heroHeadline: "Catch Dataset Errors Before They Train Your Model.",
    heroSubheadline:
      "Independent annotation audits, guideline validation, schema verification, and structured QA reporting for existing datasets.",
    seoTitle: "Dataset Quality Assurance & Validation Services | NeuraGen",
    seoDescription:
      "Annotation consistency checks, dataset validation, error detection, and annotation guideline optimization from NeuraGen.",
    keywords: [
      "Dataset quality assurance",
      "Annotation consistency checks",
      "Dataset validation",
      "Data quality reporting",
    ],
    businessProblem: {
      heading: "Silent annotation drift erodes model performance over time.",
      summary:
        "Even datasets sourced from large vendors often contain missing instances, misaligned coordinates, or inconsistent class interpretations that waste GPU training cycles.",
      painPoints: [
        "No systematic visibility into label error rates across existing datasets.",
        "Schema mismatches, out-of-bounds coordinates, and unannotated edge cases.",
      ],
    },
    deliverablesHeading: "Quality Assurance Deliverables",
    deliverables: [
      { title: "Automated Schema & Integrity Checks", description: "Detect empty labels, out-of-range boxes, corrupt references, and format bugs." },
      { title: "Stratified Sample Audits", description: "Visual and linguistic review of representative batches across classes." },
      { title: "Guideline Gap Analysis", description: "Pinpoint where unclear rules are causing annotator disagreement." },
      { title: "Actionable QA Report & Fixes", description: "Detailed breakdown of issues with optional corrected dataset delivery." },
    ],
    useCases: [
      { title: "Vendor Dataset Audit", detail: "Independently verify third-party labeled batches prior to ingestion." },
      { title: "Model Error Root-Causing", detail: "Determine whether false positives stem from model limits or noisy ground truth." },
    ],
    targetIndustrySlugs: ["artificial-intelligence", "robotics", "research-data-science"],
    process: [
      { phase: "Schema Scan", detail: "Run programmatic checks on structure and coordinate validity." },
      { phase: "Sample Review", detail: "Inspect stratified samples against your taxonomy." },
      { phase: "Issue Categorization", detail: "Classify errors by severity and class." },
      { phase: "Report & Remediation", detail: "Deliver findings and updated guidelines or corrected labels." },
    ],
    relatedWorkSlugs: ["visionguard-annotation-pipeline"],
    faqs: [
      {
        question: "Do you audit datasets annotated by other vendors or internal teams?",
        answer: "Yes. Independent QA audits help catch systemic errors before model retraining.",
      },
    ],
    ctaLabel: "Audit Your Dataset",
    contactServiceValue: "Data Curation",
    interactiveModule: "annotation",
  },
];
