"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Clock, DollarSign, TrendingUp } from "lucide-react";

export function AiRoiCalculator() {
  const [teamSize, setTeamSize] = useState(8);
  const [hoursPerWeek, setHoursPerWeek] = useState(6);
  const [hourlyRate, setHourlyRate] = useState(55);
  const [automationPct, setAutomationPct] = useState(60);
  const [buildCost, setBuildCost] = useState(8500);

  const stats = useMemo(() => {
    const weeklyManualHours = teamSize * hoursPerWeek;
    const weeklySavedHours = weeklyManualHours * (automationPct / 100);
    const monthlySavedHours = Math.round(weeklySavedHours * 4.33);
    const annualSavedHours = Math.round(weeklySavedHours * 52);
    const monthlySavings = Math.round(monthlySavedHours * hourlyRate);
    const annualSavings = Math.round(annualSavedHours * hourlyRate);
    const paybackMonths =
      monthlySavings > 0 ? Number((buildCost / monthlySavings).toFixed(1)) : 0;
    const netYearOne = annualSavings - buildCost;
    const roiPct =
      buildCost > 0 ? Math.round((netYearOne / buildCost) * 100) : 0;

    return {
      monthlySavedHours,
      annualSavedHours,
      monthlySavings,
      annualSavings,
      paybackMonths,
      netYearOne,
      roiPct,
    };
  }, [teamSize, hoursPerWeek, hourlyRate, automationPct, buildCost]);

  const brief = useMemo(
    () =>
      `[AI Automation ROI Estimate]\n• Team Size: ${teamSize} people\n• Manual Work: ${hoursPerWeek} hrs/person/week at $${hourlyRate}/hr\n• Target Automation Coverage: ${automationPct}%\n• Estimated Savings: ${stats.monthlySavedHours.toLocaleString()} hrs/mo (~$${stats.annualSavings.toLocaleString()}/yr)\n• Estimated Payback: ${stats.paybackMonths} months\n\nWorkflow we want to automate: `,
    [automationPct, hourlyRate, hoursPerWeek, stats, teamSize]
  );

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.12)] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#E5E5EA]">
            <Calculator className="h-3.5 w-3.5" /> AI AUTOMATION ROI CALCULATOR
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            Estimate Hours &amp; Cost Saved From Workflow Automation
          </h2>
        </div>
        <span className="rounded-full border border-[rgba(255,255,255,0.2)] bg-[#0D0D0E] px-3 py-1 font-mono text-[11px] text-[#A1A1A6]">
          Live Financial Model
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sliders */}
        <div className="space-y-5 lg:col-span-6">
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-team" className="font-medium text-[#F5F5F7]">
                Team members doing manual workflow
              </label>
              <span className="font-mono font-semibold text-[#FFFFFF]">
                {teamSize} people
              </span>
            </div>
            <input
              id="roi-team"
              type="range"
              min={1}
              max={100}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="mt-2 w-full accent-[#2997FF]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-hours" className="font-medium text-[#F5F5F7]">
                Manual hours per person / week
              </label>
              <span className="font-mono font-semibold text-[#FFFFFF]">
                {hoursPerWeek} hrs/wk
              </span>
            </div>
            <input
              id="roi-hours"
              type="range"
              min={1}
              max={35}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="mt-2 w-full accent-[#2997FF]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-rate" className="font-medium text-[#F5F5F7]">
                Blended loaded hourly cost
              </label>
              <span className="font-mono font-semibold text-[#FFFFFF]">
                ${hourlyRate}/hr
              </span>
            </div>
            <input
              id="roi-rate"
              type="range"
              min={15}
              max={180}
              step={5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="mt-2 w-full accent-[#2997FF]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-coverage" className="font-medium text-[#F5F5F7]">
                Realistic automation coverage (rest stays human-reviewed)
              </label>
              <span className="font-mono font-semibold text-[#FFFFFF]">
                {automationPct}%
              </span>
            </div>
            <input
              id="roi-coverage"
              type="range"
              min={20}
              max={85}
              step={5}
              value={automationPct}
              onChange={(e) => setAutomationPct(Number(e.target.value))}
              className="mt-2 w-full accent-[#2997FF]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="roi-build" className="font-medium text-[#F5F5F7]">
                Estimated pilot &amp; automation build budget
              </label>
              <span className="font-mono font-semibold text-[#FFFFFF]">
                ${buildCost.toLocaleString()}
              </span>
            </div>
            <input
              id="roi-build"
              type="range"
              min={2500}
              max={40000}
              step={500}
              value={buildCost}
              onChange={(e) => setBuildCost(Number(e.target.value))}
              className="mt-2 w-full accent-[#2997FF]"
            />
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col justify-between rounded-2xl border border-[rgba(255,255,255,0.18)] bg-[#000000] p-5 sm:p-6 lg:col-span-6">
          <div>
            <span className="font-mono-tech text-[10px] text-[#E5E5EA]">
              PROJECTED AUTOMATION IMPACT
            </span>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#111112] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#A1A1A6]">
                  <DollarSign className="h-3.5 w-3.5 text-[#E5E5EA]" />
                  Annual Gross Savings
                </div>
                <div className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
                  ${stats.annualSavings.toLocaleString()}
                </div>
                <div className="mt-1 text-[11px] text-[#86868B]">
                  ~${stats.monthlySavings.toLocaleString()} / month
                </div>
              </div>

              <div className="rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#111112] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#A1A1A6]">
                  <Clock className="h-3.5 w-3.5 text-[#E5E5EA]" />
                  Time Reclaimed
                </div>
                <div className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
                  {stats.annualSavedHours.toLocaleString()} hrs/yr
                </div>
                <div className="mt-1 text-[11px] text-[#86868B]">
                  {stats.monthlySavedHours.toLocaleString()} hrs / month freed
                </div>
              </div>

              <div className="rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#111112] p-4">
                <div className="flex items-center gap-1.5 text-xs text-[#A1A1A6]">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-300" />
                  Estimated Payback
                </div>
                <div className="mt-1.5 font-display text-2xl font-semibold text-emerald-300">
                  {stats.paybackMonths} mos
                </div>
                <div className="mt-1 text-[11px] text-[#86868B]">
                  To recoup ${buildCost.toLocaleString()} build cost
                </div>
              </div>

              <div className="rounded-xl border border-[rgba(255,255,255,0.14)] bg-[#111112] p-4">
                <div className="text-xs text-[#A1A1A6]">Year-1 Net ROI</div>
                <div
                  className={`mt-1.5 font-display text-2xl font-semibold ${
                    stats.roiPct >= 0 ? "text-[#F5F5F7]" : "text-amber-300"
                  }`}
                >
                  {stats.roiPct > 0 ? "+" : ""}
                  {stats.roiPct}%
                </div>
                <div className="mt-1 text-[11px] text-[#86868B]">
                  Net ${stats.netYearOne.toLocaleString()} after build
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#A1A1A6]">
              Note: Assumes {100 - automationPct}% of exceptions remain in a
              human-in-the-loop review queue. Actual LLM API inference costs are
              typically a fraction of labor savings; check our Token Cost
              Estimator below to verify.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href={`/contact?service=${encodeURIComponent(
                "AI Automation"
              )}&brief=${encodeURIComponent(brief)}#quote-form`}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0071E3] via-[#2997FF] to-[#F5F5F7] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_0_28px_-8px_rgba(255,255,255,0.75)] transition hover:brightness-110"
            >
              Scope This Automation With NeuraGen <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
