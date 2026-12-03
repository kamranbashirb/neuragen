import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  AudioWaveform,
  BarChart3,
  Calculator,
  Coins,
  GitBranch,
  Terminal,
} from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { AiApproachDecisionTree } from "@/components/tools/AiApproachDecisionTree";
import { AiRoiCalculator } from "@/components/tools/AiRoiCalculator";
import { AudioNamingGenerator } from "@/components/tools/AudioNamingGenerator";
import { PromptTesterTool } from "@/components/tools/PromptTesterTool";
import { TokenCostEstimator } from "@/components/tools/TokenCostEstimator";

export const metadata: Metadata = {
  title: "Free AI, Data & Game Audio Tools — ROI Calculator, Decision Tree & Generators",
  description:
    "Bookmarkable free engineering & audio tools from NeuraGen: AI Automation ROI Calculator, RAG vs Fine-Tuning vs Agents Decision Tree, Token Cost Estimator, Prompt Tester, and Wwise/FMOD Naming Generator.",
  alternates: { canonical: "/tools" },
};

const TOOL_ANCHORS = [
  {
    href: "#roi-calculator",
    label: "AI ROI Calculator",
    desc: "Savings & payback",
    icon: Calculator,
  },
  {
    href: "#decision-tree",
    label: "AI Approach Tree",
    desc: "RAG vs Fine-Tune vs Agents",
    icon: GitBranch,
  },
  {
    href: "#token-estimator",
    label: "Token Cost Estimator",
    desc: "Monthly LLM spend",
    icon: Coins,
  },
  {
    href: "#prompt-tester",
    label: "Prompt Tester",
    desc: "Variables & guardrails",
    icon: Terminal,
  },
  {
    href: "#audio-naming",
    label: "Wwise/FMOD Generator",
    desc: "Audio event specs",
    icon: AudioWaveform,
  },
];

export default function FreeToolsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Free Tools", path: "/tools" },
        ])}
      />

      <section className="relative overflow-hidden pb-14 pt-36 sm:pt-44">
        <EclipseBackdrop variant="compact" />
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
          <span className="text-xs font-medium text-[#C4ABE4]">
            Free studio tools
          </span>
          <h1 className="text-hero mt-4 max-w-4xl text-[#FFFFFF]">
            Practical Tools Worth{" "}
            <span className="text-luminous">Bookmarking.</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-[#A89DC2]">
            Interactive calculators, architecture decision trees, prompt &amp;
            token utilities, and Wwise/FMOD naming generators built for product,
            AI, data, and game audio teams.
          </p>

          {/* Quick Jump Strip */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TOOL_ANCHORS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="glass-card group flex items-center gap-3 rounded-2xl p-4 transition hover:border-[#C4ABE4]/50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C4ABE4]/30 bg-[#26164A] text-[#C4ABE4]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-display text-sm font-semibold text-[#FFFFFF] group-hover:text-[#EDE5FA]">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[#A89DC2]">{item.desc}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[rgba(196,171,228,0.12)] bg-[#030108] py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-5 sm:px-8">
          <div id="roi-calculator" className="scroll-mt-24">
            <AiRoiCalculator />
          </div>

          <div id="decision-tree" className="scroll-mt-24">
            <AiApproachDecisionTree />
          </div>

          <div id="token-estimator" className="scroll-mt-24">
            <TokenCostEstimator />
          </div>

          <div id="prompt-tester" className="scroll-mt-24">
            <PromptTesterTool />
          </div>

          <div id="audio-naming" className="scroll-mt-24">
            <AudioNamingGenerator />
          </div>

          {/* Link to BI Dashboard Template Gallery */}
          <div className="glass-surface flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C4ABE4]/35 bg-[#26164A] text-[#C4ABE4]">
                <BarChart3 className="h-5 w-5" />
              </span>
              <div>
                <span className="font-mono-tech text-[10.5px] text-[#C4ABE4]">
                  DASHBOARD TEMPLATE GALLERY
                </span>
                <h2 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
                  Looking for Downloadable BI Dashboard Templates?
                </h2>
                <p className="mt-1 text-sm text-[#A89DC2]">
                  Explore our Meridian Executive BI Cockpit flagship and
                  download canonical JSON + SQL templates for SaaS, AI, and
                  RevOps analytics.
                </p>
              </div>
            </div>
            <Link
              href="/templates"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-6 py-3 text-sm font-semibold text-[#030108] hover:brightness-110"
            >
              Open Template Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
