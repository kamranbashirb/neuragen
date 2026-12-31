"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ConversationProvider, useConversation } from "@elevenlabs/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  LayoutGrid,
  Mic,
  MicOff,
  Monitor,
  PhoneOff,
  Send,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type {
  BuilderFont,
  BuilderSpec,
  BuilderTheme,
} from "@/app/api/builder/route";
import {
  BUILDER_TEMPLATES,
  DRIBBBLE_CURATED_COLLECTIONS,
  TEMPLATE_CATEGORIES,
  type BuilderLayout,
  type BuilderTemplate,
  type DribbbleReference,
} from "@/data/builder-templates";

const SAVED_DRIBBBLE_KEY = "neuragen_saved_dribbble_refs_v1";

const ELEVENLABS_AGENT_ID =
  process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID?.trim() || "";

const THEME_SWATCHES: Array<{ id: BuilderTheme; label: string; color: string }> = [
  { id: "dark", label: "Obsidian", color: "#18181B" },
  { id: "light", label: "Apple White", color: "#F5F5F7" },
  { id: "midnight", label: "Midnight", color: "#6366F1" },
  { id: "emerald", label: "Emerald", color: "#34D399" },
  { id: "warm", label: "Warm Gold", color: "#F59E0B" },
];

const FONT_OPTIONS: Array<{ id: BuilderFont; label: string }> = [
  { id: "modern", label: "Modern Sans" },
  { id: "editorial", label: "Editorial Serif" },
  { id: "tech", label: "Tech Grotesk" },
];

const ALL_SECTIONS = [
  "Stats",
  "Features",
  "Showcase",
  "Testimonials",
  "Pricing",
  "FAQ",
  "Contact",
];

const STARTER_PROMPTS = [
  { label: "Luxury Café", prompt: "Luxury coffee shop called Kova with dark warm gold theme, menu, and booking" },
  { label: "SaaS Startup", prompt: "Modern SaaS analytics platform called PulseFlow with midnight theme and pricing" },
  { label: "Apple White", prompt: "Minimal Apple-white design studio called Studio Zero with testimonials and contact" },
  { label: "Wellness", prompt: "Emerald yoga and wellness studio called Vela with classes, FAQ, and booking" },
];

function TemplateWireframe({ tpl }: { tpl: BuilderTemplate }) {
  const accent = tpl.accentHex;
  switch (tpl.layout) {
    case "editorial-split":
      return (
        <div className="grid h-full grid-cols-12 gap-2.5">
          <div className="col-span-7 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="h-1.5 w-10 rounded-full bg-white/30" />
              <div className="font-display text-[17px] font-semibold leading-tight text-white">
                {tpl.name}.
              </div>
              <div className="h-1 w-20 rounded-full bg-white/20" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-4 w-14 rounded-full" style={{ background: accent }} />
              <span className="h-1.5 w-8 rounded-full bg-white/25" />
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-black/45 p-2">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between border-b border-white/[0.08] pb-1 last:border-b-0 last:pb-0"
              >
                <span className="h-1 w-10 rounded-full bg-white/35" />
                <span className="h-1 w-4 rounded-full" style={{ background: accent }} />
              </div>
            ))}
          </div>
        </div>
      );
    case "product-dashboard":
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-display text-[15px] font-semibold text-white">{tpl.name}</span>
            <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
          </div>
          <div className="rounded-lg border border-white/15 bg-black/60 p-2 shadow-lg">
            <div className="mb-1.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
              <span className="ml-auto h-1 w-8 rounded-full bg-white/20" />
            </div>
            <div className="flex h-12 items-end gap-1.5">
              {[38, 62, 48, 84, 68, 96, 74].map((pct, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${pct}%`,
                    background: i === 5 ? accent : "rgba(255,255,255,0.22)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      );
    case "apple-minimal":
      return (
        <div className="-m-4 flex h-[calc(100%+2rem)] flex-col overflow-hidden">
          <div className="flex flex-1 flex-col items-center justify-center bg-[#F5F5F7] px-4 text-center">
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-black/45">
              {tpl.category}
            </span>
            <span className="mt-0.5 font-display text-[18px] font-semibold tracking-tight text-[#1D1D1F]">
              {tpl.name}.
            </span>
            <span className="mt-1.5 h-3 w-12 rounded-full bg-[#1D1D1F]" />
          </div>
          <div className="flex h-11 items-center justify-between bg-[#09090B] px-4">
            <span className="h-1.5 w-16 rounded-full bg-white/70" />
            <span className="h-1.5 w-9 rounded-full bg-white/30" />
          </div>
        </div>
      );
    case "wellness-calm":
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-display text-[16px] font-semibold text-white">{tpl.name}</span>
            <span
              className="rounded-full px-2 py-0.5 text-[9px] font-medium text-black"
              style={{ background: accent }}
            >
              Schedule
            </span>
          </div>
          <div className="space-y-1.5">
            {["07:30 · Flow", "12:00 · Breath", "18:30 · Restore"].map((slot) => (
              <div
                key={slot}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-black/35 px-2.5 py-1 text-[9.5px] text-white/80"
              >
                <span>{slot}</span>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
              </div>
            ))}
          </div>
        </div>
      );
    case "architecture-grid":
      return (
        <div className="grid h-full grid-cols-12 gap-1.5">
          <div className="col-span-7 flex flex-col justify-between border border-white/15 bg-black/40 p-2">
            <span className="font-mono text-[9px] text-white/45">01</span>
            <span className="font-display text-[15px] font-semibold leading-none text-white">
              {tpl.name}
            </span>
          </div>
          <div className="col-span-5 grid grid-rows-2 gap-1.5">
            <div className="flex items-start justify-between border border-white/15 bg-white/[0.04] p-1.5">
              <span className="font-mono text-[8.5px] text-white/45">02</span>
              <span className="h-1.5 w-1.5 bg-white/60" />
            </div>
            <div className="flex items-start justify-between border border-white/15 bg-white/[0.06] p-1.5">
              <span className="font-mono text-[8.5px] text-white/45">03</span>
              <span className="h-1.5 w-6 bg-white/30" />
            </div>
          </div>
        </div>
      );
    case "sonic-studio":
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-display text-[16px] font-semibold text-white">{tpl.name}</span>
            <span
              className="rounded-full px-2 py-0.5 text-[9px] font-medium text-black"
              style={{ background: accent }}
            >
              Reels
            </span>
          </div>
          <div className="flex h-12 items-center gap-[3px] rounded-lg border border-white/10 bg-black/45 px-2.5">
            {[24, 46, 82, 55, 95, 64, 38, 88, 72, 44, 90, 58, 34, 68, 52, 78, 40].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-full"
                style={{
                  height: `${h}%`,
                  background: i % 3 === 0 ? accent : "rgba(255,255,255,0.28)",
                }}
              />
            ))}
          </div>
        </div>
      );
  }
}

function WebsiteBuilderInner() {
  const searchParams = useSearchParams();
  const initialBrief = searchParams.get("brief") ?? "";

  const [prompt, setPrompt] = useState(
    initialBrief ||
      "Minimal dark AI startup landing page called Lumen Studio with features, testimonials, pricing, and contact"
  );
  const [selectedTheme, setSelectedTheme] = useState<BuilderTheme | undefined>(undefined);
  const [selectedFont, setSelectedFont] = useState<BuilderFont | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSections, setSelectedSections] = useState<string[]>(ALL_SECTIONS);
  const [savedRefs, setSavedRefs] = useState<DribbbleReference[]>([]);
  const [templatePreviews, setTemplatePreviews] = useState<Record<string, string>>({});
  const [showAddRef, setShowAddRef] = useState(false);
  const [refTitle, setRefTitle] = useState("");
  const [refUrl, setRefUrl] = useState("");
  const [refImageUrl, setRefImageUrl] = useState("");
  const [refCategory, setRefCategory] = useState("SaaS");
  const [refNote, setRefNote] = useState("");
  const [spec, setSpec] = useState<BuilderSpec | null>(null);
  const [html, setHtml] = useState<string>("");
  const [engine, setEngine] = useState<"gemini" | "template" | null>(null);
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);
  const [fallbackNote, setFallbackNote] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [errorNote, setErrorNote] = useState("");
  const [viewMode, setViewMode] = useState<"preview" | "code" | "templates">("preview");
  const [activeTemplateId, setActiveTemplateId] = useState<string>("");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [copied, setCopied] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: "user" | "soy"; text: string }>>([]);

  const specRef = useRef<BuilderSpec | null>(null);
  const htmlRef = useRef<string>("");
  const engineRef = useRef<"gemini" | "template" | null>(null);
  useEffect(() => {
    specRef.current = spec;
  }, [spec]);
  useEffect(() => {
    htmlRef.current = html;
  }, [html]);
  useEffect(() => {
    engineRef.current = engine;
  }, [engine]);

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/builder")
      .then((r) => r.json() as Promise<{ geminiConfigured?: boolean }>)
      .then((d) => {
        if (!cancelled) setGeminiConfigured(Boolean(d.geminiConfigured));
      })
      .catch(() => {
        if (!cancelled) setGeminiConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const generateSite = useCallback(
    async (
      inputPrompt: string,
      opts?: {
        theme?: BuilderTheme;
        font?: BuilderFont;
        layout?: BuilderLayout;
        sections?: string[];
        forceFresh?: boolean;
        skipAi?: boolean;
      }
    ) => {
      const clean = inputPrompt.trim();
      if (!clean) return null;
      setLoading(true);
      setErrorNote("");
      setFallbackNote("");
      try {
        const res = await fetch("/api/builder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: clean,
            previousSpec: opts?.forceFresh ? undefined : (specRef.current ?? undefined),
            previousHtml: opts?.forceFresh ? undefined : (htmlRef.current || undefined),
            previousEngine: opts?.forceFresh ? undefined : engineRef.current,
            forceFresh: opts?.forceFresh,
            skipAi: opts?.skipAi,
            theme: opts?.theme,
            font: opts?.font,
            layout: opts?.layout,
            sections: opts?.sections,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          engine?: "gemini" | "template";
          modelUsed?: string;
          edited?: boolean;
          fallbackReason?: string;
          spec?: BuilderSpec;
          html?: string;
          error?: string;
        };
        if (!res.ok || !data.ok || !data.html || !data.spec) {
          throw new Error(data.error || "Could not generate website.");
        }
        setSpec(data.spec);
        setHtml(data.html);
        htmlRef.current = data.html;
        const nextEngine = data.engine ?? "template";
        setEngine(nextEngine);
        engineRef.current = nextEngine;
        if (data.engine === "gemini") {
          setGeminiConfigured(true);
        }
        if (data.fallbackReason && !opts?.skipAi) {
          setFallbackNote(data.fallbackReason);
        }
        setSelectedTheme(data.spec.theme);
        setSelectedFont(data.spec.font);
        return {
          spec: data.spec,
          engine: data.engine ?? "template",
          edited: Boolean(data.edited),
        };
      } catch (err) {
        setErrorNote(err instanceof Error ? err.message : "Failed to generate preview.");
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Initial seed build (set didInitRef inside timer so React StrictMode doesn't cancel it)
  const didInitRef = useRef(false);
  useEffect(() => {
    if (didInitRef.current) return;
    const seed =
      initialBrief ||
      "Minimal dark AI startup landing page called Lumen Studio with features, testimonials, pricing, and contact";
    const timer = window.setTimeout(() => {
      if (didInitRef.current) return;
      didInitRef.current = true;
      void generateSite(seed, {
        sections: ALL_SECTIONS,
        forceFresh: true,
        skipAi: !initialBrief,
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [generateSite, initialBrief]);

  // Client tools Soy invokes live while listening on /builder
  const handleBuildWebsiteTool = useCallback(
    async (params: Record<string, unknown>): Promise<string> => {
      const pick = (...keys: string[]) => {
        for (const k of keys) {
          const val = params[k];
          if (typeof val === "string" && val.trim()) return val.trim();
          if (Array.isArray(val) && val.length > 0) return val.join(", ");
        }
        return "";
      };

      const mainBrief = pick(
        "brief",
        "prompt",
        "description",
        "details",
        "idea",
        "request",
        "topic"
      );
      const brand = pick("brand", "name", "brand_name", "business");
      const style = pick("style", "vibe", "aesthetic", "mood");
      const color = pick("theme", "color", "colors", "palette", "site_theme");
      const font = pick("font", "typography");
      const sections = pick("sections", "features", "pages");

      const parts = [
        mainBrief,
        brand ? `Brand name: ${brand}.` : "",
        style ? `Style: ${style}.` : "",
        color ? `Colors/Theme: ${color}.` : "",
        font ? `Typography: ${font}.` : "",
        sections ? `Include sections/features: ${sections}.` : "",
      ].filter(Boolean);

      const combined = parts.join(" ").trim();
      if (!combined) {
        return "Ask the user briefly what kind of website, brand name, and color vibe they want.";
      }

      setPrompt(combined);
      setViewMode("preview");
      setMessages((prev) => [...prev.slice(-4), { role: "user", text: combined }]);

      // Force a fresh Gemini build when upgrading from the seed template so it never edits Lumen Studio
      const isFromSeedTemplate = engineRef.current === "template" || !htmlRef.current;
      // Fire-and-forget so ElevenLabs never hits its 10s tool timeout while Gemini codes the full site
      void generateSite(combined, {
        forceFresh: isFromSeedTemplate ? true : undefined,
      });
      return `Started coding the live website preview for "${combined}". Tell the user casually it's building right on screen now (takes about 15 to 25 seconds) and invite them to tweak anything once it appears.`;
    },
    [generateSite]
  );

  const clientToolsMap = useMemo(
    () => ({
      build_website: handleBuildWebsiteTool,
      update_design: handleBuildWebsiteTool,
    }),
    [handleBuildWebsiteTool]
  );

  const conversation = useConversation({
    clientTools: clientToolsMap,
    onConnect: () => {
      setErrorNote("");
    },
    onMessage: (msg) => {
      if (typeof msg.message === "string" && msg.message.trim()) {
        setMessages((prev) => [
          ...prev.slice(-4),
          {
            role: msg.role === "user" ? "user" : "soy",
            text: msg.message.trim(),
          },
        ]);
      }
    },
    onError: (err) => {
      setErrorNote(
        typeof err === "string" && err
          ? err
          : "Voice connection hiccup — check mic access or type below."
      );
    },
  });

  const isConnected = conversation.status === "connected";
  const isConnecting = conversation.status === "connecting";

  const toggleVoice = useCallback(async () => {
    setErrorNote("");
    if (isConnected || isConnecting) {
      conversation.endSession();
      return;
    }
    if (!ELEVENLABS_AGENT_ID) {
      setErrorNote("ElevenLabs agent ID is missing — type your prompt below.");
      return;
    }
    try {
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        s.getTracks().forEach((t) => t.stop());
      }
      conversation.startSession({
        agentId: ELEVENLABS_AGENT_ID,
        connectionType: "webrtc",
        clientTools: clientToolsMap,
      });
    } catch {
      setErrorNote("Allow microphone access to talk live with Soy.");
    }
  }, [clientToolsMap, conversation, isConnected, isConnecting]);

  const toggleSection = (section: string) => {
    setSelectedSections((prev) => {
      const next = prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section];
      const safe = next.length > 0 ? next : ["Features"];
      void generateSite(prompt, { sections: safe });
      return safe;
    });
  };

  const applyTemplate = useCallback(
    (tpl: BuilderTemplate) => {
      setActiveTemplateId(tpl.id);
      setPrompt(tpl.prompt);
      setSelectedTheme(tpl.theme);
      setSelectedFont(tpl.font);
      setSelectedSections(tpl.sections);
      setViewMode("preview");
      void generateSite(tpl.prompt, {
        theme: tpl.theme,
        font: tpl.font,
        layout: tpl.layout,
        sections: tpl.sections,
        forceFresh: true,
        skipAi: true,
      });
    },
    [generateSite]
  );

  const filteredTemplates = useMemo(
    () =>
      selectedCategory === "All"
        ? BUILDER_TEMPLATES
        : BUILDER_TEMPLATES.filter((t) => t.category === selectedCategory),
    [selectedCategory]
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(SAVED_DRIBBBLE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as DribbbleReference[];
          if (Array.isArray(parsed)) setSavedRefs(parsed);
        }
      } catch {
        // Ignore malformed localStorage
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const allDribbbleRefs = useMemo(
    () => [...savedRefs, ...DRIBBBLE_CURATED_COLLECTIONS],
    [savedRefs]
  );

  const filteredDribbbleRefs = useMemo(
    () =>
      selectedCategory === "All"
        ? allDribbbleRefs
        : allDribbbleRefs.filter((item) => item.category === selectedCategory),
    [allDribbbleRefs, selectedCategory]
  );

  // Fetch real rendered HTML previews for every template card when viewing Templates tab
  const fetchedPreviewsRef = useRef(false);
  useEffect(() => {
    if (viewMode !== "templates" || fetchedPreviewsRef.current) return;
    fetchedPreviewsRef.current = true;
    let cancelled = false;
    void Promise.all(
      BUILDER_TEMPLATES.map(async (tpl) => {
        try {
          const res = await fetch("/api/builder", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              prompt: tpl.prompt,
              theme: tpl.theme,
              font: tpl.font,
              layout: tpl.layout,
              sections: tpl.sections,
              skipAi: true,
              forceFresh: true,
            }),
          });
          const data = (await res.json()) as { ok?: boolean; html?: string };
          if (!cancelled && res.ok && data.ok && data.html) {
            return [tpl.id, data.html] as const;
          }
        } catch {
          // Fallback to wireframe preview
        }
        return null;
      })
    ).then((entries) => {
      if (cancelled) return;
      const map: Record<string, string> = {};
      for (const entry of entries) {
        if (entry) map[entry[0]] = entry[1];
      }
      setTemplatePreviews(map);
    });
    return () => {
      cancelled = true;
    };
  }, [viewMode]);

  const handleSaveDribbbleRef = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const cleanUrl = refUrl.trim();
      const cleanTitle = refTitle.trim();
      if (!cleanUrl || !cleanTitle) return;
      if (!/^https?:\/\//i.test(cleanUrl)) {
        setErrorNote("Please enter a valid http(s) Dribbble URL.");
        return;
      }
      const cleanImg = refImageUrl.trim();
      const next: DribbbleReference[] = [
        {
          id: `saved-${Date.now()}`,
          title: cleanTitle,
          category: refCategory,
          sourceLabel: "Saved Reference",
          url: cleanUrl,
          imageUrl: /^https?:\/\//i.test(cleanImg) ? cleanImg : undefined,
          note: refNote.trim() || "Saved inspiration link from Dribbble.",
          accentHex: "#F472B6",
        },
        ...savedRefs,
      ];
      setSavedRefs(next);
      try {
        window.localStorage.setItem(SAVED_DRIBBBLE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      setRefTitle("");
      setRefUrl("");
      setRefImageUrl("");
      setRefNote("");
      setShowAddRef(false);
    },
    [refCategory, refImageUrl, refNote, refTitle, refUrl, savedRefs]
  );

  const handleRemoveSavedRef = useCallback(
    (id: string) => {
      const next = savedRefs.filter((item) => item.id !== id);
      setSavedRefs(next);
      try {
        window.localStorage.setItem(SAVED_DRIBBBLE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
    },
    [savedRefs]
  );

  const handleCopy = useCallback(async () => {
    if (!html) return;
    await navigator.clipboard.writeText(html);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, [html]);

  const handleDownload = useCallback(() => {
    if (!html) return;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(spec?.brand || "neuragen-site").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [html, spec?.brand]);

  return (
    <main className="min-h-screen bg-[#030304] px-4 pb-12 pt-20 text-[#F5F5F7] sm:px-6">
      <div className="mx-auto max-w-[1480px]">
        {/* Studio Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-[12px] text-[#D1D5DB] transition hover:border-white/30 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
            <div>
              <h1 className="font-display text-[20px] font-semibold tracking-[-0.025em] text-[#F5F5F7] sm:text-[24px]">
                Soy Website Studio
              </h1>
              <p className="text-[12.5px] text-[#86868B]">
                Speak or type your idea — live responsive bento website & code update instantly.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {geminiConfigured !== null && (
              <span
                title={
                  geminiConfigured
                    ? "Soy Web Builder is powering live custom coding & iterative edits"
                    : "Add GEMINI_API_KEY in .env.local (and Vercel env vars) to enable live Soy Web Builder AI coding"
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium ${
                  geminiConfigured
                    ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-200"
                    : "border-amber-400/25 bg-amber-500/10 text-amber-200"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    geminiConfigured ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                {engine === "gemini" || geminiConfigured
                  ? "Soy Web Builder"
                  : "Template Mode"}
              </span>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-4 py-2 text-[12px] font-semibold text-black transition hover:bg-white"
            >
              Build This End-to-End
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Clear UI Concept Disclaimer */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.1] bg-white/[0.035] px-4 py-3 text-[12.5px] leading-relaxed text-[#D1D5DB] backdrop-blur-xl">
          <div className="flex items-start gap-2.5 sm:items-center">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5F5F7] sm:mt-0" />
            <p>
              <span className="font-medium text-[#F5F5F7]">Just a UI concept starter.</span>{" "}
              This preview helps us capture the vibe and direction you have in mind — once it feels right, NeuraGen designs and engineers your full custom website end-to-end, from frontend to backend.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 text-[12px] font-medium text-[#F5F5F7] underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
          >
            Start your custom build →
          </Link>
        </div>

        {/* Split-screen Studio */}
        <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
          {/* Left Panel: Voice Orb + Live Controls */}
          <aside className="flex flex-col gap-4 rounded-[26px] border border-white/[0.1] bg-[#111113]/92 p-5 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
            {/* Voice Orb Card */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-black/60 p-4">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => void toggleVoice()}
                  aria-label={isConnected ? "End voice call" : "Talk to Soy"}
                  className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                    isConnected
                      ? "scale-105 shadow-[0_0_28px_rgba(129,140,248,0.65)]"
                      : "hover:scale-105"
                  }`}
                  style={{
                    background:
                      "conic-gradient(from 140deg, #38bdf8, #818cf8, #a855f7, #f472b6, #fdba74, #38bdf8)",
                  }}
                >
                  <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-black/75 backdrop-blur-md">
                    {isConnected || isConnecting ? (
                      <PhoneOff className="h-4 w-4 text-rose-200" />
                    ) : (
                      <Mic className="h-4 w-4 text-white" />
                    )}
                  </span>
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-[#F5F5F7]">
                    {isConnecting
                      ? "Connecting Soy..."
                      : isConnected
                        ? conversation.isSpeaking
                          ? "Soy is speaking..."
                          : "Listening to your idea..."
                        : "Talk to Soy"}
                  </p>
                  <p className="text-[11.5px] text-[#86868B]">
                    {isConnected
                      ? "Describe brand, colors, or sections"
                      : "Tap orb to design hands-free"}
                  </p>
                </div>
                {isConnected && (
                  <button
                    type="button"
                    aria-label={conversation.isMuted ? "Unmute mic" : "Mute mic"}
                    onClick={() => conversation.setMuted(!conversation.isMuted)}
                    className="rounded-full border border-white/[0.12] p-2 text-[#D1D5DB] hover:bg-white/10"
                  >
                    {conversation.isMuted ? (
                      <MicOff className="h-3.5 w-3.5 text-rose-300" />
                    ) : (
                      <Mic className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
              </div>

              {messages.length > 0 && (
                <div className="mt-3 max-h-[110px] space-y-1.5 overflow-y-auto border-t border-white/[0.07] pt-2.5 text-[11.5px]">
                  {messages.slice(-3).map((m, idx) => (
                    <div
                      key={`${m.role}-${idx}`}
                      className={`rounded-xl px-2.5 py-1.5 ${
                        m.role === "user"
                          ? "bg-white/[0.08] text-[#F5F5F7]"
                          : "bg-black/50 text-[#A1A1A6]"
                      }`}
                    >
                      <span className="mr-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#86868B]">
                        {m.role === "user" ? "You" : "Soy"}
                      </span>
                      {m.text}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void generateSite(prompt);
              }}
              className="flex flex-col gap-2"
            >
              <label
                htmlFor="builder-prompt"
                className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]"
              >
                Describe Your Website
              </label>
              <textarea
                id="builder-prompt"
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Dark luxury coffee shop called Kova with gold accents and booking..."
                className="w-full resize-none rounded-2xl border border-white/[0.12] bg-black/60 p-3 text-[13px] leading-relaxed text-[#F5F5F7] placeholder:text-[#6E6E73] focus:border-white/35 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-4 py-2.5 text-[12.5px] font-semibold text-black transition hover:bg-white disabled:opacity-45"
              >
                {loading ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5 animate-spin" />
                    Building site...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Generate / Update
                  </>
                )}
              </button>
            </form>

            {/* Quick Starters */}
            <div className="flex flex-wrap gap-1.5">
              {STARTER_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setPrompt(item.prompt);
                    void generateSite(item.prompt, {
                      theme: undefined,
                      font: undefined,
                      layout: undefined,
                      forceFresh: true,
                    });
                  }}
                  className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#A1A1A6] transition hover:border-white/30 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Live Theme Swatches */}
            <div className="border-t border-white/[0.07] pt-3.5">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">
                Theme & Color
              </p>
              <div className="flex flex-wrap gap-2">
                {THEME_SWATCHES.map((sw) => {
                  const active = (selectedTheme ?? spec?.theme) === sw.id;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => {
                        setSelectedTheme(sw.id);
                        void generateSite(prompt, { theme: sw.id });
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                        active
                          ? "border-white/60 bg-white/[0.12] text-white"
                          : "border-white/[0.1] bg-black/40 text-[#A1A1A6] hover:border-white/30 hover:text-white"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-white/25"
                        style={{ background: sw.color }}
                      />
                      {sw.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography Selector */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">
                Typography
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {FONT_OPTIONS.map((f) => {
                  const active = (selectedFont ?? spec?.font) === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setSelectedFont(f.id);
                        void generateSite(prompt, { font: f.id });
                      }}
                      className={`rounded-xl border px-2 py-1.5 text-[11px] font-medium transition ${
                        active
                          ? "border-white/55 bg-white/[0.12] text-white"
                          : "border-white/[0.09] bg-black/40 text-[#A1A1A6] hover:text-white"
                      }`}
                    >
                      {f.label.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section Toggle Chips */}
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">
                Sections
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ALL_SECTIONS.map((s) => {
                  const on = selectedSections.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSection(s)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] transition ${
                        on
                          ? "border-white/40 bg-white/[0.12] text-white"
                          : "border-white/[0.08] bg-transparent text-[#6E6E73] hover:text-[#A1A1A6]"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {errorNote && (
              <p className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-3 py-2 text-[12px] text-amber-200">
                {errorNote}
              </p>
            )}
            {fallbackNote && !errorNote && (
              <p className="rounded-xl border border-amber-400/20 bg-amber-500/10 px-3 py-2 text-[11.5px] leading-relaxed text-amber-100/90">
                {geminiConfigured === false ? (
                  <>
                    Using built-in template engine. Add <code className="text-white">GEMINI_API_KEY</code> to <code className="text-white">.env.local</code> for live AI coding.
                  </>
                ) : (
                  <>Fallback to template mode ({fallbackNote}). Try clicking Generate again.</>
                )}
              </p>
            )}
          </aside>

          {/* Right Panel: Live Preview & Code */}
          <section className="flex min-h-[720px] flex-col overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#111113]/92 backdrop-blur-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="inline-flex rounded-full border border-white/[0.1] bg-black/45 p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("preview")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition ${
                      viewMode === "preview"
                        ? "bg-[#F5F5F7] text-black"
                        : "text-[#A1A1A6] hover:text-white"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("code")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition ${
                      viewMode === "code"
                        ? "bg-[#F5F5F7] text-black"
                        : "text-[#A1A1A6] hover:text-white"
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Code
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("templates")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition ${
                      viewMode === "templates"
                        ? "bg-[#F5F5F7] text-black"
                        : "text-[#A1A1A6] hover:text-white"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Templates
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {viewMode === "preview" && (
                  <div className="hidden items-center gap-0.5 rounded-full border border-white/[0.1] bg-black/45 p-0.5 sm:inline-flex">
                    <button
                      type="button"
                      aria-label="Desktop preview"
                      onClick={() => setDevice("desktop")}
                      className={`rounded-full p-1.5 transition ${
                        device === "desktop"
                          ? "bg-white/15 text-white"
                          : "text-[#6E6E73] hover:text-white"
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Mobile preview"
                      onClick={() => setDevice("mobile")}
                      className={`rounded-full p-1.5 transition ${
                        device === "mobile"
                          ? "bg-white/15 text-white"
                          : "text-[#6E6E73] hover:text-white"
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  disabled={!html}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-[12px] text-[#E5E7EB] transition hover:bg-white/10 disabled:opacity-40"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy HTML
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!html}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-[12px] text-[#E5E7EB] transition hover:bg-white/10 disabled:opacity-40"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-stretch justify-center bg-[#070709] p-3 sm:p-4">
              {viewMode === "preview" ? (
                <div
                  className={`relative h-[700px] overflow-hidden rounded-2xl border border-white/[0.1] bg-black shadow-2xl transition-all duration-300 ${
                    device === "mobile" ? "w-[390px] max-w-full" : "w-full"
                  }`}
                >
                  {loading && (
                    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-black/55 backdrop-blur-sm">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10">
                        <Sparkles className="h-4 w-4 animate-spin text-white" />
                      </span>
                      <p className="text-[13px] font-medium text-[#F5F5F7]">
                        Soy Web Builder is coding your live preview...
                      </p>
                      <p className="text-[11.5px] text-[#A1A1A6]">
                        Usually takes 15–40 seconds for complete interactive builds
                      </p>
                    </div>
                  )}
                  {html ? (
                    <iframe
                      title="Live Generated Website Preview"
                      srcDoc={html}
                      sandbox="allow-scripts allow-forms allow-modals allow-popups-to-escape-sandbox"
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[13px] text-[#6E6E73]">
                      Building live preview...
                    </div>
                  )}
                </div>
              ) : viewMode === "code" ? (
                <pre className="h-[700px] w-full overflow-auto rounded-2xl border border-white/[0.08] bg-black p-4 font-mono text-[12px] leading-relaxed text-[#E5E7EB]">
                  <code>{html || "// Generating HTML + Tailwind code..."}</code>
                </pre>
              ) : (
                <div className="h-[700px] w-full overflow-auto rounded-2xl border border-white/[0.08] bg-black/70 p-5 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                        Pick a UI Starting Template
                      </h2>
                      <p className="mt-1 text-[12.5px] text-[#86868B]">
                        6 distinct layout architectures — filter by category, load live, or browse Dribbble inspiration.
                      </p>
                    </div>
                    <a
                      href="https://dribbble.com/search/shots/popular/web-design"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-[11.5px] font-medium text-[#D1D5DB] transition hover:border-white/35 hover:text-white"
                    >
                      Browse more on Dribbble
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Category Filter Pills */}
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {TEMPLATE_CATEGORIES.map((category) => {
                      const active = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className={`rounded-full border px-3 py-1 text-[11.5px] font-medium transition ${
                            active
                              ? "border-white/60 bg-[#F5F5F7] text-black"
                              : "border-white/[0.1] bg-white/[0.03] text-[#A1A1A6] hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredTemplates.map((tpl) => {
                      const isActive = activeTemplateId === tpl.id;
                      return (
                        <div
                          key={tpl.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => applyTemplate(tpl)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              applyTemplate(tpl);
                            }
                          }}
                          className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition duration-300 hover:-translate-y-0.5 ${
                            isActive
                              ? "border-white/55 ring-1 ring-white/30"
                              : "border-white/[0.1] hover:border-white/35"
                          }`}
                        >
                          {/* Real live scaled design showcase preview */}
                          <div
                            className="relative h-48 w-full overflow-hidden border-b border-white/[0.08]"
                            style={{ background: tpl.previewBg }}
                          >
                            {templatePreviews[tpl.id] ? (
                              <div className="pointer-events-none relative h-full w-full overflow-hidden">
                                <iframe
                                  title={`${tpl.name} live design showcase`}
                                  srcDoc={templatePreviews[tpl.id]}
                                  sandbox="allow-scripts allow-forms allow-modals allow-popups-to-escape-sandbox"
                                  tabIndex={-1}
                                  loading="lazy"
                                  className="h-[720px] w-[1120px] origin-top-left scale-[0.27] border-0 transition duration-500 group-hover:scale-[0.285] sm:scale-[0.29] sm:group-hover:scale-[0.305]"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121214]/95 to-transparent" />
                                <span className="absolute bottom-2 left-3 font-display text-[13.5px] font-semibold tracking-tight text-white drop-shadow">
                                  {tpl.name}.
                                </span>
                              </div>
                            ) : (
                              <div className="h-full p-4">
                                <TemplateWireframe tpl={tpl} />
                              </div>
                            )}
                          </div>
                          <div className="flex flex-1 flex-col justify-between bg-[#121214] p-4">
                            <div>
                              <div className="mb-1.5 flex items-center justify-between gap-2">
                                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                                  {tpl.category}
                                </span>
                                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[9.5px] capitalize text-[#A1A1A6]">
                                  {tpl.layout.replace("-", " ")}
                                </span>
                              </div>
                              <p className="text-[12px] leading-relaxed text-[#A1A1A6]">
                                {tpl.description}
                              </p>
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                              <a
                                href={tpl.dribbbleSearchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-0.5 text-[#86868B] transition hover:text-white"
                              >
                                Dribbble ↗
                              </a>
                              <span className="font-medium text-[#F5F5F7] transition group-hover:translate-x-0.5">
                                Use Template →
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Organized Dribbble Inspiration Vault */}
                  <div className="mt-8 border-t border-white/[0.08] pt-6">
                    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <h3 className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#F5F5F7]">
                          Dribbble Inspiration Vault
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#86868B]">
                          Curated Dribbble collections &amp; shots organized by category — save your own favorite links to keep them here.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAddRef((v) => !v)}
                        className="rounded-full border border-white/[0.14] bg-white/[0.05] px-3 py-1.5 text-[11.5px] font-medium text-[#F5F5F7] transition hover:border-white/35 hover:bg-white/[0.1]"
                      >
                        {showAddRef ? "Cancel" : "+ Save Dribbble Link"}
                      </button>
                    </div>

                    {showAddRef && (
                      <form
                        onSubmit={handleSaveDribbbleRef}
                        className="mb-4 grid gap-2.5 rounded-2xl border border-white/[0.12] bg-[#121214] p-4 sm:grid-cols-2"
                      >
                        <input
                          type="text"
                          required
                          value={refTitle}
                          onChange={(e) => setRefTitle(e.target.value)}
                          placeholder="Title (e.g. Dark Fintech Hero)"
                          className="rounded-xl border border-white/[0.12] bg-black/60 px-3 py-2 text-[12px] text-white placeholder:text-[#6E6E73] focus:border-white/35 focus:outline-none"
                        />
                        <input
                          type="url"
                          required
                          value={refUrl}
                          onChange={(e) => setRefUrl(e.target.value)}
                          placeholder="https://dribbble.com/shots/..."
                          className="rounded-xl border border-white/[0.12] bg-black/60 px-3 py-2 text-[12px] text-white placeholder:text-[#6E6E73] focus:border-white/35 focus:outline-none"
                        />
                        <select
                          value={refCategory}
                          onChange={(e) => setRefCategory(e.target.value)}
                          className="rounded-xl border border-white/[0.12] bg-black/60 px-3 py-2 text-[12px] text-white focus:border-white/35 focus:outline-none"
                        >
                          {TEMPLATE_CATEGORIES.filter((c) => c !== "All").map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={refNote}
                          onChange={(e) => setRefNote(e.target.value)}
                          placeholder="Optional note (e.g. love the bento grid)"
                          className="rounded-xl border border-white/[0.12] bg-black/60 px-3 py-2 text-[12px] text-white placeholder:text-[#6E6E73] focus:border-white/35 focus:outline-none"
                        />
                        <input
                          type="url"
                          value={refImageUrl}
                          onChange={(e) => setRefImageUrl(e.target.value)}
                          placeholder="Optional screenshot/image URL (https://...)"
                          className="rounded-xl border border-white/[0.12] bg-black/60 px-3 py-2 text-[12px] text-white placeholder:text-[#6E6E73] focus:border-white/35 focus:outline-none sm:col-span-2"
                        />
                        <div className="sm:col-span-2 flex justify-end">
                          <button
                            type="submit"
                            className="rounded-full bg-[#F5F5F7] px-4 py-1.5 text-[12px] font-semibold text-black transition hover:bg-white"
                          >
                            Save to Vault
                          </button>
                        </div>
                      </form>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                      {filteredDribbbleRefs.map((ref) => {
                        const isSaved = ref.id.startsWith("saved-");
                        return (
                          <div
                            key={ref.id}
                            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#121214]/90 transition hover:border-white/25"
                          >
                            {ref.imageUrl && (
                              <div className="h-32 w-full overflow-hidden bg-black">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={ref.imageUrl}
                                  alt={ref.title}
                                  className="h-full w-full object-cover object-top"
                                  loading="lazy"
                                />
                              </div>
                            )}
                            <div className="flex flex-1 flex-col justify-between p-4">
                            <div>
                              <div className="mb-1.5 flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#86868B]">
                                  <span
                                    className="h-2 w-2 rounded-full"
                                    style={{ background: ref.accentHex }}
                                  />
                                  {ref.category}
                                </span>
                                <span className="text-[10px] text-[#6E6E73]">
                                  {ref.sourceLabel}
                                </span>
                              </div>
                              <h4 className="font-display text-[14px] font-semibold text-[#F5F5F7]">
                                {ref.title}
                              </h4>
                              <p className="mt-1 text-[11.5px] leading-relaxed text-[#A1A1A6]">
                                {ref.note}
                              </p>
                            </div>
                            <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                              <div className="flex items-center gap-3">
                                <a
                                  href={ref.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 font-medium text-[#F5F5F7] underline decoration-white/25 underline-offset-4 transition hover:decoration-white"
                                >
                                  Open Dribbble ↗
                                </a>
                                {isSaved && (
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveSavedRef(ref.id)}
                                    className="text-[#6E6E73] transition hover:text-rose-300"
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  const nextPrompt = `Design inspired by "${ref.title}" (${ref.category}): ${ref.note}`;
                                  setPrompt(nextPrompt);
                                  setViewMode("preview");
                                  void generateSite(nextPrompt);
                                }}
                                className="text-[#A1A1A6] transition hover:text-white"
                              >
                                Use vibe →
                              </button>
                            </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export function WebsiteBuilderClient() {
  return (
    <ConversationProvider>
      <WebsiteBuilderInner />
    </ConversationProvider>
  );
}
