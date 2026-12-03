"use client";

import React, { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";

export function DesignSystemLab() {
  const [fidelity, setFidelity] = useState<"wireframe" | "ui">("ui");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="glass-surface rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-4">
        <div>
          <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
            PRODUCT DESIGN & RESPONSIVE UI LAB
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
            From Information Architecture to Refined Interface
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-full border border-[rgba(196,171,228,0.16)] bg-[#0B061B] p-1 text-xs">
            <button
              type="button"
              onClick={() => setFidelity("wireframe")}
              className={`rounded-full px-3 py-1 font-medium transition ${
                fidelity === "wireframe" ? "bg-[#C4ABE4] text-[#030108]" : "text-[#A89DC2]"
              }`}
            >
              Wireframe
            </button>
            <button
              type="button"
              onClick={() => setFidelity("ui")}
              className={`rounded-full px-3 py-1 font-medium transition ${
                fidelity === "ui" ? "bg-[#8B5CF6] text-[#030108]" : "text-[#A89DC2]"
              }`}
            >
              Final UI
            </button>
          </div>

          <div className="flex rounded-full border border-[rgba(196,171,228,0.16)] bg-[#0B061B] p-1 text-xs">
            <button
              type="button"
              aria-label="Desktop preview"
              onClick={() => setViewport("desktop")}
              className={`rounded-full p-1.5 transition ${
                viewport === "desktop" ? "bg-[#26164A] text-[#C4ABE4]" : "text-[#70648A]"
              }`}
            >
              <Monitor className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Mobile preview"
              onClick={() => setViewport("mobile")}
              className={`rounded-full p-1.5 transition ${
                viewport === "mobile" ? "bg-[#26164A] text-[#C4ABE4]" : "text-[#70648A]"
              }`}
            >
              <Smartphone className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <div
          className={`w-full overflow-hidden rounded-xl border transition-all duration-300 ${
            viewport === "mobile" ? "max-w-[360px]" : "max-w-full"
          } ${
            fidelity === "wireframe"
              ? "border-dashed border-[#70648A]/50 bg-[#030108]"
              : "border-[rgba(196,171,228,0.2)] bg-[#0B061B]"
          } p-5`}
        >
          <div className="flex items-center justify-between border-b border-[rgba(196,171,228,0.1)] pb-3">
            <div className="text-xs font-semibold text-[#FFFFFF]">
              {fidelity === "wireframe" ? "[BRAND LOGO]" : "NEXUS WORKSPACE"}
            </div>
            <div className="rounded-full border border-[rgba(196,171,228,0.2)] px-2.5 py-0.5 text-[11px] text-[#C4ABE4]">
              {fidelity === "wireframe" ? "[PRIMARY CTA]" : "Deploy Release"}
            </div>
          </div>

          <div
            className={`mt-4 grid gap-3 ${
              viewport === "mobile" ? "grid-cols-1" : "grid-cols-3"
            }`}
          >
            {[
              { title: "Active Environments", val: "Production" },
              { title: "Schema Health", val: "Validated" },
              { title: "Design Tokens", val: "WCAG AA" },
            ].map((item) => (
              <div
                key={item.title}
                className={`rounded-lg p-3.5 ${
                  fidelity === "wireframe"
                    ? "border border-dashed border-[#70648A]/40 bg-transparent"
                    : "border border-[rgba(196,171,228,0.14)] bg-[#120A27]"
                }`}
              >
                <div className="text-[11px] text-[#70648A]">{item.title}</div>
                <div className="mt-1 text-sm font-semibold text-[#FFFFFF]">
                  {fidelity === "wireframe" ? "Placeholder Metric" : item.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
