"use client";

import React, { useState } from "react";
import { CheckCircle2, Download, FileCheck2, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface FreeResource {
  id: "annotation-qa-checklist" | "game-audio-spec-template";
  badge: string;
  title: string;
  description: string;
  format: string;
  fileName: string;
}

const FREE_RESOURCES: FreeResource[] = [
  {
    id: "annotation-qa-checklist",
    badge: "DATA & VISION TOOLKIT",
    title: "Computer Vision Annotation QA Checklist",
    description:
      "Our 16-point pre-training audit covering 200-frame calibration, pixel padding tolerances, occlusion flags, and COCO/YOLO schema checks.",
    format: "Markdown / Printable Spec",
    fileName: "neuragen-annotation-qa-checklist.md",
  },
  {
    id: "game-audio-spec-template",
    badge: "GAME AUDIO BLUEPRINT",
    title: "Interactive Game Audio & Wwise/FMOD Spec Template",
    description:
      "Production template covering LUFS loudness targets, RTPC intensity curves, adaptive stem tables, naming schemas, and voice budgets.",
    format: "Markdown / Studio Template",
    fileName: "neuragen-game-audio-spec-template.md",
  },
];

export function ResourceLeadMagnet() {
  const [selectedId, setSelectedId] = useState<FreeResource["id"]>(
    "annotation-qa-checklist"
  );
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unlockedUrls, setUnlockedUrls] = useState<Record<string, string>>({});

  const triggerDownload = (url: string, fileName: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/resource-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, resourceId: selectedId }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        downloadUrl?: string;
        error?: string;
      };
      if (!res.ok || !json.downloadUrl) {
        setError(json.error || "Please enter a valid work email.");
        return;
      }
      const chosen = FREE_RESOURCES.find((r) => r.id === selectedId)!;
      setUnlockedUrls((prev) => ({ ...prev, [selectedId]: json.downloadUrl! }));
      trackEvent("resource_download", { resource: selectedId });
      triggerDownload(json.downloadUrl, chosen.fileName);
    } catch {
      setError("Network error preparing download. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const activeResource =
    FREE_RESOURCES.find((r) => r.id === selectedId) ?? FREE_RESOURCES[0];
  const unlockedUrl = unlockedUrls[selectedId];

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
            FREE STUDIO TEMPLATES &amp; CHECKLISTS
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            Download Practical Engineering &amp; Audio Specs
          </h2>
        </div>
        <FileCheck2 className="h-6 w-6 text-[#C4ABE4]" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {FREE_RESOURCES.map((res) => {
            const active = res.id === selectedId;
            return (
              <button
                key={res.id}
                type="button"
                onClick={() => {
                  setSelectedId(res.id);
                  setError("");
                }}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition ${
                  active
                    ? "border-[#C4ABE4] bg-[#26164A]/90 shadow-[0_0_24px_-10px_rgba(196,171,228,0.45)]"
                    : "border-[rgba(196,171,228,0.14)] bg-[#060310] hover:border-[#C4ABE4]/40"
                }`}
              >
                <div>
                  <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
                    {res.badge}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#FFFFFF]">
                    {res.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A89DC2]">
                    {res.description}
                  </p>
                </div>
                <div className="mt-4 border-t border-[rgba(196,171,228,0.1)] pt-3 font-mono text-[10.5px] text-[#EDE5FA]">
                  {res.format}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col justify-center rounded-2xl border border-[rgba(196,171,228,0.16)] bg-[#030108] p-5 sm:p-6 lg:col-span-5">
          <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
            SELECTED DOWNLOAD
          </div>
          <div className="mt-1.5 font-display text-base font-semibold text-[#FFFFFF]">
            {activeResource.title}
          </div>

          {unlockedUrl ? (
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/30 px-3.5 py-2.5 text-xs text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Unlocked! Your download started automatically.
              </div>
              <button
                type="button"
                onClick={() =>
                  triggerDownload(unlockedUrl, activeResource.fileName)
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C4ABE4]/45 bg-[#26164A] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:border-[#EDE5FA]"
              >
                <Download className="h-3.5 w-3.5 text-[#C4ABE4]" />
                Download Again ({activeResource.fileName})
              </button>
            </div>
          ) : (
            <form onSubmit={handleDownload} className="mt-4 space-y-3">
              <label htmlFor="resource-email" className="block text-xs text-[#A89DC2]">
                Enter your work email to unlock instant download:
              </label>
              <input
                id="resource-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-[rgba(196,171,228,0.18)] bg-[#0B061B] px-3.5 py-2.5 text-xs text-[#FFFFFF] placeholder:text-[#70648A] focus:border-[#C4ABE4] focus:outline-none"
              />
              {error && (
                <p className="text-xs text-amber-300" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#C4ABE4] to-[#EDE5FA] px-5 py-2.5 text-xs font-semibold text-[#030108] transition hover:brightness-110 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> Preparing...
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" /> Get Free Template
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
