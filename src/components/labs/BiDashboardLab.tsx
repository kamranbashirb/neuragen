"use client";

import React, { useMemo, useState } from "react";
import { BarChart3, Download, Filter, TrendingUp } from "lucide-react";

type Horizon = "30d" | "90d" | "12m";
type ChannelFilter = "all" | "self-serve" | "b2b-annual" | "api-usage";
type CohortFilter = "all" | "q1-ent" | "q2-plg" | "expansion";
type ChartMetric = "revenue" | "retention" | "velocity";

interface BaseRow {
  channel: Exclude<ChannelFilter, "all">;
  channelLabel: string;
  cohort: Exclude<CohortFilter, "all">;
  cohortLabel: string;
  revenue30d: number;
  retention: number;
  velocityDays: number;
  trendPct: string;
  series: number[];
}

const SAMPLE_ROWS: BaseRow[] = [
  {
    channel: "self-serve",
    channelLabel: "Self-Serve SaaS",
    cohort: "q2-plg",
    cohortLabel: "Q2 PLG Cohort",
    revenue30d: 18400,
    retention: 87.5,
    velocityDays: 9,
    trendPct: "+8.2%",
    series: [42, 46, 49, 53, 56, 61, 65, 70],
  },
  {
    channel: "self-serve",
    channelLabel: "Self-Serve SaaS",
    cohort: "expansion",
    cohortLabel: "Expansion Tier",
    revenue30d: 9600,
    retention: 93.2,
    velocityDays: 11,
    trendPct: "+12.4%",
    series: [36, 40, 44, 48, 52, 57, 63, 68],
  },
  {
    channel: "b2b-annual",
    channelLabel: "B2B Annual Plans",
    cohort: "q1-ent",
    cohortLabel: "Q1 Enterprise",
    revenue30d: 21500,
    retention: 96.4,
    velocityDays: 21,
    trendPct: "+16.8%",
    series: [58, 62, 65, 71, 74, 80, 86, 92],
  },
  {
    channel: "b2b-annual",
    channelLabel: "B2B Annual Plans",
    cohort: "expansion",
    cohortLabel: "Expansion Tier",
    revenue30d: 11200,
    retention: 95.1,
    velocityDays: 17,
    trendPct: "+19.0%",
    series: [48, 52, 57, 60, 68, 72, 79, 85],
  },
  {
    channel: "api-usage",
    channelLabel: "API Usage Tier",
    cohort: "q2-plg",
    cohortLabel: "Q2 PLG Cohort",
    revenue30d: 6800,
    retention: 89.0,
    velocityDays: 12,
    trendPct: "+6.5%",
    series: [28, 31, 35, 39, 43, 45, 50, 54],
  },
  {
    channel: "api-usage",
    channelLabel: "API Usage Tier",
    cohort: "q1-ent",
    cohortLabel: "Q1 Enterprise",
    revenue30d: 8900,
    retention: 92.8,
    velocityDays: 15,
    trendPct: "+11.2%",
    series: [35, 38, 42, 46, 51, 56, 61, 66],
  },
];

const HORIZON_MULTIPLIER: Record<Horizon, { mult: number; labels: string[]; title: string }> = {
  "30d": {
    mult: 1,
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"],
    title: "Last 30 Days",
  },
  "90d": {
    mult: 2.9,
    labels: ["M1-A", "M1-B", "M2-A", "M2-B", "M2-C", "M3-A", "M3-B", "M3-C"],
    title: "Last 90 Days",
  },
  "12m": {
    mult: 11.4,
    labels: ["Q1", "Q1+", "Q2", "Q2+", "Q3", "Q3+", "Q4", "Q4+"],
    title: "Last 12 Months",
  },
};

export function BiDashboardLab() {
  const [horizon, setHorizon] = useState<Horizon>("90d");
  const [channel, setChannel] = useState<ChannelFilter>("all");
  const [cohort, setCohort] = useState<CohortFilter>("all");
  const [metric, setMetric] = useState<ChartMetric>("revenue");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const filteredRows = useMemo(
    () =>
      SAMPLE_ROWS.filter(
        (r) =>
          (channel === "all" || r.channel === channel) &&
          (cohort === "all" || r.cohort === cohort)
      ),
    [channel, cohort]
  );

  const hCfg = HORIZON_MULTIPLIER[horizon];

  const totalRevenue = useMemo(
    () =>
      Math.round(
        filteredRows.reduce((acc, r) => acc + r.revenue30d * hCfg.mult, 0)
      ),
    [filteredRows, hCfg.mult]
  );

  const avgRetention = useMemo(() => {
    if (filteredRows.length === 0) return 0;
    const sum = filteredRows.reduce((acc, r) => acc + r.retention, 0);
    return Number((sum / filteredRows.length).toFixed(1));
  }, [filteredRows]);

  const avgVelocity = useMemo(() => {
    if (filteredRows.length === 0) return 0;
    const sum = filteredRows.reduce((acc, r) => acc + r.velocityDays, 0);
    return Math.round(sum / filteredRows.length);
  }, [filteredRows]);

  const chartPoints = useMemo(() => {
    if (filteredRows.length === 0) return [0, 0, 0, 0, 0, 0, 0, 0];
    return Array.from({ length: 8 }).map((_, idx) => {
      if (metric === "revenue") {
        const sum = filteredRows.reduce((acc, r) => acc + r.series[idx], 0);
        return Math.round((sum / filteredRows.length) * (horizon === "12m" ? 1.15 : horizon === "90d" ? 1 : 0.88));
      }
      if (metric === "retention") {
        return Math.round(avgRetention - 4 + idx * 0.6);
      }
      return Math.max(12, Math.round(90 - avgVelocity * 2 + idx * 2.5));
    });
  }, [filteredRows, metric, horizon, avgRetention, avgVelocity]);

  const channelBreakdown = useMemo(() => {
    const groups: Record<string, { label: string; rev: number; trend: string }> = {};
    for (const r of filteredRows) {
      if (!groups[r.channel]) {
        groups[r.channel] = { label: r.channelLabel, rev: 0, trend: r.trendPct };
      }
      groups[r.channel].rev += r.revenue30d * hCfg.mult;
    }
    const total = Object.values(groups).reduce((a, b) => a + b.rev, 0) || 1;
    return Object.entries(groups).map(([key, g]) => ({
      key,
      name: g.label,
      share: Math.round((g.rev / total) * 100),
      revenue: Math.round(g.rev),
      trend: g.trend,
    }));
  }, [filteredRows, hCfg.mult]);

  const downloadCsv = () => {
    const header = "Channel,Cohort,Horizon,SampleRevenueUSD,RetentionPct,PipelineDays,Trend\n";
    const body = filteredRows
      .map(
        (r) =>
          `"${r.channelLabel}","${r.cohortLabel}","${horizon}",${Math.round(r.revenue30d * hCfg.mult)},${r.retention},${r.velocityDays},"${r.trendPct}"`
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meridian-sample-${horizon}-${channel}-${cohort}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const width = 620;
  const height = 210;
  const padX = 24;
  const padY = 20;

  const minVal = Math.min(...chartPoints, 20) - 8;
  const maxVal = Math.max(...chartPoints, 95) + 5;
  const span = Math.max(10, maxVal - minVal);

  const coords = chartPoints.map((val, i) => {
    const x = padX + (i * (width - padX * 2)) / (chartPoints.length - 1);
    const y = height - padY - ((val - minVal) / span) * (height - padY * 2);
    return { x, y, val, label: hCfg.labels[i] };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`;

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="text-xs font-medium text-[#C4ABE4]">
            Interactive Business Dashboard · Sample Data
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
            Filter Cohorts, Channels &amp; Timeframes in Real Time
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-[rgba(196,171,228,0.16)] bg-[#0B061B] p-1">
            {(["30d", "90d", "12m"] as Horizon[]).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizon(h)}
                className={`rounded-full px-3.5 py-1 text-[12px] font-medium transition ${
                  horizon === h
                    ? "bg-[#8B5CF6] text-[#030108]"
                    : "text-[#A89DC2] hover:text-[#FFFFFF]"
                }`}
              >
                {h.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={downloadCsv}
            className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(196,171,228,0.2)] bg-[#0B061B] px-3.5 py-1.5 text-xs font-medium text-[#EDE5FA] transition hover:border-[#C4ABE4]/50"
          >
            <Download className="h-3.5 w-3.5 text-[#C4ABE4]" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Working Filters & Cohort Toggles */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[rgba(196,171,228,0.13)] bg-[#060310] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#C4ABE4]">
            <Filter className="h-3.5 w-3.5" /> CHANNEL:
          </span>
          {(
            [
              { id: "all", label: "All Channels" },
              { id: "self-serve", label: "Self-Serve SaaS" },
              { id: "b2b-annual", label: "B2B Annual" },
              { id: "api-usage", label: "API Usage" },
            ] as { id: ChannelFilter; label: string }[]
          ).map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChannel(ch.id)}
              className={`rounded-full px-3 py-1 text-[11.5px] font-medium transition ${
                channel === ch.id
                  ? "bg-[#C4ABE4]/25 text-[#FFFFFF] ring-1 ring-[#C4ABE4]/50"
                  : "bg-[#0B061B] text-[#A89DC2] hover:text-[#FFFFFF]"
              }`}
            >
              {ch.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] text-[#C4ABE4]">COHORT:</span>
          {(
            [
              { id: "all", label: "All" },
              { id: "q1-ent", label: "Q1 Enterprise" },
              { id: "q2-plg", label: "Q2 PLG" },
              { id: "expansion", label: "Expansion" },
            ] as { id: CohortFilter; label: string }[]
          ).map((co) => (
            <button
              key={co.id}
              type="button"
              onClick={() => setCohort(co.id)}
              className={`rounded-full px-3 py-1 text-[11.5px] font-medium transition ${
                cohort === co.id
                  ? "bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-400/45"
                  : "bg-[#0B061B] text-[#A89DC2] hover:text-[#FFFFFF]"
              }`}
            >
              {co.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#090517]/90 p-4">
          <div className="text-[12px] text-[#A89DC2]">Filtered Sample Revenue</div>
          <div className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            ${totalRevenue.toLocaleString()}
          </div>
          <div className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#C4ABE4]">
            <TrendingUp className="h-3.5 w-3.5" />
            {filteredRows.length} active cohort slice{filteredRows.length === 1 ? "" : "s"}
          </div>
        </div>

        <div className="rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#090517]/90 p-4">
          <div className="text-[12px] text-[#A89DC2]">Retention Cohort Avg</div>
          <div className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            {avgRetention}%
          </div>
          <div className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#C4ABE4]">
            <TrendingUp className="h-3.5 w-3.5" />
            {cohort === "all" ? "Across all cohorts" : "Filtered cohort slice"}
          </div>
        </div>

        <div className="rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#090517]/90 p-4">
          <div className="text-[12px] text-[#A89DC2]">Pipeline Velocity</div>
          <div className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            {avgVelocity} days
          </div>
          <div className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#C4ABE4]">
            <TrendingUp className="h-3.5 w-3.5" />
            Median deal cycle ({hCfg.title})
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Interactive Area Chart */}
        <div className="rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#090517]/90 p-4 sm:p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-medium text-[#FFFFFF]">
              <BarChart3 className="h-4 w-4 text-[#C4ABE4]" />
              Trajectory ({hCfg.title})
            </span>

            <div className="flex items-center gap-2">
              {(
                [
                  { id: "revenue", label: "Revenue Index" },
                  { id: "retention", label: "Retention %" },
                  { id: "velocity", label: "Velocity Score" },
                ] as { id: ChartMetric; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMetric(m.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                    metric === m.id
                      ? "bg-[#26164A] text-[#EDE5FA] ring-1 ring-[#C4ABE4]/40"
                      : "text-[#70648A] hover:text-[#EDE5FA]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
              {hoverIdx !== null && (
                <span className="font-mono text-xs text-[#EDE5FA]">
                  {coords[hoverIdx].label}: {coords[hoverIdx].val}
                  {metric === "retention" ? "%" : ""}
                </span>
              )}
            </div>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="mt-4 block h-auto w-full overflow-visible"
            role="img"
            aria-label="Demonstration KPI trend chart"
          >
            <defs>
              <linearGradient id="biArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(139,92,246,0.42)" />
                <stop offset="100%" stopColor="rgba(139,92,246,0.0)" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((pct) => (
              <line
                key={pct}
                x1={padX}
                y1={height * pct}
                x2={width - padX}
                y2={height * pct}
                stroke="rgba(196,171,228,0.09)"
              />
            ))}
            <path d={areaPath} fill="url(#biArea)" />
            <path
              d={linePath}
              fill="none"
              stroke="#C4ABE4"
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
                  fill={hoverIdx === idx ? "#FFFFFF" : "#8B5CF6"}
                  stroke="#030108"
                  strokeWidth="2"
                />
                <text
                  x={c.x}
                  y={height - 2}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#70648A"
                  fontFamily="monospace"
                >
                  {c.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Channel Attribution */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#090517]/90 p-4 sm:p-5 lg:col-span-4">
          <div>
            <div className="text-sm font-medium text-[#FFFFFF]">
              Filtered Channel Attribution
            </div>
            <p className="mt-1 text-xs text-[#70648A]">
              Updates live as you toggle channel and cohort filters
            </p>
            <div className="mt-5 space-y-4">
              {channelBreakdown.map((seg) => (
                <div key={seg.key}>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#FFFFFF]">{seg.name}</span>
                    <span className="font-mono text-xs text-[#C4ABE4]">
                      {seg.share}% · ${seg.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#26164A]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EDE5FA] transition-all duration-500"
                      style={{ width: `${seg.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[rgba(196,171,228,0.1)] pt-3 text-[11px] text-[#70648A]">
            Sample dataset · {filteredRows.length} segments shown
          </div>
        </div>
      </div>
    </div>
  );
}
