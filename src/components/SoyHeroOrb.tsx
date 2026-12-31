"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ConversationProvider,
  useConversation,
} from "@elevenlabs/react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Calendar,
  Check,
  Mic,
  MicOff,
  PhoneOff,
  RotateCcw,
  Settings2,
  Sparkles,
  StickyNote,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SoyGlslOrb, type SoyAudioBands, type SoyOrbTheme } from "./SoyGlslOrb";

const ELEVENLABS_AGENT_ID =
  process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID?.trim() || "";

const ALLOWED_SERVICE_MAP: Array<[RegExp, string]> = [
  [/agent|assistant|copilot|bot/i, "AI Agents"],
  [/automat|workflow|pipeline|ocr|document/i, "AI Automation"],
  [/integrat|api.*llm|llm.*api|rag/i, "AI Integration"],
  [/train|workshop|enablement/i, "AI Training"],
  [/consult|strategy|audit|advisor/i, "AI Consulting"],
  [/\bai\b|machine learning|\bml\b|llm/i, "AI Development"],
  [/vision|object|bounding|yolo|camera|lidar/i, "Computer Vision"],
  [/label/i, "Data Labeling"],
  [/curat|clean|qa|quality/i, "Data Curation"],
  [/annotat|dataset|nlp|text/i, "Data Annotation"],
  [/saas|platform|subscription/i, "SaaS Development"],
  [/custom software|erp|internal tool|backend/i, "Custom Software"],
  [/\bweb\b|website|landing|next|react|app/i, "Web Development"],
  [/ui|ux|design|figma|product design/i, "UI/UX Design"],
  [/dashboard|cockpit|kpi/i, "Dashboard Development"],
  [/bi|business intelligence|power bi|tableau/i, "Business Intelligence"],
  [/analytics|data analysis|sql/i, "Data Analytics"],
  [/sonic|brand.*sound|logo.*sound/i, "Sonic Branding"],
  [/implement|wwise|fmod|unity|unreal/i, "Audio Implementation"],
  [/ui.*sound|sfx.*ui|micro.*sound/i, "UI/UX Sound Design"],
  [/game audio|sound|audio|music|foley|voice/i, "Game Audio"],
];

function normalizeServiceCategory(raw: string): string {
  const text = raw.trim();
  if (!text) return "Other";
  for (const [pattern, label] of ALLOWED_SERVICE_MAP) {
    if (pattern.test(text)) return label;
  }
  return "Other";
}

interface BookingReceipt {
  inquiryId: string;
  fullName: string;
  email: string;
  serviceCategory: string;
  preferredTime?: string;
  company?: string;
  projectDetails: string;
}

interface SoyNote {
  id: string;
  topic: string;
  details: string;
  createdAt: string;
}

type SoySiteTheme = "obsidian" | "midnight" | "ocean" | "emerald" | "warm" | "light";

interface SoyDesignState {
  siteTheme: SoySiteTheme;
  orbTheme: SoyOrbTheme;
}

const DEFAULT_DESIGN: SoyDesignState = {
  siteTheme: "obsidian",
  orbTheme: "siri",
};

const VALID_ORB_THEMES = new Set<SoyOrbTheme>(["siri", "mono", "ocean", "sunset", "emerald"]);
const VALID_SITE_THEMES = new Set<SoySiteTheme>([
  "obsidian",
  "midnight",
  "ocean",
  "emerald",
  "warm",
  "light",
]);

const SITE_THEME_STYLES: Record<
  SoySiteTheme,
  {
    bg: string;
    isLight: boolean;
  }
> = {
  obsidian: { bg: "bg-black text-[#F5F5F7]", isLight: false },
  midnight: { bg: "bg-[#050614] text-[#F5F5F7]", isLight: false },
  ocean: { bg: "bg-[#031018] text-[#F0F9FF]", isLight: false },
  emerald: { bg: "bg-[#04120D] text-[#ECFDF5]", isLight: false },
  warm: { bg: "bg-[#120A07] text-[#FFF7ED]", isLight: false },
  light: { bg: "bg-[#F5F5F7] text-[#1D1D1F]", isLight: true },
};

const HALO_GRADIENTS: Record<SoyOrbTheme, string> = {
  siri: "radial-gradient(circle at 38% 42%, rgba(56,189,248,0.42) 0%, rgba(139,92,246,0.34) 38%, rgba(244,114,182,0.22) 62%, transparent 80%)",
  mono: "radial-gradient(circle, rgba(255,255,255,0.44) 0%, rgba(161,161,166,0.18) 52%, transparent 76%)",
  ocean: "radial-gradient(circle at 40% 42%, rgba(34,211,238,0.42) 0%, rgba(59,130,246,0.32) 45%, transparent 78%)",
  sunset: "radial-gradient(circle at 38% 42%, rgba(251,146,60,0.42) 0%, rgba(244,63,94,0.30) 48%, transparent 80%)",
  emerald: "radial-gradient(circle at 40% 42%, rgba(52,211,153,0.42) 0%, rgba(20,184,166,0.30) 48%, transparent 78%)",
};

function isDesignModified(d: SoyDesignState): boolean {
  return (
    d.siteTheme !== DEFAULT_DESIGN.siteTheme ||
    d.orbTheme !== DEFAULT_DESIGN.orbTheme
  );
}

// Capability capsules gliding along a tilted 3D elliptical orbit around the Soy orb
const ORBIT_TILES = [
  { label: "AI", href: "/services/ai-development" },
  { label: "AUDIO", href: "/services/game-audio" },
  { label: "DATA", href: "/services/data-annotation" },
  { label: "SAAS", href: "/services/saas-development" },
  { label: "UX", href: "/services/ui-ux-design" },
  { label: "BI", href: "/services/business-intelligence" },
];

interface SuggestedLink {
  label: string;
  href: string;
}

interface TextMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedLinks?: SuggestedLink[];
  navigatedTo?: SuggestedLink;
}

function playCrystalTone(kind: "open" | "connect" | "end" | "mute") {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = "sine";
    if (kind === "connect") {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.032, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    } else if (kind === "end") {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(293.66, now + 0.18);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    } else if (kind === "mute") {
      osc.frequency.setValueAtTime(360, now);
      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    } else {
      osc.frequency.setValueAtTime(493.88, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.14);
      gain.gain.setValueAtTime(0.026, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 360);
  } catch {
    // Ignore audio context restriction
  }
}

function renderFormattedInline(text: string): React.ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  return text.split(pattern).map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#F5F5F7]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-black/50 px-1.5 py-0.5 font-mono text-[12px] text-[#E5E5EA]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = /^https?:\/\//i.test(href);
      return (
        <a
          key={i}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="font-medium text-white underline decoration-white/35 underline-offset-2 transition hover:decoration-white"
        >
          {label}
        </a>
      );
    }
    return <React.Fragment key={i}>{tok}</React.Fragment>;
  });
}

function SoyHeroOrbInner() {
  const router = useRouter();
  const prefersReduced = useReducedMotion() ?? false;

  const [transcriptLine, setTranscriptLine] = useState("");
  const [errorNote, setErrorNote] = useState("");
  const [showDevices, setShowDevices] = useState(false);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedMicId, setSelectedMicId] = useState<string>("");
  const [pulseKey, setPulseKey] = useState(0);
  const [bookingReceipt, setBookingReceipt] = useState<BookingReceipt | null>(null);
  const [savedNotes, setSavedNotes] = useState<SoyNote[]>([]);
  const [noteBanner, setNoteBanner] = useState<string>("");
  const [design, setDesign] = useState<SoyDesignState>(DEFAULT_DESIGN);
  const [designBanner, setDesignBanner] = useState<string>("");

  const designRef = useRef<SoyDesignState>(DEFAULT_DESIGN);
  const themeRef = useRef<SoyOrbTheme>(DEFAULT_DESIGN.orbTheme);
  const pendingBuilderTargetRef = useRef<string | null>(null);
  const sawSpeakingAfterToolRef = useRef(false);
  const navTimerRef = useRef<number | null>(null);
  const navFallbackTimerRef = useRef<number | null>(null);
  const [pendingBuilderNav, setPendingBuilderNav] = useState(false);

  const clearPendingBuilderTimers = useCallback(() => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
    if (navFallbackTimerRef.current !== null) {
      window.clearTimeout(navFallbackTimerRef.current);
      navFallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingBuilderTimers();
    };
  }, [clearPendingBuilderTimers]);

  useEffect(() => {
    designRef.current = design;
    themeRef.current = design.orbTheme;
  }, [design]);

  // Load any previously saved Soy notes & theme cleanly after hydration
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem("neuragen_soy_notes");
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            setSavedNotes(parsed.slice(0, 6) as SoyNote[]);
          }
        }
        const rawDesign = window.localStorage.getItem("neuragen_soy_design");
        if (rawDesign) {
          const parsedD = JSON.parse(rawDesign) as Partial<SoyDesignState>;
          setDesign((prev) => ({
            siteTheme:
              parsedD.siteTheme && VALID_SITE_THEMES.has(parsedD.siteTheme)
                ? parsedD.siteTheme
                : prev.siteTheme,
            orbTheme:
              parsedD.orbTheme && VALID_ORB_THEMES.has(parsedD.orbTheme)
                ? parsedD.orbTheme
                : prev.orbTheme,
          }));
        }
      } catch {
        // Ignore storage access errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const persistDesign = useCallback((next: SoyDesignState) => {
    try {
      if (isDesignModified(next)) {
        window.localStorage.setItem("neuragen_soy_design", JSON.stringify(next));
      } else {
        window.localStorage.removeItem("neuragen_soy_design");
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const resetDesign = useCallback(() => {
    setDesign(DEFAULT_DESIGN);
    persistDesign(DEFAULT_DESIGN);
    setDesignBanner("Reset design to default");
    window.setTimeout(() => setDesignBanner(""), 2600);
  }, [persistDesign]);

  const handleUpdateDesignTool = useCallback(
    async (params: Record<string, unknown>): Promise<string> => {
      if (params.reset === true || String(params.reset).toLowerCase() === "true") {
        designRef.current = DEFAULT_DESIGN;
        themeRef.current = DEFAULT_DESIGN.orbTheme;
        setDesign(DEFAULT_DESIGN);
        persistDesign(DEFAULT_DESIGN);
        setDesignBanner("Theme reset by Soy");
        window.setTimeout(() => setDesignBanner(""), 3000);
        return "Reset the website theme and orb color back to default. Let the user know briefly.";
      }

      const next: SoyDesignState = { ...designRef.current };
      const changes: string[] = [];

      const rawOrb = String(params.orb_theme ?? params.orb_color ?? "").trim().toLowerCase();
      if (rawOrb) {
        const mappedOrb: SoyOrbTheme | null =
          rawOrb.includes("siri") || rawOrb.includes("rainbow") || rawOrb.includes("iridescent")
            ? "siri"
            : rawOrb.includes("mono") || rawOrb.includes("silver") || rawOrb.includes("white") || rawOrb.includes("neutral") || rawOrb.includes("gray") || rawOrb.includes("grey") || rawOrb.includes("black")
              ? "mono"
              : rawOrb.includes("ocean") || rawOrb.includes("blue") || rawOrb.includes("cyan") || rawOrb.includes("teal")
                ? "ocean"
                : rawOrb.includes("sunset") || rawOrb.includes("orange") || rawOrb.includes("gold") || rawOrb.includes("warm") || rawOrb.includes("coral") || rawOrb.includes("pink") || rawOrb.includes("red")
                  ? "sunset"
                  : rawOrb.includes("emerald") || rawOrb.includes("green") || rawOrb.includes("mint")
                    ? "emerald"
                    : null;
        if (mappedOrb) {
          next.orbTheme = mappedOrb;
          changes.push(`orb color: ${mappedOrb}`);
        }
      }

      const rawSite = String(params.site_theme ?? params.theme ?? params.website_color ?? "").trim().toLowerCase();
      if (rawSite) {
        const mappedSite: SoySiteTheme | null =
          rawSite.includes("light") || rawSite.includes("white") || rawSite.includes("bright")
            ? "light"
            : rawSite.includes("midnight") || rawSite.includes("purple") || rawSite.includes("violet") || rawSite.includes("indigo") || rawSite.includes("navy")
              ? "midnight"
              : rawSite.includes("ocean") || rawSite.includes("blue") || rawSite.includes("cyan") || rawSite.includes("teal")
                ? "ocean"
                : rawSite.includes("emerald") || rawSite.includes("green") || rawSite.includes("mint")
                  ? "emerald"
                  : rawSite.includes("warm") || rawSite.includes("sunset") || rawSite.includes("brown") || rawSite.includes("gold") || rawSite.includes("amber")
                    ? "warm"
                    : rawSite.includes("dark") || rawSite.includes("black") || rawSite.includes("obsidian") || rawSite.includes("default")
                      ? "obsidian"
                      : null;
        if (mappedSite) {
          next.siteTheme = mappedSite;
          changes.push(`website theme: ${mappedSite}`);
        }
      }

      if (changes.length === 0) {
        return "Ask briefly which website theme (dark/obsidian, light, midnight, ocean, emerald, or warm) or orb color (siri, mono, ocean, sunset, or emerald) they want.";
      }

      designRef.current = next;
      themeRef.current = next.orbTheme;
      setDesign(next);
      persistDesign(next);

      const summary = changes.join(" · ");
      setDesignBanner(summary);
      window.setTimeout(() => setDesignBanner(""), 3600);
      return `Updated immediately (${summary}). Confirm casually in one short sentence.`;
    },
    [persistDesign]
  );

  const handleOpenBuilderTool = useCallback(
    async (params: Record<string, unknown>): Promise<string> => {
      const brief = String(
        params.brief ??
          params.prompt ??
          params.idea ??
          params.description ??
          params.details ??
          params.topic ??
          ""
      ).trim();
      const target = brief
        ? `/builder?brief=${encodeURIComponent(brief)}`
        : "/builder";

      clearPendingBuilderTimers();
      pendingBuilderTargetRef.current = target;
      sawSpeakingAfterToolRef.current = false;
      setPendingBuilderNav(true);
      setDesignBanner("Opening Website Builder...");

      // Safety fallback in case speech-end event never fires (max 9s)
      navFallbackTimerRef.current = window.setTimeout(() => {
        const dest = pendingBuilderTargetRef.current;
        if (!dest) return;
        pendingBuilderTargetRef.current = null;
        sawSpeakingAfterToolRef.current = false;
        setPendingBuilderNav(false);
        clearPendingBuilderTimers();
        router.push(dest);
      }, 9000);

      return brief
        ? `Queued opening the live Website Builder with brief: "${brief}". Finish your sentence naturally first (e.g. "Oh yeah totally, taking you to the Website Builder now!") — the page will switch automatically right after you finish speaking.`
        : `Queued opening the live Website Builder. Say one short casual confirmation sentence now (e.g. "Oh yeah totally, taking you there right now!") — the page will switch automatically right after you finish speaking.`;
    },
    [clearPendingBuilderTimers, router]
  );

  const handleSubmitBookingTool = useCallback(
    async (params: Record<string, unknown>): Promise<string> => {
      const fullName = String(params.name ?? params.fullName ?? "").trim();
      const email = String(params.email ?? "").trim();
      const rawService = String(params.service ?? params.serviceCategory ?? "").trim();
      const projectDetails = String(
        params.project_details ?? params.projectDetails ?? params.details ?? ""
      ).trim();
      const preferredTime = String(
        params.preferred_time ?? params.preferredTime ?? params.timeline ?? ""
      ).trim();
      const company = String(params.company ?? "").trim();
      const budget = String(params.budget ?? "").trim();

      if (fullName.length < 2) {
        return "Need the user's full name before filing. Ask casually for their name.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return "The email looks incomplete or invalid. Ask the user to repeat or spell their email briefly.";
      }

      const serviceCategory = normalizeServiceCategory(rawService || projectDetails);
      const descriptionParts = [
        projectDetails || `Requested discovery call regarding ${serviceCategory}.`,
        preferredTime ? `Preferred time / timezone: ${preferredTime}` : "",
        "Booked live via Soy voice agent.",
      ].filter(Boolean);
      const description = descriptionParts.join("\n");

      const fd = new FormData();
      fd.append("fullName", fullName);
      fd.append("email", email);
      fd.append("company", company);
      fd.append("serviceCategory", serviceCategory);
      fd.append("budget", budget);
      fd.append("timeline", preferredTime);
      fd.append("description", description.length >= 15 ? description : `${description} — Follow-up requested.`);
      fd.append("company_fax", "");
      fd.append("form_loaded_at", String(Date.now() - 5000));

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          body: fd,
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          inquiryId?: string;
          error?: string;
        };

        if (!res.ok || !data.ok) {
          return `Could not file the booking yet: ${data.error || "validation failed"}. Ask the user to confirm the missing detail.`;
        }

        const inquiryId = data.inquiryId || `inq_${Date.now()}`;
        setBookingReceipt({
          inquiryId,
          fullName,
          email,
          serviceCategory,
          preferredTime: preferredTime || undefined,
          company: company || undefined,
          projectDetails: projectDetails || serviceCategory,
        });
        playCrystalTone("connect");

        return `Booking filed successfully (ID ${inquiryId}) for ${fullName} (${email}), service: ${serviceCategory}${preferredTime ? `, preferred time: ${preferredTime}` : ""}. Tell them briefly that it's all filed and a confirmation card is right on screen, and they can also pick an exact date and time on our booking page (/book) if they'd like.`;
      } catch {
        return "Network issue submitting the booking right now. Let the user know they can use the Contact page or email hello@neuragen.in.";
      }
    },
    []
  );

  const handleSaveNoteTool = useCallback(
    async (params: Record<string, unknown>): Promise<string> => {
      const topic = String(params.topic ?? "Project note").trim().slice(0, 80);
      const details = String(params.details ?? params.note ?? "").trim();
      if (!details) {
        return "No note text provided. Ask what they want you to note down.";
      }

      const entry: SoyNote = {
        id: `note_${Date.now()}`,
        topic: topic || "Project note",
        details,
        createdAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setSavedNotes((prev) => {
        const next = [entry, ...prev].slice(0, 6);
        try {
          window.localStorage.setItem("neuragen_soy_notes", JSON.stringify(next));
        } catch {
          // Ignore storage failure
        }
        return next;
      });
      setNoteBanner(`Noted: ${entry.topic}`);
      window.setTimeout(() => setNoteBanner(""), 3200);

      return `Saved note "${entry.topic}": ${details}. Let the user know briefly you've noted it down on screen.`;
    },
    []
  );

  // Discreet optional text fallback drawer
  const [textOpen, setTextOpen] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [textMessages, setTextMessages] = useState<TextMessage[]>([]);
  const [textStreaming, setTextStreaming] = useState(false);
  const idRef = useRef(0);

  // Smooth mouse-tracked 3D light tilt & GLSL shader uniform refs
  const stageRef = useRef<HTMLElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const sampleAudioRef = useRef<(() => SoyAudioBands) | null>(null);
  const inputPeakRef = useRef(0.32);
  const outputPeakRef = useRef(0.45);
  const modeRef = useRef(0);
  const tiltX = useSpring(useTransform(mouseY, [-1, 1], [8, -8]), {
    stiffness: 110,
    damping: 20,
  });
  const tiltY = useSpring(useTransform(mouseX, [-1, 1], [-10, 10]), {
    stiffness: 110,
    damping: 20,
  });
  // Gentle magnetic drift toward cursor while staying anchored at center
  const orbPullX = useSpring(useTransform(mouseX, [-1, 1], [-18, 18]), {
    stiffness: 85,
    damping: 18,
  });
  const orbPullY = useSpring(useTransform(mouseY, [-1, 1], [-12, 12]), {
    stiffness: 85,
    damping: 18,
  });

  // True 3D tilted elliptical orbit around the Soy orb (front arc in front, back arc behind)
  const orbitTrackRef = useRef<HTMLDivElement>(null);
  const orbitItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const orbitHoverRef = useRef(false);

  useEffect(() => {
    const trackEl = orbitTrackRef.current;
    if (!trackEl) return;

    let rx = 285;
    let ry = 70;
    const measure = (w: number, h: number) => {
      rx = Math.max(120, w * 0.5);
      ry = Math.max(36, h * 0.5);
    };
    measure(trackEl.offsetWidth, trackEl.offsetHeight);

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver((entries) => {
            const e = entries[0];
            if (e) measure(e.contentRect.width, e.contentRect.height);
          })
        : null;
    ro?.observe(trackEl);

    const tiltRad = (-10 * Math.PI) / 180;
    const cosT = Math.cos(tiltRad);
    const sinT = Math.sin(tiltRad);
    const count = ORBIT_TILES.length;

    let phase = 0.42; // Pleasant starting diagonal spread
    let speed = 0.24; // ~26s per full serene revolution
    let lastNow = performance.now();
    let rafId = 0;

    let bobTime = 0;
    const place = () => {
      for (let i = 0; i < count; i++) {
        const el = orbitItemRefs.current[i];
        if (!el) continue;
        const a = phase + (i * Math.PI * 2) / count;
        const ex = Math.cos(a) * rx;
        const ey = Math.sin(a) * ry;
        const x = ex * cosT - ey * sinT;
        // Subtle individual vertical breathing drift as each capsule orbits
        const bob = Math.sin(bobTime * 1.15 + i * 1.4) * 5.5;
        const y = ex * sinT + ey * cosT + bob;

        // Depth: sin(a) = -1 (far behind orb) → +1 (closest in front of orb)
        const depthRaw = Math.sin(a);
        const depth01 = (depthRaw + 1) * 0.5;
        const scale = 0.78 + depth01 * 0.28;
        const opacity = 0.34 + depth01 * 0.66;
        const z = depthRaw >= 0 ? 22 : 4;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(z);
      }
    };

    place();
    if (prefersReduced) {
      return () => {
        ro?.disconnect();
      };
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      bobTime += dt;

      // Smoothly coast to a pause when hovering any capsule
      const targetSpeed = orbitHoverRef.current ? 0 : 0.26;
      speed += (targetSpeed - speed) * (1 - Math.exp(-5.5 * dt));
      phase += dt * speed;

      place();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [prefersReduced]);

  const clientToolsMap = React.useMemo(
    () => ({
      submit_booking: handleSubmitBookingTool,
      save_note: handleSaveNoteTool,
      update_design: handleUpdateDesignTool,
      open_website_builder: handleOpenBuilderTool,
    }),
    [
      handleOpenBuilderTool,
      handleSaveNoteTool,
      handleSubmitBookingTool,
      handleUpdateDesignTool,
    ]
  );

  const conversation = useConversation({
    clientTools: clientToolsMap,
    onConnect: () => {
      setErrorNote("");
      playCrystalTone("connect");
    },
    onDisconnect: () => {
      playCrystalTone("end");
    },
    onMessage: (msg) => {
      if (typeof msg.message === "string" && msg.message.trim()) {
        setTranscriptLine(msg.message.trim());
      }
    },
    onError: (err) => {
      setErrorNote(
        typeof err === "string" && err
          ? err
          : "Could not connect to Soy voice right now. Check microphone access or ask by text."
      );
    },
  });

  const isConnected = conversation.status === "connected";
  const isConnecting = conversation.status === "connecting";
  const isSpeaking = isConnected && conversation.isSpeaking;
  const isListening = isConnected && !conversation.isSpeaking;

  const conversationRef = useRef(conversation);
  useEffect(() => {
    conversationRef.current = conversation;
  }, [conversation]);

  // Smoothly navigate to /builder only AFTER Soy finishes her confirmation sentence
  useEffect(() => {
    if (!pendingBuilderNav) return;
    const dest = pendingBuilderTargetRef.current;
    if (!dest) return;

    if (isSpeaking) {
      sawSpeakingAfterToolRef.current = true;
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
      return;
    }

    if (sawSpeakingAfterToolRef.current && !isSpeaking) {
      // Let her last word trail naturally for 650ms before switching routes
      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(() => {
        const target = pendingBuilderTargetRef.current;
        if (!target) return;
        pendingBuilderTargetRef.current = null;
        sawSpeakingAfterToolRef.current = false;
        setPendingBuilderNav(false);
        clearPendingBuilderTimers();
        router.push(target);
      }, 650);
    } else if (!isConnected && !isConnecting) {
      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(() => {
        const target = pendingBuilderTargetRef.current;
        if (!target) return;
        pendingBuilderTargetRef.current = null;
        sawSpeakingAfterToolRef.current = false;
        setPendingBuilderNav(false);
        clearPendingBuilderTimers();
        router.push(target);
      }, 300);
    }
  }, [
    clearPendingBuilderTimers,
    isConnected,
    isConnecting,
    isSpeaking,
    pendingBuilderNav,
    router,
  ]);

  // Frame-accurate audio sampler pulled straight inside SoyGlslOrb's rAF loop.
  // Eliminates 20Hz setInterval staircase jitter and React re-render overhead.
  useEffect(() => {
    const avgBand = (arr: Uint8Array | undefined, startFrac: number, endFrac: number) => {
      if (!arr || arr.length === 0) return 0;
      const start = Math.floor(arr.length * startFrac);
      const end = Math.max(start + 1, Math.floor(arr.length * endFrac));
      let sum = 0;
      for (let i = start; i < end; i++) sum += arr[i];
      return Math.min(1, sum / ((end - start) * 210));
    };

    const shapeVoice = (val: number, floor: number, exp: number) => {
      if (!Number.isFinite(val) || val <= floor) return 0;
      const norm = Math.min(1, (val - floor) / (1 - floor));
      return Math.pow(norm, exp);
    };

    sampleAudioRef.current = () => {
      const conv = conversationRef.current;
      if (!conv || conv.status !== "connected") {
        inputPeakRef.current = 0.32;
        outputPeakRef.current = 0.45;
        return { level: 0, low: 0, mid: 0, high: 0 };
      }

      try {
        const speaking = Boolean(conv.isSpeaking);
        if (!speaking && conv.isMuted) {
          return { level: 0, low: 0, mid: 0, high: 0 };
        }

        const rawVol = speaking
          ? conv.getOutputVolume()
          : conv.getInputVolume();
        const freq = speaking
          ? conv.getOutputByteFrequencyData()
          : conv.getInputByteFrequencyData();

        const rawLow = avgBand(freq, 0.0, 0.16);
        const rawMid = avgBand(freq, 0.16, 0.46);
        const rawHigh = avgBand(freq, 0.46, 0.85);

        // Combine RMS volume with FFT energy so both quiet and bright voices register smoothly
        const combinedRaw = Math.max(
          Number.isFinite(rawVol) ? rawVol : 0,
          rawLow * 0.65 + rawMid * 0.55 + rawHigh * 0.25
        );

        // Adaptive peak tracking keeps quiet laptop mics lively without amplifying silence
        if (speaking) {
          outputPeakRef.current = Math.max(
            0.36,
            Math.max(combinedRaw, outputPeakRef.current * 0.996)
          );
          const scaled = combinedRaw / outputPeakRef.current;
          const level = shapeVoice(scaled, 0.04, 0.78);
          const low = Math.max(level * 0.78, shapeVoice(rawLow * 1.45, 0.05, 0.82));
          const mid = Math.max(level * 0.68, shapeVoice(rawMid * 1.55, 0.05, 0.82));
          const high = Math.max(level * 0.45, shapeVoice(rawHigh * 1.75, 0.04, 0.85));
          return { level, low, mid, high };
        }

        inputPeakRef.current = Math.max(
          0.22,
          Math.max(combinedRaw, inputPeakRef.current * 0.995)
        );
        const scaled = combinedRaw / inputPeakRef.current;
        const level = shapeVoice(scaled, 0.055, 0.72);
        const low = Math.max(level * 0.82, shapeVoice(rawLow * 1.85, 0.06, 0.78));
        const mid = Math.max(level * 0.74, shapeVoice(rawMid * 2.0, 0.06, 0.78));
        const high = Math.max(level * 0.52, shapeVoice(rawHigh * 2.2, 0.05, 0.82));
        return { level, low, mid, high };
      } catch {
        return { level: 0, low: 0, mid: 0, high: 0 };
      }
    };

    return () => {
      sampleAudioRef.current = null;
    };
  }, []);

  useEffect(() => {
    modeRef.current = isSpeaking
      ? 3
      : isListening
        ? 2
        : isConnecting
          ? 1
          : 0;
  }, [isConnecting, isListening, isSpeaking]);

  const loadAudioInputs = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) {
      return;
    }
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      setDevices(list.filter((d) => d.kind === "audioinput"));
    } catch {
      // Ignore enumerate failure
    }
  }, []);

  const handleOrbClick = useCallback(async () => {
    setPulseKey((k) => k + 1);
    setErrorNote("");

    if (isConnected || isConnecting) {
      conversation.endSession();
      setTranscriptLine("");
      return;
    }

    if (!ELEVENLABS_AGENT_ID) {
      playCrystalTone("open");
      setTextOpen(true);
      setErrorNote("ElevenLabs agent ID missing — opening text chat.");
      return;
    }

    playCrystalTone("open");

    try {
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      }
      await loadAudioInputs();

      conversation.startSession({
        agentId: ELEVENLABS_AGENT_ID,
        connectionType: "webrtc",
        clientTools: clientToolsMap,
      });
    } catch {
      setErrorNote(
        "Allow microphone access to talk live with Soy — or ask by text below."
      );
      setTextOpen(true);
    }
  }, [clientToolsMap, conversation, isConnected, isConnecting, loadAudioInputs]);

  const handleMicSwitch = useCallback(
    async (deviceId: string) => {
      setSelectedMicId(deviceId);
      if (!isConnected) return;
      try {
        await conversation.changeInputDevice({ inputDeviceId: deviceId });
      } catch {
        setErrorNote("Could not switch microphone device.");
      }
    },
    [conversation, isConnected]
  );

  const sendTextFallback = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const q = textInput.trim();
      if (!q || textStreaming) return;

      idRef.current += 1;
      const uId = `u_${idRef.current}`;
      idRef.current += 1;
      const aId = `a_${idRef.current}`;

      const history = textMessages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      setTextMessages((prev) => [
        ...prev,
        { id: uId, role: "user", content: q },
        { id: aId, role: "assistant", content: "" },
      ]);
      setTextInput("");
      setTextStreaming(true);

      let navHref: string | null = null;
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [...history, { role: "user", content: q }],
            mode: "chat",
            currentPath: "/",
          }),
        });
        if (!res.ok || !res.body) throw new Error("offline");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() || "";
          for (const evt of events) {
            const line = evt.trim();
            if (!line.startsWith("data: ")) continue;
            const payload = line.slice(6);
            if (!payload || payload === "[DONE]") continue;
            try {
              const parsed = JSON.parse(payload) as {
                meta?: { navigateTo?: SuggestedLink | null; suggestedLinks?: SuggestedLink[] };
                text?: string;
              };
              if (parsed.meta) {
                const { navigateTo, suggestedLinks } = parsed.meta;
                setTextMessages((prev) =>
                  prev.map((m) =>
                    m.id === aId
                      ? {
                          ...m,
                          navigatedTo: navigateTo ?? m.navigatedTo,
                          suggestedLinks: suggestedLinks ?? m.suggestedLinks,
                        }
                      : m
                  )
                );
                if (navigateTo?.href) navHref = navigateTo.href;
              }
              if (parsed.text) {
                setTextMessages((prev) =>
                  prev.map((m) =>
                    m.id === aId ? { ...m, content: m.content + parsed.text } : m
                  )
                );
              }
            } catch {
              // ignore chunk error
            }
          }
        }
        if (navHref) {
          window.setTimeout(() => {
            if (navHref) router.push(navHref);
          }, 560);
        }
      } catch {
        setTextMessages((prev) =>
          prev.map((m) =>
            m.id === aId
              ? { ...m, content: "Unable to reply right now — visit /contact or /services." }
              : m
          )
        );
      } finally {
        setTextStreaming(false);
      }
    },
    [router, textInput, textMessages, textStreaming]
  );

  const siteStyle = SITE_THEME_STYLES[design.siteTheme];

  return (
    <section
      ref={stageRef}
      onPointerMove={(e) => {
        if (prefersReduced || !stageRef.current) return;
        const r = stageRef.current.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        mouseX.set(nx);
        mouseY.set(ny);
        mouseRef.current = { x: nx, y: ny };
      }}
      onPointerLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
        mouseRef.current = { x: 0, y: 0 };
      }}
      className={`relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pb-6 pt-[66px] transition-colors duration-700 sm:pb-6 sm:pt-[64px] ${siteStyle.bg}`}
    >
      {/* Architectural Dark Grid + Soft Neutral Pearl Nebula + Tactile Film Grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Crisp Architectural Grid fading out toward viewport edges */}
        <div
          className={`absolute inset-0 overflow-hidden ${siteStyle.isLight ? "opacity-[0.28]" : "opacity-[0.38]"}`}
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 84% 76% at 50% 54%, #000 0%, rgba(0,0,0,0.55) 56%, transparent 94%)",
            maskImage:
              "radial-gradient(ellipse 84% 76% at 50% 54%, #000 0%, rgba(0,0,0,0.55) 56%, transparent 94%)",
          }}
        >
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { x: [0, 52], y: [0, 52] }
            }
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-[52px] will-change-transform"
            style={{
              backgroundImage: siteStyle.isLight
                ? "linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)"
                : "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
        </div>

        {/* Ambient Slow-Drifting Studio Light Curtains */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ["-8%", "8%", "-8%"],
                  opacity: [0.1, 0.22, 0.1],
                }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 left-[18%] h-[420px] w-[520px] -rotate-[22deg] rounded-full blur-[120px] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(255,255,255,0.28) 0%, transparent 72%)",
          }}
        />
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ["10%", "-10%", "10%"],
                  opacity: [0.08, 0.18, 0.08],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-80px] right-[12%] h-[380px] w-[540px] rotate-[18deg] rounded-full blur-[125px] will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(212,212,216,0.26) 0%, transparent 72%)",
          }}
        />

        {/* Neutral Monochrome Ambient Glass Sheen */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [0.98, 1.08, 0.98],
                  opacity: isConnected ? [0.28, 0.48, 0.28] : [0.16, 0.28, 0.16],
                }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-[56%] h-[460px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[135px]"
          style={{
            background:
              "radial-gradient(circle, rgba(245,245,247,0.34) 0%, rgba(161,161,166,0.14) 48%, transparent 76%)",
          }}
        />

        {/* Tactile Anodized Film Grain */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-screen"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      {/* Cohesive Apple-Style Top Heading & Short Description (exact site font stack) */}
      <div className="relative z-20 mx-auto max-w-[680px] px-5 text-center">
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[36px] font-semibold leading-[1.05] tracking-[-0.032em] text-[#F5F5F7] sm:text-[44px] lg:text-[48px]"
        >
          Meet{" "}
          <span className="text-siri-gradient">
            Soy.
          </span>
        </motion.h1>
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto mt-1.5 max-w-[580px] px-2 text-[14px] font-normal leading-[1.45] tracking-[-0.012em] sm:text-[16px] ${
            siteStyle.isLight ? "text-[#6E6E73]" : "text-[#A1A1A6]"
          }`}
        >
          NeuraGen&apos;s voice intelligence. Calm, natural, and built to listen.
        </motion.p>
      </div>

      {/* Bold Apple Display "NEURAGEN" Wordmark with animated gradient light glow */}
      <motion.div
        aria-hidden
        initial={prefersReduced ? false : { opacity: 0, y: 10, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none relative z-10 mt-14 mb-3 flex w-full select-none flex-col items-center px-4 text-center sm:mb-0 sm:mt-4"
      >
        {/* Soft sweeping gradient light bloom behind the bold wordmark */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: ["-16%", "16%", "-16%"],
                  opacity: [0.26, 0.52, 0.26],
                }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[110px] w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[56px] will-change-transform sm:h-[140px]"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(255,255,255,0.42) 0%, rgba(212,212,216,0.18) 45%, transparent 78%)",
          }}
        />
        <span
          className={`relative z-10 inline-block whitespace-nowrap font-display text-[clamp(2.9rem,9.2vw,7rem)] font-bold leading-[0.94] tracking-[-0.042em] ${
            siteStyle.isLight ? "text-shader-dark" : "text-shader-hero"
          }`}
        >
          NEURAGEN
        </span>
      </motion.div>

      {/* Separate Dedicated Monumental Orb Stage with 3D Tilted Elliptical Orbit */}
      <div className="relative z-10 flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 sm:px-8">
        <div className="relative -mt-1 flex h-[315px] w-full items-center justify-center sm:mt-0 sm:h-[380px] lg:h-[408px]">
          {/* Soft Live-Morphed Halo Glow driven smoothly at 60fps directly by SoyGlslOrb */}
          <div
            ref={haloRef}
            aria-hidden
            className="pointer-events-none absolute z-[3] h-[270px] w-[270px] rounded-full opacity-30 blur-[94px] transition-all duration-700 will-change-transform sm:h-[360px] sm:w-[360px]"
            style={{
              background: HALO_GRADIENTS[design.orbTheme],
            }}
          />

          {/* Invisible sizing anchor for tilted 3D elliptical capsule orbit (no visible ring) */}
          <div
            ref={orbitTrackRef}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 z-[4] h-[112px] w-[276px] -translate-x-1/2 -translate-y-1/2 -rotate-[10deg] sm:h-[164px] sm:w-[590px] lg:h-[186px] lg:w-[700px]"
          />

          {/* MIDDLE LAYER (z-10): Bigger, Monumental Neutral Apple Liquid-Glass Soy Orb */}
          <motion.div
            style={{ perspective: 1100 }}
            animate={
              prefersReduced
                ? undefined
                : isConnected
                  ? { y: [-2, -6, -2] }
                  : { y: [0, -5, 0] }
            }
            transition={{
              duration: isConnected ? 5.2 : 7.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Subtle Continuous Living Pulse Waves around the Soy Orb */}
            {!prefersReduced && (
              <>
                <motion.span
                  aria-hidden
                  animate={{ scale: [0.88, 1.38], opacity: [0.18, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-white/25 sm:h-[310px] sm:w-[310px]"
                />
                <motion.span
                  aria-hidden
                  animate={{ scale: [0.88, 1.38], opacity: [0.14, 0] }}
                  transition={{ duration: 4.8, delay: 2.4, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-white/20 sm:h-[310px] sm:w-[310px]"
                />
              </>
            )}

            {/* Gentle Click / Connect Optical Shockwaves */}
            <AnimatePresence mode="popLayout">
              <motion.span
                key={`orb-shock-a-${pulseKey}`}
                initial={prefersReduced ? false : { scale: 0.88, opacity: 0.48 }}
                animate={{ scale: 1.48, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-white/40 sm:h-[310px] sm:w-[310px]"
              />
            </AnimatePresence>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={`orb-shock-b-${pulseKey}`}
                initial={prefersReduced ? false : { scale: 0.85, opacity: 0.26 }}
                animate={{ scale: 1.72, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-white/20 sm:h-[310px] sm:w-[310px]"
              />
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={() => void handleOrbClick()}
              style={
                prefersReduced
                  ? undefined
                  : { x: orbPullX, y: orbPullY, rotateX: tiltX, rotateY: tiltY }
              }
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              aria-label={
                isConnected
                  ? "End live voice call with Soy"
                  : isConnecting
                    ? "Connecting to Soy voice agent"
                    : "Tap Soy orb to speak"
              }
              title={
                isConnected
                  ? "Tap orb to end voice call"
                  : "Tap orb to talk live with Soy"
              }
              className="group relative flex h-[300px] w-[300px] cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/55 sm:h-[378px] sm:w-[378px] lg:h-[412px] lg:w-[412px]"
            >
              <SoyGlslOrb
                sampleAudioRef={sampleAudioRef}
                modeRef={modeRef}
                mouseRef={mouseRef}
                themeRef={themeRef}
                haloRef={haloRef}
                reducedMotion={prefersReduced}
              />
              {/* Centered minimal Liquid Glass mic icon */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {isConnected && conversation.isMuted ? (
                  <MicOff className="h-8 w-8 text-rose-200/90 drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:scale-110 sm:h-10 sm:w-10" />
                ) : (
                  <Mic
                    className={`h-8 w-8 stroke-[1.6] drop-shadow-[0_0_18px_rgba(255,255,255,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:text-white sm:h-10 sm:w-10 ${
                      isConnecting
                        ? "animate-pulse text-white/60"
                        : isConnected
                          ? "text-white drop-shadow-[0_0_22px_rgba(255,255,255,0.8)]"
                          : "text-white/75"
                    }`}
                  />
                )}
              </span>
            </motion.button>
          </motion.div>

          {/* 6 Sleek VisionOS Frosted Glass Capsule Pills orbiting in true 3D depth */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {ORBIT_TILES.map((tile, idx) => (
              <div
                key={tile.label}
                ref={(el) => {
                  orbitItemRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  orbitHoverRef.current = true;
                }}
                onMouseLeave={() => {
                  orbitHoverRef.current = false;
                }}
                className="pointer-events-auto absolute left-1/2 top-1/2 will-change-transform"
              >
                <Link
                  href={tile.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.18] bg-[#121214]/80 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#F5F5F7] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl transition-colors duration-200 hover:border-white/55 hover:bg-white/[0.16] hover:text-white sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[10.5px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/80 shadow-[0_0_6px_rgba(255,255,255,0.65)]" />
                  {tile.label}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle centered caption below orbit */}
        <p className="pointer-events-none relative z-20 mb-2 mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#86868B]">
          Soy Voice AI · 28 Services
        </p>

        {/* Ultra-Minimal Voice Controls & Optional Text Chat */}
        <div className="relative z-20 flex flex-col items-center gap-3">
          {!isConnected && !isConnecting ? (
            <div className="flex flex-wrap items-center justify-center gap-4 text-[13px]">
              <button
                type="button"
                onClick={() => void handleOrbClick()}
                className="group/cta relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/[0.18] bg-white/[0.045] px-5 py-2 font-medium text-[#F5F5F7] backdrop-blur-md transition duration-300 hover:scale-[1.03] hover:border-white/40 hover:bg-white/[0.1] active:scale-[0.97]"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/cta:translate-x-full"
                />
                <motion.span
                  animate={prefersReduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1.5 w-1.5 rounded-full bg-[#F5F5F7] shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                />
                Talk to Soy
              </button>
              <button
                type="button"
                onClick={() => setTextOpen((v) => !v)}
                className="px-2 py-2 font-normal text-[#86868B] transition hover:text-[#F5F5F7]"
              >
                {textOpen ? "Hide chat" : "Ask by text"}
              </button>
              <Link
                href="/builder"
                className="px-2 py-2 font-normal text-[#86868B] transition hover:text-[#F5F5F7]"
              >
                Website Builder
              </Link>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2.5"
            >
              <div className="flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#161617]/90 px-4 py-1.5 backdrop-blur-2xl">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isConnecting
                      ? "animate-pulse bg-white/50"
                      : conversation.isSpeaking
                        ? "animate-pulse bg-[#F5F5F7]"
                        : "bg-white/80"
                  }`}
                />
                <span className="text-[12.5px] font-medium text-[#F5F5F7]">
                  {isConnecting
                    ? "Connecting Soy..."
                    : conversation.isSpeaking
                      ? "Soy is speaking..."
                      : "Listening..."}
                </span>

                {isConnected && (
                  <>
                    <span className="h-3.5 w-[1px] bg-white/15" />
                    <button
                      type="button"
                      onClick={() => {
                        playCrystalTone("mute");
                        conversation.setMuted(!conversation.isMuted);
                      }}
                      aria-label={conversation.isMuted ? "Unmute mic" : "Mute mic"}
                      className="rounded-full p-1.5 text-[#D1D5DB] transition hover:bg-white/10 hover:text-white"
                    >
                      {conversation.isMuted ? (
                        <MicOff className="h-3.5 w-3.5 text-rose-300" />
                      ) : (
                        <Mic className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {devices.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setShowDevices((v) => !v)}
                        aria-label="Choose microphone"
                        className="rounded-full p-1.5 text-[#D1D5DB] transition hover:bg-white/10 hover:text-white"
                      >
                        <Settings2 className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        conversation.endSession();
                        setTranscriptLine("");
                      }}
                      aria-label="End voice call"
                      className="rounded-full bg-rose-500/20 p-1.5 text-rose-200 transition hover:bg-rose-500/35"
                    >
                      <PhoneOff className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>

              {showDevices && devices.length > 0 && (
                <select
                  value={selectedMicId}
                  onChange={(e) => void handleMicSwitch(e.target.value)}
                  aria-label="Select microphone input"
                  className="rounded-full border border-white/[0.15] bg-[#161617] px-3 py-1 text-[12px] text-[#E5E7EB] focus:outline-none"
                >
                  <option value="">Default Microphone</option>
                  {devices.map((d) => (
                    <option key={d.deviceId} value={d.deviceId}>
                      {d.label || `Microphone ${d.deviceId.slice(0, 5)}`}
                    </option>
                  ))}
                </select>
              )}

              {transcriptLine && (
                <p className="max-w-[540px] text-center text-[13px] leading-relaxed text-[#D1D5DB]">
                  “{transcriptLine}”
                </p>
              )}
            </motion.div>
          )}

          {!isConnected && !isConnecting && (
            <p className={`text-[11px] font-normal tracking-[-0.005em] ${siteStyle.isLight ? "text-[#6E6E73]" : "text-[#6E6E73]"}`}>
              Try saying to Soy to keep a custom theme
            </p>
          )}

          {errorNote && (
            <p className="max-w-[460px] text-center text-[12px] text-amber-300/90">
              {errorNote}
            </p>
          )}

          {noteBanner && (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.06] px-3 py-1 text-[11.5px] font-medium text-[#F5F5F7] backdrop-blur-xl">
              <StickyNote className="h-3 w-3 text-[#D1D5DB]" />
              {noteBanner}
            </div>
          )}

          {(designBanner || isDesignModified(design)) && (
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-3 py-1 text-[11.5px] font-medium text-[#F5F5F7] backdrop-blur-xl">
              <Sparkles className="h-3 w-3 text-[#D1D5DB]" />
              <span>{designBanner || "Custom design active"}</span>
              <button
                type="button"
                onClick={resetDesign}
                className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-black/40 px-2 py-0.5 text-[10.5px] text-[#D1D5DB] transition hover:border-white/35 hover:text-white"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Sleek Monochrome Booking Confirmation Card filed live by Soy */}
        <AnimatePresence>
          {bookingReceipt && (
            <motion.div
              key={bookingReceipt.inquiryId}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 w-full max-w-[480px] rounded-[20px] border border-white/[0.14] bg-[#161617]/90 p-4 text-left shadow-[0_24px_60px_-16px_rgba(0,0,0,0.92)] backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5F5F7] text-black">
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-[#F5F5F7]">
                      Booking filed by Soy
                    </p>
                    <p className="text-[11px] text-[#86868B]">
                      Ref {bookingReceipt.inquiryId}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Dismiss booking receipt"
                  onClick={() => setBookingReceipt(null)}
                  className="rounded-full p-1 text-[#86868B] transition hover:bg-white/[0.08] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3 space-y-1 text-[12.5px] leading-relaxed text-[#D1D5DB]">
                <p>
                  <span className="text-[#86868B]">For:</span>{" "}
                  <span className="font-medium text-[#F5F5F7]">
                    {bookingReceipt.fullName}
                  </span>{" "}
                  · {bookingReceipt.email}
                </p>
                <p>
                  <span className="text-[#86868B]">Track:</span>{" "}
                  {bookingReceipt.serviceCategory}
                  {bookingReceipt.preferredTime
                    ? ` · ${bookingReceipt.preferredTime}`
                    : ""}
                </p>
                <p className="line-clamp-2 text-[#A1A1A6]">
                  {bookingReceipt.projectDetails}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Link
                  href={SITE_CONFIG.bookingUrl}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[11.5px] font-semibold text-black transition hover:bg-white"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Pick exact date
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-3 py-1.5 text-[11.5px] text-[#E5E7EB] transition hover:border-white/35 hover:text-white"
                >
                  Contact page
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Saved Notes list (only visible when Soy jotted down details) */}
        <AnimatePresence>
          {savedNotes.length > 0 && (
            <motion.div
              key="soy-saved-notes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-3 w-full max-w-[480px] rounded-[18px] border border-white/[0.1] bg-[#141416]/85 p-3.5 text-left backdrop-blur-xl"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#A1A1A6]">
                  <StickyNote className="h-3.5 w-3.5 text-[#D1D5DB]" />
                  Notes captured by Soy ({savedNotes.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSavedNotes([]);
                    try {
                      window.localStorage.removeItem("neuragen_soy_notes");
                    } catch {
                      // ignore
                    }
                  }}
                  className="text-[11px] text-[#86868B] transition hover:text-[#F5F5F7]"
                >
                  Clear
                </button>
              </div>
              <ul className="space-y-1.5 text-[12px] text-[#D1D5DB]">
                {savedNotes.slice(0, 3).map((n) => (
                  <li
                    key={n.id}
                    className="rounded-xl border border-white/[0.06] bg-black/35 px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#86868B]">
                      <span className="font-medium text-[#E5E7EB]">{n.topic}</span>
                      <span>{n.createdAt}</span>
                    </div>
                    <p className="mt-0.5 leading-snug text-[#A1A1A6]">{n.details}</p>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Discreet Optional Text Chat Sheet */}
        <AnimatePresence>
          {textOpen && (
            <motion.div
              key="soy-minimal-chat"
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 w-full max-w-[560px] overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#161617]/90 p-4 text-left shadow-[0_28px_70px_-16px_rgba(0,0,0,0.94)] backdrop-blur-2xl"
            >
              <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.08] pb-2">
                <span className="flex items-center gap-2 text-[12px] font-medium text-[#A1A1A6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F7]" />
                  Ask Soy · NeuraGen
                </span>
                <button
                  type="button"
                  aria-label="Close chat"
                  onClick={() => setTextOpen(false)}
                  className="rounded-full p-1 text-[#86868B] transition hover:bg-white/[0.08] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {textMessages.length > 0 && (
                <div className="mb-3 max-h-[190px] space-y-2.5 overflow-y-auto pr-1 text-[13.5px] leading-relaxed text-[#D1D5DB]">
                  {textMessages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${
                        m.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[92%] rounded-2xl px-3.5 py-2 ${
                          m.role === "user"
                            ? "bg-[#F5F5F7] text-black"
                            : "border border-white/[0.08] bg-black/45"
                        }`}
                      >
                        {m.content ? (
                          m.role === "assistant" ? (
                            renderFormattedInline(m.content)
                          ) : (
                            m.content
                          )
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 animate-spin text-white/75" />
                        )}
                      </div>
                      {m.role === "assistant" &&
                        m.suggestedLinks &&
                        m.suggestedLinks.length > 0 &&
                        m.content && (
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {m.suggestedLinks.map((lnk) => (
                              <button
                                key={lnk.href}
                                type="button"
                                onClick={() => router.push(lnk.href)}
                                className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-black/40 px-2.5 py-0.5 text-[11px] text-[#E5E7EB] transition hover:border-white/40 hover:text-white"
                              >
                                {lnk.label}
                                <ArrowUpRight className="h-3 w-3 text-[#A1A1A6]" />
                              </button>
                            ))}
                          </div>
                        )}
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={(e) => void sendTextFallback(e)} className="flex items-center gap-2">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder='Ask about services or say "Open Game Audio"...'
                  className="flex-1 rounded-full border border-white/[0.12] bg-black/50 px-3.5 py-2 text-[13.5px] text-white placeholder:text-[#86868B] focus:border-white/45 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!textInput.trim() || textStreaming}
                  aria-label="Send message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-black transition hover:bg-white disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function SoyHeroOrb() {
  return (
    <ConversationProvider>
      <SoyHeroOrbInner />
    </ConversationProvider>
  );
}
