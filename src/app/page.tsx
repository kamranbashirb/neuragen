import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "NEURAGEN — Intelligence. Engineering. Creative Experiences.",
  description:
    "NeuraGen is an independent technology, AI development, data annotation, SaaS software, UI/UX design, business intelligence, and interactive sound design studio.",
  keywords: SITE_CONFIG.keywords,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
