export type DivisionId =
  | "ai-ml"
  | "data-cv"
  | "web-software"
  | "ui-ux"
  | "bi-analytics"
  | "sound-audio";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  phase: string;
  detail: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  divisionId: DivisionId;
  divisionName: string;
  divisionHref: string;
  isDivisionLanding?: boolean;
  eyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  businessProblem: {
    heading: string;
    summary: string;
    painPoints: string[];
  };
  deliverablesHeading: string;
  deliverables: ServiceDeliverable[];
  useCases: { title: string; detail: string }[];
  targetIndustrySlugs: string[];
  process: ServiceProcessStep[];
  relatedWorkSlugs: string[];
  faqs: ServiceFAQ[];
  ctaLabel: string;
  contactServiceValue: string;
  interactiveModule?: "ai" | "annotation" | "product" | "uiux" | "bi" | "audio";
}
