import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { ALL_SERVICES } from "@/data/services";
import { INDUSTRIES, SOLUTIONS } from "@/data/solutions-industries";
import { CASE_STUDIES } from "@/data/work";
import { INSIGHTS } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;

  const now = new Date();
  const staticRoutes = [
    "",
    "/builder",
    "/book",
    "/services",
    "/solutions",
    "/industries",
    "/work",
    "/tools",
    "/templates",
    "/stack",
    "/about",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/builder" ? 0.95 : 0.85,
  }));

  const serviceRoutes = ALL_SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: s.isDivisionLanding ? 0.9 : 0.8,
  }));

  const solutionRoutes = SOLUTIONS.map((s) => ({
    url: `${base}/solutions/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const industryRoutes = INDUSTRIES.map((i) => ({
    url: `${base}/industries/${i.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const workRoutes = CASE_STUDIES.map((w) => ({
    url: `${base}/work/${w.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const insightRoutes = INSIGHTS.map((a) => ({
    url: `${base}/insights/${a.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...solutionRoutes,
    ...industryRoutes,
    ...workRoutes,
    ...insightRoutes,
  ];
}
