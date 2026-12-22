import type { Metadata } from "next";
import { Suspense } from "react";
import { WebsiteBuilderClient } from "@/components/WebsiteBuilderClient";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Free AI Website Builder by Voice & Prompt — Soy Web Builder",
  description:
    "Design and generate responsive HTML & Tailwind websites instantly by speaking to Soy or typing your idea. Free live preview, templates, and downloadable code by NeuraGen.",
  keywords: [
    "AI website builder",
    "free AI website generator",
    "voice AI website builder",
    "HTML Tailwind AI generator",
    "prompt to website",
    "Soy Web Builder",
    "NeuraGen",
  ],
  alternates: {
    canonical: "/builder",
  },
  openGraph: {
    title: "Soy Web Builder — Free AI Website Builder by Voice & Prompt",
    description:
      "Describe any website by voice or text and watch Soy code a live interactive HTML/Tailwind preview in seconds.",
    url: `${SITE_CONFIG.url}/builder`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soy Web Builder — Free AI Website Builder by Voice & Prompt",
    description:
      "Speak or type your idea and generate a live interactive website concept instantly.",
  },
};

const builderSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Soy Web Builder",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  url: `${SITE_CONFIG.url}/builder`,
  description:
    "Free voice- and prompt-powered AI website concept builder that generates live interactive HTML and Tailwind CSS websites.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  creator: {
    "@type": "Organization",
    name: SITE_CONFIG.legalName,
    url: SITE_CONFIG.url,
  },
};

export default function BuilderPage() {
  return (
    <>
      <JsonLd data={builderSchema} />
      <Suspense
        fallback={
          <main className="flex min-h-screen items-center justify-center bg-black text-sm text-[#A1A1A6]">
            Loading Soy Website Builder...
          </main>
        }
      >
        <WebsiteBuilderClient />
      </Suspense>
    </>
  );
}
