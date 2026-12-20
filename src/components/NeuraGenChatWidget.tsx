"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Check,
  Compass,
  Copy,
  Maximize2,
  MessageSquare,
  Mic,
  MicOff,
  Minimize2,
  Navigation,
  Radio,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  Wand2,
  X,
} from "lucide-react";
import { BrandSymbol } from "./BrandLogo";

type WidgetMode = "chat" | "scope" | "voice";

interface SuggestedLink {
  label: string;
  href: string;
}

interface ChatEntry {
  id: string;
  role: "user" | "assistant";
  content: string;
  serviceHint?: string;
  suggestedLinks?: SuggestedLink[];
  navigatedTo?: SuggestedLink;
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionResultItem;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  }
}

const GREETING_STORAGE_KEY = "neuragen_assistant_greeted_v1";

const WELCOME_MSG: ChatEntry = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey! I'm **Soy**, your NeuraGen studio AI. Ask me anything about our 28 services, pricing, free tools, or tell me where you want to go (*\"Take me to Game Audio\"*, *\"Open the ROI calculator\"*) and I'll navigate right there.",
  suggestedLinks: [
    { label: "All 28 Services", href: "/services" },
    { label: "Free AI & Audio Tools", href: "/tools" },
    { label: "Work & Live Demos", href: "/work" },
    { label: "Get a Quote", href: "/contact" },
  ],
};

const QUICK_PROMPTS = [
  "What does NeuraGen do?",
  "Take me to Game Audio",
  "How do pilots & pricing work?",
  "Open the AI ROI Calculator",
];

const SCOPE_DISCIPLINES = [
  { label: "AI & Agents", serviceOption: "AI Agents" },
  { label: "Data & Vision", serviceOption: "Data Annotation" },
  { label: "Web & SaaS", serviceOption: "SaaS Development" },
  { label: "UI/UX Design", serviceOption: "UI/UX Design" },
  { label: "BI Dashboards", serviceOption: "Business Intelligence" },
  { label: "Game & AI Audio", serviceOption: "Game Audio" },
] as const;

const SCOPE_STAGES = [
  "Calibration Pilot (2–4 wks)",
  "Full Production Build",
  "Audit & Advisory",
] as const;

const emptySubscribe = () => () => {};

function useSpeechRecognitionSupport() {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      typeof window !== "undefined" &&
      Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    () => false
  );
}

function useSpeechSynthesisSupport() {
  return useSyncExternalStore(
    emptySubscribe,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );
}

function playUiTone(
  kind: "open" | "start" | "stop" | "done" | "navigate"
) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const triggerNote = (
      freq: number,
      endFreq: number,
      delay: number,
      dur: number,
      vol = 0.032
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + delay);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + delay + dur);
      gain.gain.setValueAtTime(0.0005, now + delay);
      gain.gain.exponentialRampToValueAtTime(vol, now + delay + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    };

    if (kind === "open") {
      triggerNote(523.25, 659.25, 0, 0.11, 0.028);
      triggerNote(659.25, 783.99, 0.045, 0.13, 0.024);
    } else if (kind === "navigate") {
      triggerNote(587.33, 880, 0, 0.13, 0.028);
    } else if (kind === "start") {
      triggerNote(520, 760, 0, 0.1, 0.03);
    } else if (kind === "done") {
      triggerNote(640, 880, 0, 0.12, 0.028);
    } else {
      triggerNote(460, 340, 0, 0.09, 0.024);
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 380);
  } catch {
    // Web Audio unavailable
  }
}

function unlockSpeechSynthesis() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    window.speechSynthesis.getVoices();
  } catch {
    // Ignore wake failure
  }
}

function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(
      /\/(services|solutions|industries|work|insights|about|contact|tools|templates|stack|privacy-policy|terms-and-conditions)(\/[a-z0-9-#]+)?/g,
      ""
    )
    .replace(/\s+/g, " ")
    .trim();
}

function extractRouteLinks(text: string): SuggestedLink[] {
  const matches = text.match(
    /\/(?:services|solutions|industries|work|insights|about|contact|tools|templates|stack|privacy-policy|terms-and-conditions)(?:\/[a-z0-9-]+)?(?:#[a-z0-9-]+)?/g
  );
  if (!matches) return [];
  const unique = Array.from(new Set(matches)).slice(0, 4);
  return unique.map((href) => {
    const clean = href.split("#")[0];
    const tail = clean.split("/").filter(Boolean).pop() ?? href;
    const label = tail
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    return { label, href };
  });
}

function renderFormattedInline(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[var(--text-white)]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--blue-light)]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{tok}</React.Fragment>;
  });
}

function FormattedMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-2 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
      {lines.map((raw, idx) => {
        const line = raw.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (line.startsWith("### ") || line.startsWith("## ")) {
          return (
            <div
              key={idx}
              className="pt-1 font-display text-[13.5px] font-semibold text-[var(--text-white)]"
            >
              {renderFormattedInline(line.replace(/^#{2,3}\s+/, ""))}
            </div>
          );
        }

        if (/^[-*•]\s+/.test(line)) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue-primary)]" />
              <span>{renderFormattedInline(line.replace(/^[-*•]\s+/, ""))}</span>
            </div>
          );
        }

        if (/^\d+\.\s+/.test(line)) {
          const num = line.match(/^(\d+\.)\s+/)?.[1];
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="font-mono text-xs font-semibold text-[var(--blue-primary)]">
                {num}
              </span>
              <span>{renderFormattedInline(line.replace(/^\d+\.\s+/, ""))}</span>
            </div>
          );
        }

        return (
          <p key={idx} className="text-[var(--text-white)]/92">
            {renderFormattedInline(line)}
          </p>
        );
      })}
    </div>
  );
}

export function NeuraGenChatWidget() {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const speechRecSupported = useSpeechRecognitionSupport();
  const ttsSupported = useSpeechSynthesisSupport();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [mode, setMode] = useState<WidgetMode>("chat");
  const [liveLoop, setLiveLoop] = useState(true);
  const [messages, setMessages] = useState<ChatEntry[]>([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [voiceError, setVoiceError] = useState("");

  const [selectedDiscipline, setSelectedDiscipline] = useState<string>(
    SCOPE_DISCIPLINES[0].label
  );
  const [selectedStage, setSelectedStage] = useState<string>(SCOPE_STAGES[0]);
  const [scopeGoal, setScopeGoal] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const autoSendVoiceRef = useRef(false);
  const transcriptRef = useRef("");
  const ttsQueueRef = useRef<string[]>([]);
  const ttsBusyRef = useRef(false);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const utterGuardTimerRef = useRef<number | null>(null);
  const onQueueEmptyCallbackRef = useRef<(() => void) | null>(null);
  const chromeKeepAliveRef = useRef<number | null>(null);
  const modeRef = useRef<WidgetMode>("chat");
  const liveLoopRef = useRef(true);
  const openRef = useRef(false);
  const startVoiceRef = useRef<(autoSend: boolean) => void>(() => undefined);
  const idCounterRef = useRef(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    liveLoopRef.current = liveLoop;
  }, [liveLoop]);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Auto-greet visitor cleanly once per session when browsing subpages (SoyJarvisHero greets in the Home Hero)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname === "/") return;
    try {
      if (window.sessionStorage.getItem(GREETING_STORAGE_KEY)) return;
    } catch {
      // SessionStorage unavailable
    }

    const showTimer = window.setTimeout(() => {
      if (!openRef.current) {
        setGreetingVisible(true);
        try {
          window.sessionStorage.setItem(GREETING_STORAGE_KEY, "1");
        } catch {
          // Ignore storage error
        }
      }
    }, 1150);

    return () => window.clearTimeout(showTimer);
  }, [pathname]);

  const dismissGreeting = useCallback(() => {
    setGreetingVisible(false);
    try {
      window.sessionStorage.setItem(GREETING_STORAGE_KEY, "1");
    } catch {
      // Ignore storage error
    }
  }, []);

  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}_${idCounterRef.current}`;
  };

  const stopSpeaking = useCallback(() => {
    ttsQueueRef.current = [];
    ttsBusyRef.current = false;
    activeUtteranceRef.current = null;
    onQueueEmptyCallbackRef.current = null;
    if (utterGuardTimerRef.current !== null) {
      window.clearTimeout(utterGuardTimerRef.current);
      utterGuardTimerRef.current = null;
    }
    if (chromeKeepAliveRef.current !== null) {
      window.clearInterval(chromeKeepAliveRef.current);
      chromeKeepAliveRef.current = null;
    }
    if (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      (window.speechSynthesis.speaking || window.speechSynthesis.pending)
    ) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingMsgId(null);
  }, []);

  const processTtsQueue = useCallback(
    function runNext(msgId?: string) {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      if (ttsBusyRef.current) return;

      if (utterGuardTimerRef.current !== null) {
        window.clearTimeout(utterGuardTimerRef.current);
        utterGuardTimerRef.current = null;
      }

      const nextSentence = ttsQueueRef.current.shift();
      if (!nextSentence) {
        activeUtteranceRef.current = null;
        setIsSpeaking(false);
        setSpeakingMsgId(null);
        if (chromeKeepAliveRef.current !== null) {
          window.clearInterval(chromeKeepAliveRef.current);
          chromeKeepAliveRef.current = null;
        }
        const cb = onQueueEmptyCallbackRef.current;
        onQueueEmptyCallbackRef.current = null;
        cb?.();
        return;
      }

      ttsBusyRef.current = true;
      setIsSpeaking(true);
      if (msgId) setSpeakingMsgId(msgId);

      const utter = new SpeechSynthesisUtterance(nextSentence);
      activeUtteranceRef.current = utter;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            (v.name.includes("Natural") || v.name.includes("Google"))
        ) ?? voices.find((v) => v.lang.startsWith("en"));
      if (preferred) utter.voice = preferred;
      utter.lang = preferred?.lang || "en-US";
      utter.rate = 1.02;
      utter.pitch = 1.0;

      if (chromeKeepAliveRef.current === null) {
        chromeKeepAliveRef.current = window.setInterval(() => {
          if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            window.speechSynthesis.pause();
            window.speechSynthesis.resume();
          }
        }, 9000);
      }

      const advance = () => {
        if (activeUtteranceRef.current !== utter) return;
        if (utterGuardTimerRef.current !== null) {
          window.clearTimeout(utterGuardTimerRef.current);
          utterGuardTimerRef.current = null;
        }
        ttsBusyRef.current = false;
        runNext(msgId);
      };

      utter.onend = advance;
      utter.onerror = advance;
      utterGuardTimerRef.current = window.setTimeout(
        advance,
        Math.max(4500, nextSentence.length * 105)
      );

      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utter);
    },
    []
  );

  const enqueueSpeech = useCallback(
    (text: string, msgId?: string, onAllFinished?: () => void) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        onAllFinished?.();
        return;
      }
      const clean = cleanTextForSpeech(text);
      if (!clean) {
        onAllFinished?.();
        return;
      }
      if (onAllFinished) {
        onQueueEmptyCallbackRef.current = onAllFinished;
      }
      ttsQueueRef.current.push(clean);
      processTtsQueue(msgId);
    },
    [processTtsQueue]
  );

  const speakFullMessage = useCallback(
    (text: string, msgId?: string) => {
      stopSpeaking();
      const clean = cleanTextForSpeech(text);
      if (!clean) return;
      const chunks = clean
        .split(/(?<=[.!?])\s+/)
        .map((c) => c.trim())
        .filter(Boolean);
      ttsQueueRef.current = chunks.length > 0 ? chunks : [clean];
      processTtsQueue(msgId);
    },
    [processTtsQueue, stopSpeaking]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Already stopped
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    if (scrollRef.current && mode !== "voice") {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming, open, mode]);

  useEffect(() => {
    if (open && mode === "chat") {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 140);
      return () => window.clearTimeout(timer);
    }
  }, [open, mode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      recognitionRef.current?.abort();
      stopSpeaking();
    };
  }, [stopSpeaking]);

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  }, []);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const navigateWithEffect = useCallback(
    (href: string) => {
      setRippleKey((k) => k + 1);
      playUiTone("navigate");
      router.push(href);
    },
    [router]
  );

  const sendMessage = useCallback(
    async (
      textOverride?: string,
      baseHistory?: ChatEntry[],
      modeOverride?: WidgetMode,
      serviceHint?: string,
      speakResponseEvenInChat?: boolean
    ) => {
      const activeMode = modeOverride ?? modeRef.current;
      const trimmed = (textOverride ?? input).trim();
      if (!trimmed || streaming) return;

      stopSpeaking();
      setRippleKey((k) => k + 1);

      const historySeed = baseHistory ?? messages;
      const userMsg: ChatEntry = {
        id: nextId("u"),
        role: "user",
        content: trimmed,
      };
      const assistantId = nextId("a");
      const assistantStub: ChatEntry = {
        id: assistantId,
        role: "assistant",
        content: "",
        serviceHint,
      };

      const conversation = [...historySeed, userMsg];
      setMessages([...conversation, assistantStub]);
      if (!textOverride) setInput("");
      setStreaming(true);

      const shouldVoiceReply =
        ttsSupported &&
        autoSpeak &&
        (activeMode === "voice" || Boolean(speakResponseEvenInChat));

      const controller = new AbortController();
      abortRef.current = controller;
      let speechSentenceBuffer = "";
      let streamDone = false;

      const scheduleAutoReListen = () => {
        if (
          activeMode === "voice" &&
          liveLoopRef.current &&
          openRef.current &&
          modeRef.current === "voice"
        ) {
          window.setTimeout(() => {
            if (openRef.current && modeRef.current === "voice") {
              startVoiceRef.current(true);
            }
          }, 380);
        }
      };

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            mode: activeMode,
            currentPath: pathname,
            messages: conversation
              .filter(
                (m) => m.id !== "welcome" && m.content.trim().length > 0
              )
              .map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        const contentType = res.headers.get("content-type") || "";
        if (!res.ok || !contentType.includes("text/event-stream")) {
          const errJson = await res.json().catch(() => ({}));
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content:
                      errJson?.message ||
                      "Let's jump straight to /services or /contact if you'd like quick help.",
                  }
                : m
            )
          );
          return;
        }

        const reader = res.body?.getReader();
        if (!reader) return;

        const decoder = new TextDecoder();
        let sseBuffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          sseBuffer += decoder.decode(value, { stream: true });

          const parts = sseBuffer.split("\n\n");
          sseBuffer = parts.pop() ?? "";

          for (const chunk of parts) {
            const line = chunk.trim();
            if (!line.startsWith("data:")) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;

            try {
              const parsed = JSON.parse(payload) as {
                meta?: {
                  navigateTo?: SuggestedLink | null;
                  suggestedLinks?: SuggestedLink[];
                  serviceOption?: string | null;
                };
                text?: string;
              };

              if (parsed.meta) {
                const { navigateTo, suggestedLinks, serviceOption } = parsed.meta;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? {
                          ...m,
                          suggestedLinks: suggestedLinks ?? m.suggestedLinks,
                          navigatedTo: navigateTo ?? m.navigatedTo,
                          serviceHint: serviceOption ?? m.serviceHint,
                        }
                      : m
                  )
                );
                if (navigateTo?.href) {
                  navigateWithEffect(navigateTo.href);
                }
              }

              if (parsed.text) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.text }
                      : m
                  )
                );

                if (shouldVoiceReply) {
                  speechSentenceBuffer += parsed.text;
                  const sentenceMatch = speechSentenceBuffer.match(
                    /^([\s\S]*?[.!?])(\s+[\s\S]*|\n[\s\S]*)$/
                  );
                  if (sentenceMatch) {
                    const ready = sentenceMatch[1].trim();
                    speechSentenceBuffer = sentenceMatch[2].trimStart();
                    if (ready) enqueueSpeech(ready, assistantId);
                  }
                }
              }
            } catch {
              // Ignore malformed SSE chunk
            }
          }
        }
        streamDone = true;

        if (shouldVoiceReply) {
          playUiTone("done");
          const remaining = speechSentenceBuffer.trim();
          if (remaining) {
            enqueueSpeech(remaining, assistantId, scheduleAutoReListen);
          } else if (ttsBusyRef.current || ttsQueueRef.current.length > 0) {
            onQueueEmptyCallbackRef.current = scheduleAutoReListen;
          } else {
            scheduleAutoReListen();
          }
        }
      } catch (err) {
        if ((err as Error)?.name !== "AbortError") {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content:
                      m.content ||
                      "Connection hiccup—try asking again or visit /contact.",
                  }
                : m
            )
          );
        }
      } finally {
        abortRef.current = null;
        setStreaming(false);
        if (!streamDone && shouldVoiceReply) {
          stopSpeaking();
        }
      }
    },
    [
      autoSpeak,
      enqueueSpeech,
      input,
      messages,
      navigateWithEffect,
      pathname,
      stopSpeaking,
      streaming,
      ttsSupported,
    ]
  );

  const startVoiceInput = useCallback(
    (autoSendOnEnd: boolean) => {
      unlockSpeechSynthesis();
      stopSpeaking();
      setVoiceError("");

      if (isListening) {
        stopListening();
        playUiTone("stop");
        return;
      }

      if (!speechRecSupported) {
        setVoiceError(
          "Live speech recognition isn't available in this browser view. Use Chrome/Edge or type your question below."
        );
        return;
      }

      const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Ctor) return;

      const recognition = new Ctor();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang =
        (typeof navigator !== "undefined" && navigator.language) || "en-US";

      autoSendVoiceRef.current = autoSendOnEnd;
      transcriptRef.current = "";
      setLiveTranscript("");

      recognition.onresult = (event) => {
        let combined = "";
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript;
        }
        transcriptRef.current = combined.trim();
        setLiveTranscript(transcriptRef.current);
        if (!autoSendOnEnd) {
          setInput(transcriptRef.current);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        recognitionRef.current = null;
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setVoiceError("Microphone access was blocked in browser permissions.");
        } else if (event.error === "no-speech") {
          setVoiceError("No speech heard—tap again and speak clearly.");
        } else if (event.error !== "aborted") {
          setVoiceError(`Voice note (${event.error})—you can also type below anytime.`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
        const spoken = transcriptRef.current.trim();
        if (autoSendVoiceRef.current && spoken) {
          setLiveTranscript("");
          void sendMessage(spoken, undefined, "voice", undefined, true);
        } else if (spoken) {
          setLiveTranscript("");
        }
      };

      recognitionRef.current = recognition;
      try {
        recognition.start();
        setIsListening(true);
        setRippleKey((k) => k + 1);
        playUiTone("start");
      } catch {
        recognitionRef.current = null;
        setVoiceError("Unable to start microphone right now. Please type below.");
      }
    },
    [isListening, sendMessage, speechRecSupported, stopListening, stopSpeaking]
  );

  useEffect(() => {
    startVoiceRef.current = startVoiceInput;
  }, [startVoiceInput]);

  const handleRegenerate = () => {
    if (streaming || messages.length < 2) return;
    const lastUserIdx = [...messages]
      .reverse()
      .findIndex((m) => m.role === "user");
    if (lastUserIdx === -1) return;
    const actualIdx = messages.length - 1 - lastUserIdx;
    const promptText = messages[actualIdx].content;
    const trimmedHistory = messages.slice(0, actualIdx);
    void sendMessage(promptText, trimmedHistory);
  };

  const handleGenerateScope = () => {
    const matched = SCOPE_DISCIPLINES.find((d) => d.label === selectedDiscipline);
    const goalText =
      scopeGoal.trim() ||
      `Looking for ${selectedDiscipline} support with a ${selectedStage} engagement.`;
    const prompt = `Scope Blueprint Request — Focus: ${selectedDiscipline} | Stage: ${selectedStage}. Project details: ${goalText}`;
    setScopeGoal("");
    void sendMessage(prompt, undefined, "scope", matched?.serviceOption);
  };

  const latestAssistant = [...messages]
    .reverse()
    .find((m) => m.role === "assistant" && m.content);
  const latestUser = [...messages].reverse().find((m) => m.role === "user");

  const voiceOrbState: "listening" | "thinking" | "speaking" | "idle" = isListening
    ? "listening"
    : streaming
      ? "thinking"
      : isSpeaking
        ? "speaking"
        : "idle";

  const greetingText =
    pathname.startsWith("/services")
      ? "Exploring our services? Ask me what fits best, or ask to see tools & demos."
      : pathname.startsWith("/tools")
        ? "Testing our free tools? Ask me which workflow or service matches your numbers."
        : "Hey there! Welcome to NeuraGen — ask me anything or tell me where you'd like to go.";

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end sm:bottom-7 sm:right-7">
      {/* Auto-Greeting Bubble on Site Entry */}
      <AnimatePresence>
        {greetingVisible && !open && (
          <motion.div
            key="neuragen-welcome-bubble"
            initial={{ opacity: 0, y: 16, scale: 0.94, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[min(340px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-secondary)]/95 p-4 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9),0_0_36px_-14px_var(--spotlight-color)] backdrop-blur-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <BrandSymbol size={20} />
                <span className="font-display text-xs font-semibold text-[var(--text-white)]">
                  Soy
                </span>
                <span className="rounded-full border border-[var(--blue-primary)]/35 bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[9px] text-[var(--blue-primary)]">
                  STUDIO AI
                </span>
              </div>
              <button
                type="button"
                aria-label="Dismiss welcome greeting"
                onClick={dismissGreeting}
                className="rounded-lg p-1 text-[var(--text-muted)] transition hover:bg-[var(--bg-primary)] hover:text-[var(--text-white)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {greetingText}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  dismissGreeting();
                  playUiTone("open");
                  setRippleKey((k) => k + 1);
                  setOpen(true);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] px-3 py-1 text-[11px] font-semibold text-[#05091C] transition hover:brightness-110"
              >
                <MessageSquare className="h-3 w-3" />
                Chat Now
              </button>
              <button
                type="button"
                onClick={() => {
                  dismissGreeting();
                  navigateWithEffect("/services");
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--text-white)] transition hover:border-[var(--blue-primary)]"
              >
                <Compass className="h-3 w-3 text-[var(--blue-primary)]" />
                Services
              </button>
              <button
                type="button"
                onClick={() => {
                  dismissGreeting();
                  navigateWithEffect("/tools");
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--text-white)] transition hover:border-[var(--blue-primary)]"
              >
                Free Tools
              </button>
              <button
                type="button"
                onClick={() => {
                  dismissGreeting();
                  navigateWithEffect("/contact");
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--text-white)] transition hover:border-[var(--blue-primary)]"
              >
                Get a Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Assistant Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="neuragen-assistant-drawer"
            initial={{ opacity: 0, y: 20, scale: 0.94, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 16, scale: 0.95, filter: "blur(6px)" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Soy Site Assistant"
            className={`mb-3 flex flex-col overflow-hidden rounded-[26px] border border-[var(--border-hover)] bg-[var(--bg-secondary)]/96 shadow-[0_30px_90px_-16px_rgba(0,0,0,0.94),0_0_48px_-18px_var(--spotlight-color)] backdrop-blur-2xl transition-all duration-300 ${
              expanded
                ? "h-[min(700px,86vh)] w-[min(560px,calc(100vw-2.5rem))]"
                : "h-[min(600px,82vh)] w-[min(425px,calc(100vw-2.5rem))]"
            }`}
          >
            {/* Luminous Top Bar */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[var(--blue-primary)] to-transparent opacity-80" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface)]/85 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <BrandSymbol size={24} />
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-white)]">
                    Soy
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--blue-primary)]/35 bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[9px] text-[var(--blue-primary)]">
                      <Sparkles className="h-2.5 w-2.5" />
                      NEURAGEN AI
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {isListening
                      ? "Listening — speak clearly..."
                      : streaming
                        ? "Thinking..."
                        : isSpeaking
                          ? "Speaking reply..."
                          : "India · Remote Worldwide"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {ttsSupported && (
                  <button
                    type="button"
                    aria-label={autoSpeak ? "Mute voice playback" : "Enable voice playback"}
                    title={autoSpeak ? "Voice playback ON" : "Voice playback OFF"}
                    onClick={() => {
                      unlockSpeechSynthesis();
                      if (autoSpeak) stopSpeaking();
                      setAutoSpeak((v) => !v);
                    }}
                    className={`rounded-lg p-1.5 transition ${
                      autoSpeak
                        ? "text-[var(--blue-primary)] hover:bg-[var(--bg-primary)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-primary)] hover:text-[var(--text-white)]"
                    }`}
                  >
                    {autoSpeak ? (
                      <Volume2 className="h-4 w-4" />
                    ) : (
                      <VolumeX className="h-4 w-4" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  aria-label={expanded ? "Compact drawer" : "Expand drawer"}
                  onClick={() => setExpanded((e) => !e)}
                  className="hidden rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--bg-primary)] hover:text-[var(--text-white)] sm:inline-flex"
                >
                  {expanded ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Reset conversation"
                  title="New chat"
                  onClick={() => {
                    stopGeneration();
                    stopListening();
                    stopSpeaking();
                    setMessages([WELCOME_MSG]);
                  }}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--bg-primary)] hover:text-[var(--text-white)]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Close assistant"
                  onClick={() => {
                    stopListening();
                    stopSpeaking();
                    setOpen(false);
                  }}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--bg-primary)] hover:text-[var(--text-white)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 3-Tab Mode Switcher */}
            <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-3 py-2">
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/70 p-1">
                {(
                  [
                    { id: "chat", label: "Chat & Guide", icon: MessageSquare },
                    { id: "scope", label: "Brief Drafter", icon: Wand2 },
                    { id: "voice", label: "Voice Mode", icon: AudioLines },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        unlockSpeechSynthesis();
                        if (tab.id !== "voice" && isListening) stopListening();
                        setMode(tab.id);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11.5px] font-medium transition ${
                        active
                          ? "bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] text-[#05091C] shadow-sm"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-white)]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Brief Drafter Panel */}
            {mode === "scope" && (
              <div className="border-b border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-3">
                <div className="font-mono-tech text-[9.5px] text-[var(--blue-primary)]">
                  1 · PICK YOUR DISCIPLINE
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {SCOPE_DISCIPLINES.map((disc) => (
                    <button
                      key={disc.label}
                      type="button"
                      onClick={() => setSelectedDiscipline(disc.label)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                        selectedDiscipline === disc.label
                          ? "border-[var(--blue-primary)] bg-[var(--blue-primary)]/18 text-[var(--text-white)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-secondary)] hover:text-[var(--text-white)]"
                      }`}
                    >
                      {disc.label}
                    </button>
                  ))}
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {SCOPE_STAGES.map((stage) => (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setSelectedStage(stage)}
                      className={`rounded-md border px-2 py-0.5 text-[10.5px] transition ${
                        selectedStage === stage
                          ? "border-[var(--blue-light)]/50 bg-[var(--bg-primary)] text-[var(--blue-light)]"
                          : "border-transparent bg-[var(--bg-primary)]/45 text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                      }`}
                    >
                      {stage}
                    </button>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    type="text"
                    value={scopeGoal}
                    onChange={(e) => setScopeGoal(e.target.value)}
                    placeholder="Optional goal (e.g. build a SaaS analytics cockpit)..."
                    className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-2.5 py-1.5 text-xs text-[var(--text-white)] placeholder:text-[var(--text-muted)] focus:border-[var(--blue-primary)] focus:outline-none"
                  />
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    disabled={streaming}
                    onClick={handleGenerateScope}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] px-3 py-1.5 text-xs font-semibold text-[#05091C] transition hover:brightness-110 disabled:opacity-50"
                  >
                    Draft Brief
                    <ArrowRight className="h-3.5 w-3.5" />
                  </motion.button>
                </div>
              </div>
            )}

            {/* Main Content: Browser-Native Voice Mode OR Conversation */}
            {mode === "voice" ? (
              <div className="flex flex-1 flex-col items-center justify-between overflow-y-auto px-5 py-5 text-center">
                <div className="w-full space-y-2">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-3 py-1 font-mono-tech text-[10px] text-[var(--blue-light)]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          voiceOrbState === "listening"
                            ? "animate-ping bg-rose-400"
                            : voiceOrbState === "thinking"
                              ? "animate-pulse bg-amber-300"
                              : voiceOrbState === "speaking"
                                ? "animate-pulse bg-emerald-400"
                                : "bg-[var(--blue-primary)]"
                        }`}
                      />
                      {voiceOrbState === "listening"
                        ? "LISTENING — SPEAK NOW"
                        : voiceOrbState === "thinking"
                          ? "THINKING..."
                          : voiceOrbState === "speaking"
                            ? "SPEAKING LIVE"
                            : "TAP ORB TO SPEAK"}
                    </div>

                    <button
                      type="button"
                      onClick={() => setLiveLoop((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-tech text-[9.5px] transition ${
                        liveLoop
                          ? "border-emerald-400/40 bg-emerald-950/30 text-emerald-200"
                          : "border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)]"
                      }`}
                    >
                      <Radio className="h-3 w-3" />
                      {liveLoop ? "HANDS-FREE: ON" : "HANDS-FREE: OFF"}
                    </button>
                  </div>

                  {voiceError && (
                    <div className="mx-auto max-w-sm rounded-xl border border-amber-400/30 bg-amber-950/25 px-3 py-2 text-[11.5px] text-amber-200">
                      {voiceError}
                    </div>
                  )}
                </div>

                {/* Click-Reactive Orbital Sphere */}
                <div className="relative my-3 flex items-center justify-center">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={rippleKey}
                      initial={{ scale: 0.75, opacity: 0.7 }}
                      animate={{ scale: 2.1, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute h-24 w-24 rounded-full border border-[var(--blue-light)]/60"
                    />
                  </AnimatePresence>

                  <motion.div
                    animate={
                      voiceOrbState === "idle"
                        ? { scale: [1, 1.06, 1], opacity: [0.3, 0.5, 0.3] }
                        : { scale: [1, 1.24, 1], opacity: [0.45, 0.85, 0.45] }
                    }
                    transition={{
                      duration: voiceOrbState === "idle" ? 3.2 : 1.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute h-36 w-36 rounded-full bg-[var(--blue-electric)]/25 blur-xl"
                  />

                  <motion.button
                    type="button"
                    onClick={() => {
                      unlockSpeechSynthesis();
                      if (streaming) {
                        stopGeneration();
                      } else if (isSpeaking) {
                        stopSpeaking();
                        if (liveLoop) startVoiceInput(true);
                      } else {
                        startVoiceInput(true);
                      }
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label={
                      isListening
                        ? "Stop listening"
                        : isSpeaking
                          ? "Interrupt and speak"
                          : "Tap to speak to Soy"
                    }
                    className={`relative flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 shadow-[0_0_50px_-10px_var(--blue-primary)] transition ${
                      voiceOrbState === "listening"
                        ? "border-rose-400 bg-gradient-to-br from-rose-500/25 via-[var(--surface)] to-[var(--bg-primary)]"
                        : voiceOrbState === "speaking"
                          ? "border-emerald-400 bg-gradient-to-br from-emerald-500/20 via-[var(--surface)] to-[var(--bg-primary)]"
                          : "border-[var(--blue-primary)] bg-gradient-to-br from-[var(--blue-electric)]/25 via-[var(--surface)] to-[var(--bg-primary)]"
                    }`}
                  >
                    {voiceOrbState === "listening" ? (
                      <div className="flex h-8 items-end gap-1.5">
                        {[14, 26, 20, 30, 16].map((h, i) => (
                          <motion.span
                            key={i}
                            animate={{ height: [8, h, 10] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: i * 0.1,
                            }}
                            className="w-1.5 rounded-full bg-rose-300"
                          />
                        ))}
                      </div>
                    ) : voiceOrbState === "speaking" ? (
                      <div className="flex h-8 items-end gap-1.5">
                        {[14, 26, 30, 20, 14].map((h, i) => (
                          <motion.span
                            key={i}
                            animate={{ height: [6, h, 8] }}
                            transition={{
                              duration: 0.55,
                              repeat: Infinity,
                              delay: i * 0.08,
                            }}
                            className="w-1.5 rounded-full bg-emerald-300"
                          />
                        ))}
                      </div>
                    ) : voiceOrbState === "thinking" ? (
                      <Sparkles className="h-8 w-8 animate-spin text-[var(--blue-light)]" />
                    ) : (
                      <Mic className="h-8 w-8 text-[var(--blue-light)]" />
                    )}
                    <span className="mt-1.5 font-mono-tech text-[9px] text-[var(--text-secondary)]">
                      {isListening
                        ? "STOP"
                        : isSpeaking
                          ? "INTERRUPT"
                          : streaming
                            ? "CANCEL"
                            : "TAP TO TALK"}
                    </span>
                  </motion.button>
                </div>

                {/* Live Voice Captions */}
                <div className="w-full space-y-2.5 text-left">
                  {(liveTranscript || latestUser) && (
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-3.5 py-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-mono-tech text-[9.5px] text-[var(--blue-primary)]">
                        YOU ASKED:{" "}
                      </span>
                      <span className="text-[var(--text-white)]">
                        {liveTranscript || latestUser?.content}
                      </span>
                    </div>
                  )}

                  {latestAssistant && (
                    <div className="max-h-32 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-3.5 py-2.5 text-xs">
                      <FormattedMessage content={latestAssistant.content} />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {latestAssistant && ttsSupported && !streaming && (
                      <button
                        type="button"
                        onClick={() => {
                          unlockSpeechSynthesis();
                          if (isSpeaking) {
                            stopSpeaking();
                          } else {
                            speakFullMessage(
                              latestAssistant.content,
                              latestAssistant.id
                            );
                          }
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--blue-primary)] hover:text-[var(--text-white)]"
                      >
                        {isSpeaking ? (
                          <>
                            <Square className="h-3 w-3 fill-current" /> Stop Voice
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5 text-[var(--blue-primary)]" />{" "}
                            Replay
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setMode("chat")}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-white)]"
                    >
                      Switch to Chat
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Messages Stream */
              <div
                ref={scrollRef}
                className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
              >
                {messages.map((msg, idx) => {
                  const isLastAssistant =
                    msg.role === "assistant" && idx === messages.length - 1;
                  const links =
                    msg.suggestedLinks && msg.suggestedLinks.length > 0
                      ? msg.suggestedLinks
                      : msg.role === "assistant" && msg.content
                        ? extractRouteLinks(msg.content)
                        : [];
                  const thisMsgSpeaking =
                    isSpeaking && speakingMsgId === msg.id;

                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] px-3.5 py-2.5 text-[13.5px] font-medium text-[#05091C]">
                          {msg.content}
                        </div>
                      ) : (
                        <div className="max-w-[92%] space-y-2">
                          <div className="rounded-2xl rounded-bl-sm border border-[var(--border-subtle)] bg-[var(--surface)]/85 px-4 py-3">
                            {msg.content ? (
                              <FormattedMessage content={msg.content} />
                            ) : (
                              <div className="flex items-center gap-1.5 py-1">
                                <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--blue-primary)] [animation-delay:-0.3s]" />
                                <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--blue-primary)] [animation-delay:-0.15s]" />
                                <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--blue-primary)]" />
                              </div>
                            )}
                          </div>

                          {/* Automatic Site Navigation Indicator Badge */}
                          {msg.navigatedTo && (
                            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/35 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
                              <Navigation className="h-3 w-3 text-emerald-300" />
                              Navigated to {msg.navigatedTo.label}
                            </div>
                          )}

                          {/* Interactive Page Navigation & Quote Brief Pills */}
                          {(links.length > 0 ||
                            (idx > 0 && msg.content && !streaming)) && (
                            <div className="flex flex-wrap gap-1.5">
                              {links.map((lnk) => (
                                <button
                                  key={lnk.href}
                                  type="button"
                                  onClick={() => navigateWithEffect(lnk.href)}
                                  className="inline-flex items-center gap-1 rounded-full border border-[var(--blue-primary)]/30 bg-[var(--bg-primary)]/90 px-2.5 py-1 text-[11px] font-medium text-[var(--blue-light)] transition hover:border-[var(--blue-primary)] hover:text-[var(--text-white)]"
                                >
                                  {lnk.label}
                                  <ArrowUpRight className="h-3 w-3 text-[var(--blue-primary)]" />
                                </button>
                              ))}

                              {idx > 0 &&
                                msg.content &&
                                !(streaming && isLastAssistant) && (
                                  <Link
                                    href={`/contact?${
                                      msg.serviceHint
                                        ? `service=${encodeURIComponent(msg.serviceHint)}&`
                                        : ""
                                    }brief=${encodeURIComponent(
                                      cleanTextForSpeech(msg.content).slice(0, 480)
                                    )}`}
                                    onClick={() => setOpen(false)}
                                    className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-950/35 px-2.5 py-1 text-[11px] font-medium text-emerald-200 transition hover:border-emerald-300"
                                  >
                                    Use Brief in Quote Form
                                    <ArrowRight className="h-3 w-3" />
                                  </Link>
                                )}
                            </div>
                          )}

                          {msg.content &&
                            idx > 0 &&
                            !(streaming && isLastAssistant) && (
                              <div className="flex flex-wrap items-center gap-3 pl-1 text-[11px] text-[var(--text-muted)]">
                                {ttsSupported && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      unlockSpeechSynthesis();
                                      if (thisMsgSpeaking) {
                                        stopSpeaking();
                                      } else {
                                        speakFullMessage(msg.content, msg.id);
                                      }
                                    }}
                                    className="inline-flex items-center gap-1 transition hover:text-[var(--text-white)]"
                                  >
                                    {thisMsgSpeaking ? (
                                      <>
                                        <Square className="h-2.5 w-2.5 fill-current text-[var(--blue-primary)]" />
                                        Stop Audio
                                      </>
                                    ) : (
                                      <>
                                        <Volume2 className="h-3 w-3 text-[var(--blue-primary)]" />
                                        Listen
                                      </>
                                    )}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleCopy(msg.id, msg.content)}
                                  className="inline-flex items-center gap-1 transition hover:text-[var(--text-white)]"
                                >
                                  {copiedId === msg.id ? (
                                    <>
                                      <Check className="h-3 w-3 text-[var(--blue-primary)]" />
                                      Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3" /> Copy
                                    </>
                                  )}
                                </button>
                                {isLastAssistant && (
                                  <button
                                    type="button"
                                    onClick={handleRegenerate}
                                    className="inline-flex items-center gap-1 transition hover:text-[var(--text-white)]"
                                  >
                                    <RotateCcw className="h-3 w-3" /> Regenerate
                                  </button>
                                )}
                              </div>
                            )}
                        </div>
                      )}
                    </motion.div>
                  );
                })}

                {messages.length === 1 && !streaming && mode === "chat" && (
                  <div className="pt-1">
                    <div className="mb-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
                      TRY ASKING OR SAYING WHERE TO GO
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_PROMPTS.map((qp) => (
                        <button
                          key={qp}
                          type="button"
                          onClick={() => void sendMessage(qp)}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-3 py-1.5 text-left text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--blue-primary)]/50 hover:text-[var(--text-white)]"
                        >
                          {qp}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Input Form */}
            {mode !== "voice" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (streaming) {
                    stopGeneration();
                  } else {
                    void sendMessage();
                  }
                }}
                className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/92 p-3"
              >
                {voiceError && (
                  <div className="mb-2 rounded-lg border border-amber-400/25 bg-amber-950/25 px-2.5 py-1 text-[11px] text-amber-200">
                    {voiceError}
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      isListening
                        ? "Listening — speak clearly..."
                        : mode === "scope"
                          ? "Describe your project to draft a brief..."
                          : "Ask anything or say \"take me to tools\"..."
                    }
                    aria-label="Ask Soy AI"
                    className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/75 px-3.5 py-2.5 text-[13.5px] text-[var(--text-white)] placeholder:text-[var(--text-muted)] focus:border-[var(--blue-primary)] focus:outline-none"
                  />
                  {speechRecSupported && (
                    <button
                      type="button"
                      onClick={() => startVoiceInput(false)}
                      aria-label={isListening ? "Stop voice dictation" : "Dictate"}
                      title={isListening ? "Stop dictation" : "Dictate by voice"}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                        isListening
                          ? "animate-pulse border-rose-400 bg-rose-500/20 text-rose-200"
                          : "border-[var(--border-subtle)] bg-[var(--surface)]/80 text-[var(--text-secondary)] hover:border-[var(--blue-primary)] hover:text-[var(--text-white)]"
                      }`}
                    >
                      {isListening ? (
                        <MicOff className="h-4 w-4" />
                      ) : (
                        <Mic className="h-4 w-4" />
                      )}
                    </button>
                  )}
                  {streaming ? (
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.92 }}
                      aria-label="Stop generating"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--blue-primary)]/40 bg-[var(--surface-elevated)] text-[var(--blue-light)] transition hover:bg-[var(--surface)]"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                    </motion.button>
                  ) : (
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.92 }}
                      disabled={!input.trim()}
                      aria-label="Send message"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] text-[#05091C] transition hover:brightness-110 disabled:opacity-45"
                    >
                      <Send className="h-4 w-4" />
                    </motion.button>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern Click-Reactive Floating Launcher */}
      <div className="relative">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={`launcher-ripple-${rippleKey}`}
            initial={{ scale: 0.85, opacity: 0.72 }}
            animate={{ scale: 1.65, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 rounded-full border border-[var(--blue-light)]/65"
          />
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => {
            unlockSpeechSynthesis();
            dismissGreeting();
            setRippleKey((k) => k + 1);
            playUiTone("open");
            setOpen((prev) => !prev);
          }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.93 }}
          aria-label={open ? "Close Soy" : "Open Soy"}
          aria-expanded={open}
          className="btn-sheen group relative flex h-14 items-center gap-2.5 rounded-full border border-[var(--blue-primary)]/45 bg-[var(--surface-elevated)]/95 px-5 text-sm font-semibold text-[var(--text-white)] shadow-[0_12px_40px_-8px_rgba(0,0,0,0.85),0_0_28px_-6px_var(--blue-primary)] backdrop-blur-xl transition-colors hover:border-[var(--blue-light)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--blue-primary)] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--blue-light)]" />
          </span>
          {open ? (
            <X className="h-4 w-4 text-[var(--blue-primary)]" />
          ) : (
            <AudioLines className="h-4 w-4 text-[var(--blue-primary)]" />
          )}
          <span className="hidden sm:inline">
            {open ? "Close" : "Ask Soy"}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
