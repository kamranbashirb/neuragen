"use client";

import React, { useMemo, useState } from "react";
import { AudioWaveform, Check, Copy, Download, Plus, Trash2 } from "lucide-react";

type Middleware = "Wwise" | "FMOD";
type EventKind = "Play" | "Stop" | "RTPC" | "State" | "Switch" | "Bus";

const CATEGORIES = ["WPN", "UI", "AMB", "MUS", "FOLEY", "VO", "AI"] as const;

function sanitizeToken(raw: string): string {
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export function AudioNamingGenerator() {
  const [middleware, setMiddleware] = useState<Middleware>("Wwise");
  const [kind, setKind] = useState<EventKind>("Play");
  const [category, setCategory] = useState<string>("WPN");
  const [actor, setActor] = useState("PlasmaRifle");
  const [action, setAction] = useState("Fire");
  const [variant, setVariant] = useState("Heavy");
  const [copied, setCopied] = useState(false);

  const [specRows, setSpecRows] = useState<
    { id: string; middleware: Middleware; identifier: string; notes: string }[]
  >([
    {
      id: "row-1",
      middleware: "Wwise",
      identifier: "Play_WPN_PlasmaRifle_Fire_Heavy",
      notes: "SFX_Combat bus · Max 6 voices",
    },
    {
      id: "row-2",
      middleware: "Wwise",
      identifier: "RTPC_MUS_Combat_Intensity",
      notes: "0–100 normalized crossfade curve",
    },
  ]);

  const generatedName = useMemo(() => {
    const parts = [
      sanitizeToken(category),
      sanitizeToken(actor),
      sanitizeToken(action),
      sanitizeToken(variant),
    ].filter(Boolean);

    if (middleware === "FMOD") {
      if (kind === "Bus") return `bus:/${parts.join("/")}`;
      if (kind === "RTPC") return `parameter:${parts.join("_")}`;
      if (kind === "State") return `snapshot:/${parts.join("_")}`;
      return `event:/${parts.join("/")}`;
    }

    if (kind === "Bus") return `BUS_${parts.join("_")}`;
    if (kind === "RTPC") return `RTPC_${parts.join("_")}`;
    if (kind === "State") return `State_${parts.join("_")}`;
    if (kind === "Switch") return `Switch_${parts.join("_")}`;
    return `${kind}_${parts.join("_")}`;
  }, [action, actor, category, kind, middleware, variant]);

  const copyGenerated = async () => {
    try {
      await navigator.clipboard.writeText(generatedName);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const addRow = () => {
    setSpecRows((prev) => [
      ...prev,
      {
        id: `row-${prev.length + 1}-${generatedName}`,
        middleware,
        identifier: generatedName,
        notes: `${category} · ${kind} spec`,
      },
    ]);
  };

  const exportCsv = () => {
    const csv =
      "Middleware,Identifier,Notes\n" +
      specRows
        .map((r) => `"${r.middleware}","${r.identifier}","${r.notes}"`)
        .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `neuragen-${middleware.toLowerCase()}-naming-spec.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#C4ABE4]">
            <AudioWaveform className="h-3.5 w-3.5" /> WWISE / FMOD NAMING-CONVENTION GENERATOR
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#FFFFFF]">
            Standardize Game Audio Events, RTPCs &amp; Buses
          </h2>
        </div>

        <div className="flex rounded-full border border-[rgba(196,171,228,0.18)] bg-[#090517] p-1 text-xs">
          {(["Wwise", "FMOD"] as Middleware[]).map((mw) => (
            <button
              key={mw}
              type="button"
              onClick={() => setMiddleware(mw)}
              className={`rounded-full px-4 py-1 font-medium transition ${
                middleware === mw
                  ? "bg-[#8B5CF6] text-[#030108]"
                  : "text-[#A89DC2] hover:text-[#FFFFFF]"
              }`}
            >
              {mw}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <div>
            <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
              01. OBJECT / EVENT TYPE
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(["Play", "Stop", "RTPC", "State", "Switch", "Bus"] as EventKind[]).map(
                (k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKind(k)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      kind === k
                        ? "border-[#C4ABE4] bg-[#26164A] text-[#FFFFFF]"
                        : "border-[rgba(196,171,228,0.14)] bg-[#060310] text-[#A89DC2]"
                    }`}
                  >
                    {k}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
              02. DOMAIN CATEGORY
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`rounded-full border px-3 py-1 font-mono text-xs transition ${
                    category === c
                      ? "border-[#C4ABE4] bg-[#8B5CF6]/20 text-[#FFFFFF]"
                      : "border-[rgba(196,171,228,0.14)] bg-[#060310] text-[#A89DC2]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="ng-actor" className="block text-xs text-[#EDE5FA]">
                Actor / System
              </label>
              <input
                id="ng-actor"
                type="text"
                value={actor}
                onChange={(e) => setActor(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#030108] px-3 py-2 text-xs text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ng-action" className="block text-xs text-[#EDE5FA]">
                Action / State
              </label>
              <input
                id="ng-action"
                type="text"
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#030108] px-3 py-2 text-xs text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ng-variant" className="block text-xs text-[#EDE5FA]">
                Surface / Variant
              </label>
              <input
                id="ng-variant"
                type="text"
                value={variant}
                onChange={(e) => setVariant(e.target.value)}
                placeholder="Optional"
                className="mt-1 w-full rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#030108] px-3 py-2 text-xs text-[#FFFFFF] focus:border-[#C4ABE4] focus:outline-none"
              />
            </div>
          </div>

          {/* Output Box */}
          <div className="rounded-xl border border-[#C4ABE4]/35 bg-[#030108] p-4">
            <div className="font-mono-tech text-[10px] text-[#C4ABE4]">
              GENERATED {middleware.toUpperCase()} IDENTIFIER
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <code className="break-all font-mono text-sm font-semibold text-[#FFFFFF]">
                {generatedName}
              </code>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyGenerated}
                  className="inline-flex items-center gap-1 rounded-full border border-[rgba(196,171,228,0.22)] bg-[#0B061B] px-3 py-1 text-xs text-[#EDE5FA] hover:border-[#C4ABE4]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={addRow}
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-3 py-1 text-xs font-semibold text-[#030108] hover:brightness-110"
                >
                  <Plus className="h-3.5 w-3.5" /> Add to Spec
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Spec List */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4 sm:p-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
                PROJECT AUDIO EVENT SPEC ({specRows.length})
              </span>
              <button
                type="button"
                onClick={exportCsv}
                disabled={specRows.length === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(196,171,228,0.2)] bg-[#030108] px-3 py-1 text-xs font-medium text-[#EDE5FA] hover:border-[#C4ABE4] disabled:opacity-45"
              >
                <Download className="h-3.5 w-3.5 text-[#C4ABE4]" /> Export CSV
              </button>
            </div>

            <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
              {specRows.map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(196,171,228,0.12)] bg-[#030108] px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate font-mono text-xs font-semibold text-[#FFFFFF]">
                      {row.identifier}
                    </div>
                    <div className="text-[11px] text-[#70648A]">
                      {row.middleware} · {row.notes}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSpecRows((prev) => prev.filter((r) => r.id !== row.id))
                    }
                    aria-label={`Remove ${row.identifier}`}
                    className="shrink-0 text-[#70648A] hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 border-t border-[rgba(196,171,228,0.1)] pt-3 text-xs text-[#70648A]">
            Consistent prefixes (`Play_`, `RTPC_`, `State_`, `BUS_`) keep
            SoundBanks searchable across Unreal, Unity, and Wwise/FMOD teams.
          </p>
        </div>
      </div>
    </div>
  );
}
