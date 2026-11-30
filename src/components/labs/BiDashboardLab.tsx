"use client";

import React, { useState } from "react";
import { BarChart3, TrendingUp } from "lucide-react";

type Horizon = "30d" | "90d" | "12m";

const DEMO_SERIES: Record<
  Horizon,
  {
    label: string;
    kpis: { title: string; value: string; delta: string }[];
    points: number[];
    months: string[];
    segments: { name: string; share: number; trend: string }[];
  }
> = {
  "30d": {
    label: "Last 30 Days (Sample Data)",
    kpis: [
      { title: "Sample Revenue", value: "\$48,200", delta: "+11.4% vs prior" },
      { title: "Pipeline Velocity", value: "14 days", delta: "-3 days cycle" },
      { title: "Retention Cohort", value: "91.8%", delta: "Stable cohort" },
    ],
    points: [54, 60, 58, 66, 72, 70, 81, 88],
    months: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
    segments: [
      { name: "Self-Serve SaaS", share: 46, trend: "+8.2%" },
      { name: "B2B Annual Plans", share: 37, trend: "+14.0%" },
      { name: "API Usage Tier", share: 17, trend: "+5.1%" },
    ],
  },
  "90d": {
    label: "Last 90 Days (Sample Data)",
    kpis: [
      { title: "Sample Revenue", value: "\$142,900", delta: "+16.2% vs prior" },
      { title: "Pipeline Velocity", value: "16 days", delta: "-2 days cycle" },
      { title: "Retention Cohort", value: "89.4%", delta: "+2.1% lift" },
    ],
    points: [42, 48, 55, 61, 59, 73, 79, 86],
    months: ["M1-A", "M1-B", "M2-A", "M2-B", "M2-C", "M3-A", "M3-B", "M3-C"],
    segments: [
      { name: "Self-Serve SaaS", share: 42, trend: "+10.5%" },
      { name: "B2B Annual Plans", share: 41, trend: "+19.4%" },
      { name: "API Usage Tier", share: 17, trend: "+7.8%" },
    ],
  },
  "12m": {
    label: "Last 12 Months (Sample Data)",
    kpis: [
      { title: "Sample Revenue", value: "\$584,000", delta: "+28.5% YoY" },
      { title: "Pipeline Velocity", value: "18 days", delta: "-5 days YoY" },
      { title: "Retention Cohort", value: "88.2%", delta: "+4.6% YoY" },
    ],
    points: [32, 38, 45, 51, 58, 67, 77, 92],
    months: ["Q1", "Q1+", "Q2", "Q2+", "Q3", "Q3+", "Q4", "Q4+"],
    segments: [
      { name: "Self-Serve SaaS", share: 39, trend: "+18.1%" },
      { name: "B2B Annual Plans", share: 44, trend: "+34.2%" },
      { name: "API Usage Tier", share: 17, trend: "+12.4%" },
    ],
  },
};

export function BiDashboardLab() {
  const [horizon, setHorizon] = useState<Horizon>("90d");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const data = DEMO_SERIES[horizon];

  const width = 620;
  const height = 210;
  const padX = 24;
  const padY = 20;

  const coords = data.points.map((val, i) => {
    const x = padX + (i * (width - padX * 2)) / (data.points.length - 1);
    const y = height - padY - ((val - 20) / 85) * (height - padY * 2);
    return { x, y, val, label: data.months[i] };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`;

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(155,180,255,0.12)] pb-5">
        <div>
          <span className="font-mono-tech text-[11px] text-[#91AFFF]">
            INTERACTIVE BI DASHBOARD PREVIEW · CONCEPTUAL DEMO DATA
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#F5F7FF]">
            Meridian Executive Analytics Cockpit
          </h3>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-[rgba(155,180,255,0.16)] bg-[#080E24] p-1">
          {(["30d", "90d", "12m"] as Horizon[]).map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHorizon(h)}
              className={`rounded-full px-3.5 py-1 text-[12px] font-medium transition ${
                horizon === h
                  ? "bg-[#7196FF] text-[#05091C]"
                  : "text-[#A0AAC1] hover:text-[#F5F7FF]"
              }`}
            >
              {h.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {data.kpis.map((kpi) => (
          <div
            key={kpi.title}
            className="rounded-xl border border-[rgba(155,180,255,0.12)] bg-[#070C20]/90 p-4"
          >
            <div className="text-[12px] text-[#A0AAC1]">{kpi.title}</div>
            <div className="mt-1.5 font-display text-2xl font-semibold text-[#F5F7FF]">
              {kpi.value}
            </div>
            <div className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#91AFFF]">
              <TrendingUp className="h-3.5 w-3.5" />
              {kpi.delta}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Interactive Area Chart */}
        <div className="rounded-xl border border-[rgba(155,180,255,0.12)] bg-[#070C20]/90 p-4 sm:p-5 lg:col-span-8">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-medium text-[#F5F7FF]">
              <BarChart3 className="h-4 w-4 text-[#91AFFF]" />
              Performance Trajectory ({data.label})
            </span>
            {hoverIdx !== null && (
              <span className="font-mono text-xs text-[#C9DBFF]">
                {coords[hoverIdx].label}: Index {coords[hoverIdx].val}
              </span>
            )}
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="mt-4 block h-auto w-full overflow-visible"
            role="img"
            aria-label="Demonstration KPI trend chart"
          >
            <defs>
              <linearGradient id="biArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(113,150,255,0.42)" />
                <stop offset="100%" stopColor="rgba(113,150,255,0.0)" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((pct) => (
              <line
                key={pct}
                x1={padX}
                y1={height * pct}
                x2={width - padX}
                y2={height * pct}
                stroke="rgba(145,175,255,0.09)"
              />
            ))}
            <path d={areaPath} fill="url(#biArea)" />
            <path
              d={linePath}
              fill="none"
              stroke="#91AFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {coords.map((c, idx) => (
              <g
                key={c.label}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={hoverIdx === idx ? 6 : 4}
                  fill={hoverIdx === idx ? "#F5F7FF" : "#7196FF"}
                  stroke="#05091C"
                  strokeWidth="2"
                />
                <text
                  x={c.x}
                  y={height - 2}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#69748E"
                  fontFamily="monospace"
                >
                  {c.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Segment Attribution */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(155,180,255,0.12)] bg-[#070C20]/90 p-4 sm:p-5 lg:col-span-4">
          <div>
            <div className="text-sm font-medium text-[#F5F7FF]">
              Channel Attribution
            </div>
            <p className="mt-1 text-xs text-[#69748E]">
              Illustrative sample breakdown for interface preview
            </p>
            <div className="mt-5 space-y-4">
              {data.segments.map((seg) => (
                <div key={seg.name}>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#F5F7FF]">{seg.name}</span>
                    <span className="font-mono text-xs text-[#91AFFF]">
                      {seg.share}% ({seg.trend})
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#111B38]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#7196FF] to-[#C9DBFF] transition-all duration-500"
                      style={{ width: `${seg.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[rgba(155,180,255,0.1)] pt-3 font-mono-tech text-[10px] text-[#69748E]">
            LABELED DEMONSTRATION DATASET
          </div>
        </div>
      </div>
    </div>
  );
}
