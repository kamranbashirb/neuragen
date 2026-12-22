import type { Metadata } from "next";
import { Suspense } from "react";
import { WebsiteBuilderClient } from "@/components/WebsiteBuilderClient";

export const metadata: Metadata = {
  title: "Soy Website Builder | NeuraGen",
  description:
    "Describe your website to Soy by voice or text and get a live interactive preview and clean HTML/Tailwind code instantly.",
};

export default function BuilderPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-black text-sm text-[#A1A1A6]">
          Loading Soy Website Builder...
        </main>
      }
    >
      <WebsiteBuilderClient />
    </Suspense>
  );
}
