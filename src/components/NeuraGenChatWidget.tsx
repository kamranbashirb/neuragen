"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Check,
  Copy,
  KeyRound,
  Maximize2,
  MessageSquare,
  Mic,
  MicOff,
  Minimize2,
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

interface ChatEntry {
  id: string;
  role: "user" | "assistant";
  content: string;
  isConfigNotice?: boolean;
  serviceHint?: string;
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

const WELCOME_MSG: ChatEntry = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi — I'm **NeuraGen AI**. Ask me anything, switch to **Scope** to map out a project blueprint, or tap **Voice** to talk hands-free.",
};

const QUICK_PROMPTS = [
  "How should an AI startup scope an MVP?",
  "Compare bounding boxes vs polygon segmentation",
  "How do you integrate Wwise or FMOD in games?",
  "Where is NeuraGen based & how do you work?",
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

function playVoiceCue(kind: "start" | "stop" | "done") {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    const now = ctx.currentTime;

    if (kind === "start") {
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.11);
    } else if (kind === "done") {
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.13);
    } else {
      osc.frequency.setValueAtTime(480, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.1);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 260);
  } catch {
    // Web Audio unavailable
  }
}

function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\/(services|solutions|industries|work|insights|about|contact)(\/[a-z0-9-]+)?/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractRouteLinks(text: string): { label: string; href: string }[] {
  const matches = text.match(
    /\/(?:services|solutions|industries|work|insights|about|contact)(?:\/[a-z0-9-]+)?/g
  );
  if (!matches) return [];
  const unique = Array.from(new Set(matches)).slice(0, 4);
  return unique.map((href) => {
    const tail = href.split("/").filter(Boolean).pop() ?? href;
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
  const speechRecSupported = useSpeechRecognitionSupport();
  const ttsSupported = useSpeechSynthesisSupport();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<WidgetMode>("chat");
  const [messages, setMessages] = useState<ChatEntry[]>([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Voice & interactive scope state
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
  const idCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}_${idCounterRef.current}`;
  };

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingMsgId(null);
  }, []);

  const speakText = useCallback(
    (text: string, msgId?: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const clean = cleanTextForSpeech(text);
      if (!clean) return;

      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(clean);
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            (v.name.includes("Natural") || v.name.includes("Google"))
        ) ?? voices.find((v) => v.lang.startsWith("en"));
      if (preferred) utter.voice = preferred;
      utter.rate = 1.02;
      utter.pitch = 1.0;

      utter.onstart = () => {
        setIsSpeaking(true);
        setSpeakingMsgId(msgId ?? null);
      };
      utter.onend = () => {
        setIsSpeaking(false);
        setSpeakingMsgId(null);
      };
      utter.onerror = () => {
        setIsSpeaking(false);
        setSpeakingMsgId(null);
      };

      window.speechSynthesis.speak(utter);
    },
    []
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Already stopped
      }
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
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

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

  const sendMessage = useCallback(
    async (
      textOverride?: string,
      baseHistory?: ChatEntry[],
      modeOverride?: WidgetMode,
      serviceHint?: string
    ) => {
      const trimmed = (textOverride ?? input).trim();
      if (!trimmed || streaming) return;

      const activeMode = modeOverride ?? mode;
      stopSpeaking();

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

      const controller = new AbortController();
      abortRef.current = controller;
      let fullReply = "";

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            mode: activeMode,
            messages: conversation
              .filter((m) => !m.isConfigNotice)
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
                    isConfigNotice: true,
                    content:
                      errJson?.message ||
                      "Our Gen AI assistant is temporarily unavailable. Please try again or visit /contact.",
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
              const parsed = JSON.parse(payload);
              if (parsed?.text) {
                fullReply += parsed.text;
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.text }
                      : m
                  )
                );
              }
            } catch {
              // Skip malformed SSE frame
            }
          }
        }

        if (fullReply && (activeMode === "voice" || (autoSpeak && isSpeaking))) {
          playVoiceCue("done");
        }
        if (fullReply && activeMode === "voice" && autoSpeak && ttsSupported) {
          speakText(fullReply, assistantId);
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
                      "Connection interrupted. Try again or reach us at /contact.",
                  }
                : m
            )
          );
        }
      } finally {
        abortRef.current = null;
        setStreaming(false);
      }
    },
    [autoSpeak, input, isSpeaking, messages, mode, speakText, stopSpeaking, streaming, ttsSupported]
  );

  const startVoiceInput = useCallback(
    (autoSendOnEnd: boolean) => {
      if (!speechRecSupported) {
        setVoiceError(
          "Voice recognition requires Chrome, Edge, or Safari. You can still type and use voice playback."
        );
        return;
      }

      stopSpeaking();
      setVoiceError("");

      if (isListening) {
        stopListening();
        playVoiceCue("stop");
        return;
      }

      const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Ctor) return;

      const recognition = new Ctor();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-IN";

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
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setVoiceError("Microphone permission was blocked in browser settings.");
        } else if (event.error !== "aborted" && event.error !== "no-speech") {
          setVoiceError(`Voice capture error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        const spoken = transcriptRef.current.trim();
        if (autoSendVoiceRef.current && spoken) {
          setLiveTranscript("");
          void sendMessage(spoken, undefined, "voice");
        }
      };

      recognitionRef.current = recognition;
      try {
        recognition.start();
        setIsListening(true);
        playVoiceCue("start");
      } catch {
        setVoiceError("Unable to start microphone right now.");
        setIsListening(false);
      }
    },
    [isListening, sendMessage, speechRecSupported, stopListening, stopSpeaking]
  );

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

  return (
    <div className="fixed bottom-5 right-5 z-[70] sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            key="neuragen-genai-drawer"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="NeuraGen AI Interactive & Voice Assistant"
            className={`mb-3 flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-secondary)]/96 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.92)] backdrop-blur-2xl transition-all duration-300 ${
              expanded
                ? "h-[min(700px,86vh)] w-[min(560px,calc(100vw-2.5rem))]"
                : "h-[min(590px,80vh)] w-[min(420px,calc(100vw-2.5rem))]"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface)]/88 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <BrandSymbol size={24} />
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-white)]">
                    NeuraGen AI
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--blue-primary)]/35 bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[9px] text-[var(--blue-primary)]">
                      <Sparkles className="h-2.5 w-2.5" />
                      VOICE + GEN AI
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {isListening
                      ? "Listening to your voice..."
                      : streaming
                        ? "Thinking & streaming response..."
                        : isSpeaking
                          ? "Speaking reply aloud..."
                          : "India · Remote-First Studio Assistant"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {ttsSupported && (
                  <button
                    type="button"
                    aria-label={autoSpeak ? "Mute voice replies" : "Enable voice replies"}
                    title={autoSpeak ? "Voice replies ON" : "Voice replies OFF"}
                    onClick={() => {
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
                  aria-label={expanded ? "Compact chat size" : "Expand chat size"}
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
                  aria-label="New conversation"
                  title="Reset conversation"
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
                  aria-label="Close chat"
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

            {/* 3-Tab Interactive Mode Switcher */}
            <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 px-3 py-2">
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/70 p-1">
                {(
                  [
                    { id: "chat", label: "Chat", icon: MessageSquare },
                    { id: "scope", label: "Scope Builder", icon: Wand2 },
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

            {/* Interactive Scope Builder Panel (in Scope mode) */}
            {mode === "scope" && (
              <div className="border-b border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-3">
                <div className="font-mono-tech text-[9.5px] text-[var(--blue-primary)]">
                  1 · SELECT PRIMARY DISCIPLINE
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
                    placeholder="Optional goal (e.g. automate invoice PDF extraction)..."
                    className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-2.5 py-1.5 text-xs text-[var(--text-white)] placeholder:text-[var(--text-muted)] focus:border-[var(--blue-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={streaming}
                    onClick={handleGenerateScope}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] px-3 py-1.5 text-xs font-semibold text-[#05091C] transition hover:brightness-110 disabled:opacity-50"
                  >
                    Generate
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Main Content Body: Dedicated Voice Studio OR Interactive Conversation */}
            {mode === "voice" ? (
              <div className="flex flex-1 flex-col items-center justify-between overflow-y-auto px-5 py-6 text-center">
                <div className="w-full space-y-2">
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
                        ? "PROCESSING WITH GEN AI"
                        : voiceOrbState === "speaking"
                          ? "SPEAKING RESPONSE"
                          : "TAP ORB TO TALK"}
                  </div>

                  {voiceError && (
                    <div className="mx-auto max-w-sm rounded-xl border border-amber-400/30 bg-amber-950/25 px-3 py-2 text-[11.5px] text-amber-200">
                      {voiceError}
                    </div>
                  )}
                </div>

                {/* Animated Interactive Neural Voice Orb */}
                <div className="relative my-4 flex items-center justify-center">
                  <motion.div
                    animate={
                      voiceOrbState === "idle"
                        ? { scale: [1, 1.06, 1], opacity: [0.35, 0.55, 0.35] }
                        : { scale: [1, 1.24, 1], opacity: [0.45, 0.85, 0.45] }
                    }
                    transition={{
                      duration: voiceOrbState === "idle" ? 3.2 : 1.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute h-36 w-36 rounded-full bg-[var(--blue-electric)]/25 blur-xl"
                  />

                  <motion.button
                    type="button"
                    onClick={() => {
                      if (streaming) {
                        stopGeneration();
                      } else if (isSpeaking) {
                        stopSpeaking();
                      } else {
                        startVoiceInput(true);
                      }
                    }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    aria-label={
                      isListening
                        ? "Stop listening"
                        : isSpeaking
                          ? "Stop voice playback"
                          : "Tap to speak to NeuraGen AI"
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
                      <div className="flex items-end gap-1.5">
                        {[16, 28, 22, 32, 18].map((h, i) => (
                          <motion.span
                            key={i}
                            animate={{ height: [8, h, 10] }}
                            transition={{
                              duration: 0.65,
                              repeat: Infinity,
                              delay: i * 0.1,
                            }}
                            className="w-1.5 rounded-full bg-rose-300"
                          />
                        ))}
                      </div>
                    ) : voiceOrbState === "speaking" ? (
                      <div className="flex items-end gap-1.5">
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
                          ? "MUTE"
                          : streaming
                            ? "CANCEL"
                            : "SPEAK"}
                    </span>
                  </motion.button>
                </div>

                {/* Live Speech Captions & Latest Reply */}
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
                    <div className="max-h-36 overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/80 px-3.5 py-2.5 text-xs">
                      <FormattedMessage content={latestAssistant.content} />
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-2 pt-1">
                    {latestAssistant && ttsSupported && !streaming && (
                      <button
                        type="button"
                        onClick={() =>
                          isSpeaking
                            ? stopSpeaking()
                            : speakText(latestAssistant.content, latestAssistant.id)
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--blue-primary)] hover:text-[var(--text-white)]"
                      >
                        {isSpeaking ? (
                          <>
                            <Square className="h-3 w-3 fill-current" /> Stop Voice
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5 text-[var(--blue-primary)]" />{" "}
                            Replay Answer
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setMode("chat")}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-white)]"
                    >
                      Type Instead
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Messages List (Chat & Scope Modes) */
              <div
                ref={scrollRef}
                className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
              >
                {messages.map((msg, idx) => {
                  const isLastAssistant =
                    msg.role === "assistant" && idx === messages.length - 1;
                  const links =
                    msg.role === "assistant" && msg.content
                      ? extractRouteLinks(msg.content)
                      : [];
                  const thisMsgSpeaking =
                    isSpeaking && speakingMsgId === msg.id;

                  return (
                    <div
                      key={msg.id}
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
                          <div
                            className={`rounded-2xl rounded-bl-sm border px-4 py-3 ${
                              msg.isConfigNotice
                                ? "border-amber-400/30 bg-amber-950/20"
                                : "border-[var(--border-subtle)] bg-[var(--surface)]/85"
                            }`}
                          >
                            {msg.isConfigNotice && (
                              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                                <KeyRound className="h-3.5 w-3.5" />
                                AI Service Notice
                              </div>
                            )}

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

                          {/* Contextual Route Pills + Pre-filled Contact Brief Action */}
                          {(links.length > 0 || (idx > 0 && msg.content && !streaming)) && (
                            <div className="flex flex-wrap gap-1.5">
                              {links.map((lnk) => (
                                <Link
                                  key={lnk.href}
                                  href={lnk.href}
                                  onClick={() => setOpen(false)}
                                  className="inline-flex items-center gap-1 rounded-full border border-[var(--blue-primary)]/30 bg-[var(--bg-primary)]/90 px-2.5 py-1 text-[11px] font-medium text-[var(--blue-light)] transition hover:border-[var(--blue-primary)] hover:text-[var(--text-white)]"
                                >
                                  {lnk.label}
                                  <ArrowUpRight className="h-3 w-3 text-[var(--blue-primary)]" />
                                </Link>
                              ))}

                              {idx > 0 &&
                                !msg.isConfigNotice &&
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
                                    Send Scope to Contact
                                    <ArrowRight className="h-3 w-3" />
                                  </Link>
                                )}
                            </div>
                          )}

                          {msg.content &&
                            !msg.isConfigNotice &&
                            idx > 0 &&
                            !(streaming && isLastAssistant) && (
                              <div className="flex flex-wrap items-center gap-3 pl-1 text-[11px] text-[var(--text-muted)]">
                                {ttsSupported && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      thisMsgSpeaking
                                        ? stopSpeaking()
                                        : speakText(msg.content, msg.id)
                                    }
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
                    </div>
                  );
                })}

                {messages.length === 1 && !streaming && mode === "chat" && (
                  <div className="pt-1">
                    <div className="mb-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
                      TRY ASKING OR SPEAKING TO OUR GEN AI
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

            {/* Input Form (shown in Chat & Scope modes) */}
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
                        ? "Listening — speak now..."
                        : mode === "scope"
                          ? "Describe your project for a custom blueprint..."
                          : "Ask or dictate to Our Gen AI..."
                    }
                    aria-label="Ask Our Gen AI Assistant"
                    className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/75 px-3.5 py-2.5 text-[13.5px] text-[var(--text-white)] placeholder:text-[var(--text-muted)] focus:border-[var(--blue-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => startVoiceInput(false)}
                    aria-label={isListening ? "Stop voice dictation" : "Speak to input"}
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
                  {streaming ? (
                    <button
                      type="submit"
                      aria-label="Stop generating"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--blue-primary)]/40 bg-[var(--surface-elevated)] text-[var(--blue-light)] transition hover:bg-[var(--surface)]"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label="Send message"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] text-[#05091C] transition hover:brightness-110 disabled:opacity-45"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close Our Gen AI Chat" : "Open Our Gen AI Chat & Voice"}
        aria-expanded={open}
        className="group relative flex h-14 items-center gap-2.5 rounded-full border border-[var(--blue-primary)]/45 bg-[var(--surface-elevated)]/95 px-5 text-sm font-semibold text-[var(--text-white)] shadow-[0_12px_40px_-8px_rgba(0,0,0,0.85),0_0_28px_-6px_var(--blue-primary)] backdrop-blur-xl transition-all hover:scale-[1.03] hover:border-[var(--blue-light)]"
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
          {open ? "Close" : "Ask Our Gen AI"}
        </span>
      </button>
    </div>
  );
}
