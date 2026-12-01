"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Paperclip,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const SERVICE_OPTIONS = [
  "AI Development",
  "AI Automation",
  "AI Integration",
  "AI Agents",
  "AI Training",
  "AI Consulting",
  "Data Annotation",
  "Data Labeling",
  "Data Curation",
  "Computer Vision",
  "Web Development",
  "SaaS Development",
  "Custom Software",
  "UI/UX Design",
  "Business Intelligence",
  "Data Analytics",
  "Dashboard Development",
  "Game Audio",
  "UI/UX Sound Design",
  "Audio Implementation",
  "Sonic Branding",
  "Other",
];

const BUDGET_OPTIONS = [
  "Exploring / Need scoping",
  "Under \$5,000",
  "\$5,000 – \$15,000",
  "\$15,000 – \$35,000",
  "\$35,000+",
];

const TIMELINE_OPTIONS = [
  "Immediate (2–4 weeks)",
  "1–2 months",
  "3–6 months",
  "Flexible / Advisory",
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service") ?? "";
  const prefilledBrief = searchParams.get("brief") ?? "";

  const [formLoadedAt] = useState(() => Date.now());
  const [started, setStarted] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [country, setCountry] = useState("");
  const [serviceCategory, setServiceCategory] = useState(
    SERVICE_OPTIONS.includes(preselected) ? preselected : "AI Development"
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[2]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [description, setDescription] = useState(prefilledBrief);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [inquiryId, setInquiryId] = useState("");
  const [syncedPreselect, setSyncedPreselect] = useState(preselected);
  const [syncedBrief, setSyncedBrief] = useState(prefilledBrief);

  if (preselected !== syncedPreselect) {
    setSyncedPreselect(preselected);
    if (preselected && SERVICE_OPTIONS.includes(preselected)) {
      setServiceCategory(preselected);
    }
  }
  if (prefilledBrief !== syncedBrief) {
    setSyncedBrief(prefilledBrief);
    if (prefilledBrief && !description) {
      setDescription(prefilledBrief);
    }
  }

  const markStarted = () => {
    if (!started) {
      setStarted(true);
      trackEvent("contact_form_start", { service: serviceCategory });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const body = new FormData();
      body.append("fullName", fullName);
      body.append("email", email);
      body.append("company", company);
      body.append("website", website);
      body.append("country", country);
      body.append("serviceCategory", serviceCategory);
      body.append("budget", budget);
      body.append("timeline", timeline);
      body.append("description", description);
      body.append("company_fax", honeypot);
      body.append("form_loaded_at", String(formLoadedAt));
      if (attachment) body.append("attachment", attachment);

      const res = await fetch("/api/contact", {
        method: "POST",
        body,
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(json.error || "Please check your inputs and try again.");
        return;
      }

      setStatus("success");
      setInquiryId(json.inquiryId || "");
      setFeedback(json.message || "Inquiry submitted successfully.");
      trackEvent("contact_form_submit", { service: serviceCategory });
    } catch {
      setStatus("error");
      setFeedback("Network error submitting your request. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="glass-surface rounded-2xl p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#91AFFF]/40 bg-[#7196FF]/20 text-[#C9DBFF]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold text-[#F5F7FF]">
          Inquiry Received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#A0AAC1]">
          {feedback}
        </p>
        {inquiryId && (
          <div className="mt-4 inline-block rounded-full border border-[rgba(155,180,255,0.2)] bg-[#070C20] px-4 py-1 font-mono text-xs text-[#91AFFF]">
            Reference ID: {inquiryId}
          </div>
        )}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setDescription("");
              setAttachment(null);
            }}
            className="rounded-full border border-[#91AFFF]/35 bg-[#111B38] px-6 py-2.5 text-sm font-medium text-[#F5F7FF] hover:border-[#C9DBFF]"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[rgba(155,180,255,0.16)] bg-[#060B1F] px-4 py-3 text-sm text-[#F5F7FF] placeholder:text-[#69748E] transition focus:border-[#91AFFF] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={markStarted}
      className="glass-surface rounded-2xl p-6 sm:p-8"
      noValidate={false}
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave blank
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium text-[#C9DBFF]">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            placeholder="Alex Rivera"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-[#C9DBFF]">
            Business Email *
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="alex@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-xs font-medium text-[#C9DBFF]">
            Company Name
          </label>
          <input
            id="company"
            type="text"
            placeholder="Company or Studio"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="website" className="block text-xs font-medium text-[#C9DBFF]">
            Website
          </label>
          <input
            id="website"
            type="url"
            placeholder="https://company.com"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="country" className="block text-xs font-medium text-[#C9DBFF]">
            Country
          </label>
          <input
            id="country"
            type="text"
            placeholder="India, United States, UAE, Europe..."
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="serviceCategory"
            className="block text-xs font-medium text-[#C9DBFF]"
          >
            Service Category *
          </label>
          <select
            id="serviceCategory"
            required
            value={serviceCategory}
            onChange={(e) => setServiceCategory(e.target.value)}
            className={inputClass}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#080E24] text-[#F5F7FF]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="block text-xs font-medium text-[#C9DBFF]">
            Project Budget
          </label>
          <select
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClass}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#080E24] text-[#F5F7FF]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className="block text-xs font-medium text-[#C9DBFF]">
            Project Timeline
          </label>
          <select
            id="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={inputClass}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#080E24] text-[#F5F7FF]">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="description" className="block text-xs font-medium text-[#C9DBFF]">
          Project Description *
        </label>
        <textarea
          id="description"
          required
          minLength={15}
          rows={5}
          placeholder="Tell us about your objectives, technical requirements, dataset modality, or creative vision..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="attachment"
          className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[rgba(155,180,255,0.25)] bg-[#060B1F]/70 px-4 py-3 text-xs text-[#A0AAC1] transition hover:border-[#91AFFF]/50"
        >
          <span className="inline-flex items-center gap-2">
            <Paperclip className="h-4 w-4 text-[#91AFFF]" />
            {attachment
              ? `${attachment.name} (${Math.round(attachment.size / 1024)} KB)`
              : "Optional project brief or spec attachment (PDF, DOCX, PNG, ZIP up to 5 MB)"}
          </span>
          <span className="font-mono text-[11px] text-[#91AFFF]">Browse</span>
          <input
            id="attachment"
            type="file"
            className="sr-only"
            onChange={(e) => setAttachment(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-center gap-2.5 rounded-xl border border-red-400/35 bg-red-950/35 px-4 py-3 text-xs text-red-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#69748E]">
          Protected against automated spam. We never share your brief with third
          parties.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7196FF] via-[#91AFFF] to-[#C9DBFF] px-7 py-3.5 text-sm font-semibold text-[#05091C] shadow-[0_0_32px_-8px_rgba(145,175,255,0.7)] transition hover:brightness-110 disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending...
            </>
          ) : (
            <>
              Submit Inquiry <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
