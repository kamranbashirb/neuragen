import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NeuraGen collects, handles, and protects information submitted through our website inquiry forms.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
        LEGAL & TRANSPARENCY
      </span>
      <h1 className="text-service mt-4 text-[#FFFFFF]">Privacy Policy</h1>
      <p className="mt-3 text-xs text-[#70648A]">Last updated: November 2026</p>

      <div className="mt-10 space-y-8 text-[15.5px] leading-relaxed text-[#A89DC2]">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            1. Information You Provide
          </h2>
          <p className="mt-3">
            When you submit a project inquiry on {SITE_CONFIG.legalName}, we
            collect only the information you actively enter in the contact form:
            full name, business email, optional company name, website, country,
            selected service category, budget range, timeline, project
            description, and any file attachment you choose to upload.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            2. How We Use Information
          </h2>
          <p className="mt-3">
            Submitted details are used solely to evaluate your project inquiry,
            prepare scope recommendations, and communicate with you regarding
            potential collaboration. We do not sell, rent, or distribute
            inquiry details to third-party data brokers.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            3. Browser Storage & Analytics
          </h2>
          <p className="mt-3">
            This website uses minimal browser session storage solely to avoid
            repeating the brief intro animation during a single browsing
            session. Privacy-conscious event analytics are triggered only if an
            analytics identifier is explicitly configured by the site
            administrator.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#FFFFFF]">
            4. Contact & Deletion Requests
          </h2>
          <p className="mt-3">
            To request access to or deletion of an inquiry you submitted, please
            contact{" "}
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
