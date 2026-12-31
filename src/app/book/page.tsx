import type { Metadata } from "next";
import { DiscoveryBookingClient } from "@/components/DiscoveryBookingClient";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { HeroContentParallax } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Book a Discovery Call — NeuraGen",
  description:
    "Pick a date and time for a free 20-minute technical & creative scoping call with NeuraGen. AI agents, websites, SaaS, data, and sound design.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Book a Discovery Call", path: "/book" },
        ])}
      />

      <section className="relative overflow-hidden pb-12 pt-36 sm:pt-44">
        <EclipseBackdrop variant="division" />
        <HeroContentParallax className="relative z-10 mx-auto max-w-[1040px] px-5 text-center sm:px-8">
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            20-MIN DISCOVERY CALL
          </span>
          <h1 className="text-hero mx-auto mt-4 max-w-3xl text-[#FFFFFF]">
            Pick a Date &amp; <span className="text-luminous">Let&apos;s Talk.</span>
          </h1>
          <p className="text-body-lg mx-auto mt-5 max-w-xl text-[#A1A1A6]">
            Choose a day and time that works for you — we&apos;ll send the meeting link and come prepared for your idea.
          </p>
        </HeroContentParallax>
      </section>

      <section className="border-t border-[rgba(255,255,255,0.1)] bg-[#000000] px-5 pb-24 pt-12 sm:px-8">
        <DiscoveryBookingClient />
      </section>
    </>
  );
}
