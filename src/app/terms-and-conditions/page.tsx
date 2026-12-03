import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Website terms of use, demonstration disclaimers, and intellectual property notices for NeuraGen.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
        LEGAL & TRANSPARENCY
      </span>
      <h1 className="text-service mt-4 text-[#FFFFFF]">
        Terms & Conditions
      </h1>
      <p className="mt-3 text-xs text-[#70648A]">Last updated: November 2026</p>

      <div className="mt-10 space-y-8 text-[15.5px] leading-relaxed text-[#A89DC2]">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            1. Scope of Website Information
          </h2>
          <p className="mt-3">
            Information published on {SITE_CONFIG.legalName} describes studio
            capabilities across AI development, data annotation, software
            engineering, product design, business intelligence, and interactive
            audio. Formal project scope, pricing, timelines, and deliverables are
            governed exclusively by written client agreements.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            2. Conceptual Demonstrations
          </h2>
          <p className="mt-3">
            Interactive dashboards, annotation previews, synthesized audio
            demos, and portfolio items labeled as conceptual demonstrations or
            studio prototypes illustrate technical and creative methodology and
            do not imply third-party client endorsements.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            3. Intellectual Property
          </h2>
          <p className="mt-3">
            All original text, interface designs, visual assets, and
            synthesized audio demonstrations published on this site belong to{" "}
            {SITE_CONFIG.legalName} unless otherwise noted.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            4. Contact
          </h2>
          <p className="mt-3">
            Questions regarding these terms may be sent to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#C4ABE4] underline"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </section>
      </div>
    </section>
  );
}
