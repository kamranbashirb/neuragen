"use client";

import React, { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";

export function DesignSystemLab() {
  const [fidelity, setFidelity] = useState<"wireframe" | "ui">("ui");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="glass-surface rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.12)] pb-4">
        <div>
          <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
            PRODUCT DESIGN & RESPONSIVE UI LAB
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
            From Information Architecture to Refined Interface
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-full border border-[rgba(255,255,255,0.16)] bg-[#111112] p-1 text-xs">
            <button
              type="button"
              onClick={() => setFidelity("wireframe")}
              className={`rounded-full px-3 py-1 font-medium transition ${
                fidelity === "wireframe" ? "bg-[#F5F5F7] text-black" : "text-[#A1A1A6]"
              }`}
            >
              Wireframe
            </button>
            <button
              type="button"
              onClick={() => setFidelity("ui")}
              className={`rounded-full px-3 py-1 font-medium transition ${
                fidelity === "ui" ? "bg-[#F5F5F7] text-black" : "text-[#A1A1A6]"
              }`}
            >
              Final UI
            </button>
          </div>

          <div className="flex rounded-full border border-[rgba(255,255,255,0.16)] bg-[#111112] p-1 text-xs">
            <button
              type="button"
              aria-label="Desktop preview"
              onClick={() => setViewport("desktop")}
              className={`rounded-full p-1.5 transition ${
                viewport === "desktop" ? "bg-[#1D1D1F] text-[#E5E5EA]" : "text-[#86868B]"
              }`}
            >
              <Monitor className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Mobile preview"
              onClick={() => setViewport("mobile")}
              className={`rounded-full p-1.5 transition ${
                viewport === "mobile" ? "bg-[#1D1D1F] text-[#E5E5EA]" : "text-[#86868B]"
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
              ? "border-dashed border-[#86868B]/50 bg-[#000000]"
              : "border-[rgba(255,255,255,0.2)] bg-[#111112]"
          } p-5`}
        >
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.1)] pb-3">
            <div className="text-xs font-semibold text-[#FFFFFF]">
              {fidelity === "wireframe" ? "[BRAND LOGO]" : "NEXUS WORKSPACE"}
            </div>
            <div className="rounded-full border border-[rgba(255,255,255,0.2)] px-2.5 py-0.5 text-[11px] text-[#E5E5EA]">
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
                    ? "border border-dashed border-[#86868B]/40 bg-transparent"
                    : "border border-[rgba(255,255,255,0.14)] bg-[#161617]"
                }`}
              >
                <div className="text-[11px] text-[#86868B]">{item.title}</div>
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
