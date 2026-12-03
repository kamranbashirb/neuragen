"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  AudioWaveform,
  BarChart3,
  BrainCircuit,
  ScanEye,
} from "lucide-react";
import { AnnotationStudioLab } from "./labs/AnnotationStudioLab";
import { BiDashboardLab } from "./labs/BiDashboardLab";
import { EchoesAdaptiveAudioLab } from "./labs/EchoesAdaptiveAudioLab";
import { HeliosCopilotDemo } from "./labs/HeliosCopilotDemo";

type DemoId = "helios" | "visionguard" | "meridian" | "echoes";

const DEMOS: {
  id: DemoId;
  label: string;
  subtitle: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "helios",
    label: "Helios Assistant",
    subtitle: "Ask questions over sample docs",
    href: "/work/neural-knowledge-copilot",
    icon: BrainCircuit,
  },
  {
    id: "visionguard",
    label: "VisionGuard",
    subtitle: "Draw boxes & check quality",
    href: "/work/visionguard-annotation-pipeline",
    icon: ScanEye,
  },
  {
    id: "meridian",
    label: "Meridian Dashboard",
    subtitle: "Explore filters & cohorts",
    href: "/work/meridian-bi-telemetry",
    icon: BarChart3,
  },
  {
    id: "echoes",
    label: "Echoes of Eclipse",
    subtitle: "Slide from calm to combat music",
    href: "/work/echoes-interactive-audio",
    icon: AudioWaveform,
  },
];

export function WorkInteractiveShowcase() {
  const [active, setActive] = useState<DemoId>("echoes");
  const current = DEMOS.find((d) => d.id === active) ?? DEMOS[0];

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-medium text-[#C4ABE4]">
            Interactive previews
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#FFFFFF] sm:text-3xl">
            Try Our Work Firsthand
          </h2>
        </div>
        <Link
          href={current.href}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C4ABE4] hover:text-[#EDE5FA]"
        >
          Open full {current.label} case study <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DEMOS.map((demo) => {
          const Icon = demo.icon;
          const isSelected = demo.id === active;
          return (
            <button
              key={demo.id}
              type="button"
              onClick={() => setActive(demo.id)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-[#C4ABE4]/65 bg-[#26164A] shadow-[0_0_28px_-10px_rgba(196,171,228,0.45)]"
                  : "border-[rgba(196,171,228,0.13)] bg-[#0B061B]/80 hover:border-[#C4ABE4]/35"
              }`}
            >
              <span
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                  isSelected
                    ? "border-[#C4ABE4] bg-[#8B5CF6]/20 text-[#EDE5FA]"
                    : "border-[rgba(196,171,228,0.16)] bg-[#030108] text-[#C4ABE4]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-sm font-semibold text-[#FFFFFF]">
                  {demo.label}
                </div>
                <div className="mt-0.5 text-xs text-[#A89DC2]">{demo.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div>
        {active === "helios" && <HeliosCopilotDemo />}
        {active === "visionguard" && <AnnotationStudioLab defaultMode="draw" />}
        {active === "meridian" && <BiDashboardLab />}
        {active === "echoes" && <EchoesAdaptiveAudioLab />}
      </div>
    </div>
  );
}
