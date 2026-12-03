"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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
type VoiceEngine = "auto" | "direct";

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
    "Hi — I'm **Ask NeuraGen**, your studio advisor across all **28 services**. Ask a question, find the right service fit, or switch to **Brief Drafter** to generate a project brief for our quote form.",
};

const QUICK_PROMPTS = [
  "Which of your 28 services fits an AI copilot + UI project?",
  "Draft a project brief for my computer vision dataset",
  "How do you implement adaptive Wwise or FMOD game audio?",
  "Compare bounding boxes vs polygon segmentation",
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
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.11);
    } else if (kind === "done") {
      osc.frequency.setValueAtTime(640, now);
      osc.frequency.exponentialRampToValueAtTime(900, now + 0.13);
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

/** Synchronously wakes browser Web Speech TTS inside a user gesture handler. */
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
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(
      /\/(services|solutions|industries|work|insights|about|contact)(\/[a-z0-9-]+)?/g,
      ""
    )
    .replace(/\s+/g, " ")
    .trim();
}

function encodeFloat32ToWavBase64(samples: Float32Array, sampleRate: number): string {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function convertBlobToWavBase64(
  blob: Blob
): Promise<{ data: string; mimeType: string } | null> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) {
    const fallbackData = await blobToBase64(blob);
    return {
      data: fallbackData,
      mimeType: (blob.type || "audio/webm").split(";")[0],
    };
  }

  const ctx = new AudioCtx();
  try {
    const ab = await blob.arrayBuffer();
    const decoded = await ctx.decodeAudioData(ab);
    const targetRate = 16000;
    const frameCount = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineAudioContext(1, frameCount, targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start(0);
    const rendered = await offline.startRendering();
    const pcm = rendered.getChannelData(0);

    let peak = 0;
    for (let i = 0; i < pcm.length; i++) {
      const a = Math.abs(pcm[i]);
      if (a > peak) peak = a;
    }
    if (pcm.length < 2400 || peak < 0.004) {
      return null;
    }

    return {
      data: encodeFloat32ToWavBase64(pcm, targetRate),
      mimeType: "audio/wav",
    };
  } finally {
    void ctx.close().catch(() => undefined);
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === "string" ? reader.result : "";
      const comma = res.indexOf(",");
      resolve(comma >= 0 ? res.slice(comma + 1) : res);
    };
    reader.onerror = () => reject(new Error("Audio read failed"));
    reader.readAsDataURL(blob);
  });
}

function extractRouteLinks(text: string): { label: string; href: string }[] {
  const matches = text.match(
    /\/(?:services|solutions|industries|work|insights|about|contact|tools|templates|stack)(?:\/[a-z0-9-]+)?/g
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
  const [voiceEngine, setVoiceEngine] = useState<VoiceEngine>("direct");
  const [liveLoop, setLiveLoop] = useState(true);
  const [transcribing, setTranscribing] = useState(false);
  const [messages, setMessages] = useState<ChatEntry[]>([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [audioLevels, setAudioLevels] = useState<number[]>([0.2, 0.35, 0.5, 0.35, 0.2]);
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
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const meterRafRef = useRef<number | null>(null);
  const meterCtxRef = useRef<AudioContext | null>(null);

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

  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}_${idCounterRef.current}`;
  };

  const stopMeter = useCallback(() => {
    if (meterRafRef.current !== null) {
      cancelAnimationFrame(meterRafRef.current);
      meterRafRef.current = null;
    }
    if (meterCtxRef.current) {
      void meterCtxRef.current.close().catch(() => undefined);
      meterCtxRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    setAudioLevels([0.2, 0.35, 0.5, 0.35, 0.2]);
  }, []);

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
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Already stopped
      }
    } else {
      stopMeter();
      setIsRecordingAudio(false);
    }
    setIsListening(false);
  }, [stopMeter]);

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
      if (
        mediaRecorderRef.current &&
        mediaRecorderRef.current.state !== "inactive"
      ) {
        mediaRecorderRef.current.stop();
      }
      stopMeter();
      stopSpeaking();
    };
  }, [stopMeter, stopSpeaking]);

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
      serviceHint?: string,
      audioPayload?: { data: string; mimeType: string },
      speakResponseEvenInChat?: boolean
    ) => {
      const activeMode = modeOverride ?? modeRef.current;
      const trimmed = (textOverride ?? input).trim();
      if (!audioPayload && !trimmed) return;
      if (streaming) return;

      stopSpeaking();

      const historySeed = baseHistory ?? messages;
      const userMsg: ChatEntry = {
        id: nextId("u"),
        role: "user",
        content: audioPayload ? "🎤 Voice message" : trimmed,
      };
      const assistantId = nextId("a");
      const assistantStub: ChatEntry = {
        id: assistantId,
        role: "assistant",
        content: "",
        serviceHint,
      };

      const conversation = audioPayload ? historySeed : [...historySeed, userMsg];
      setMessages(
        audioPayload
          ? [...historySeed, userMsg, assistantStub]
          : [...conversation, assistantStub]
      );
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
            audio: audioPayload,
            messages: conversation
              .filter(
                (m) =>
                  !m.isConfigNotice &&
                  m.id !== "welcome" &&
                  m.content.trim().length > 0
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
                    isConfigNotice: true,
                    content:
                      errJson?.message ||
                      "Ask NeuraGen is temporarily unavailable. Please try again or visit /contact.",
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
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + parsed.text }
                      : m
                  )
                );

                // Stream-speak complete sentences in real time as chunks arrive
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
              // Skip malformed SSE frame
            }
          }
        }
        streamDone = true;

        if (shouldVoiceReply) {
          playVoiceCue("done");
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
                      "Connection interrupted. Try again or reach us at /contact.",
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
      stopSpeaking,
      streaming,
      ttsSupported,
    ]
  );

  const transcribeAudioForDictation = useCallback(
    async (base64: string, mimeType: string) => {
      setTranscribing(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "transcribe",
            audio: { data: base64, mimeType },
            messages: [],
          }),
        });
        const contentType = res.headers.get("content-type") || "";
        if (!res.ok || !contentType.includes("text/event-stream") || !res.body) {
          setVoiceError("Could not transcribe speech right now. Try typing or switching mode.");
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let sseBuf = "";
        let transcript = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          sseBuf += decoder.decode(value, { stream: true });
          const parts = sseBuf.split("\n\n");
          sseBuf = parts.pop() ?? "";
          for (const chunk of parts) {
            const line = chunk.trim();
            if (!line.startsWith("data:")) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;
            try {
              const parsed = JSON.parse(payload);
              if (parsed?.text) transcript += parsed.text;
            } catch {
              // Skip malformed SSE frame
            }
          }
        }
        const cleanTranscript = transcript.trim();
        if (cleanTranscript) {
          if (modeRef.current === "scope") {
            setScopeGoal((prev) =>
              prev.trim() ? `${prev.trim()} ${cleanTranscript}` : cleanTranscript
            );
          } else {
            setInput((prev) =>
              prev.trim() ? `${prev.trim()} ${cleanTranscript}` : cleanTranscript
            );
            inputRef.current?.focus();
          }
          playVoiceCue("done");
        } else {
          setVoiceError("No speech detected in mic clip. Try speaking closer to the microphone.");
        }
      } catch {
        setVoiceError("Audio transcription interrupted.");
      } finally {
        setTranscribing(false);
      }
    },
    []
  );

  const startDirectAudioCapture = useCallback(
    async (dictateOnly: boolean) => {
      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices?.getUserMedia ||
        typeof MediaRecorder === "undefined"
      ) {
        setVoiceError(
          "Microphone capture is blocked or unavailable in this browser view. Open in Chrome/Edge over HTTPS or localhost."
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        mediaStreamRef.current = stream;

        const mimeCandidate = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : MediaRecorder.isTypeSupported("audio/webm")
            ? "audio/webm"
            : MediaRecorder.isTypeSupported("audio/mp4")
              ? "audio/mp4"
              : "";

        const recorder = mimeCandidate
          ? new MediaRecorder(stream, { mimeType: mimeCandidate })
          : new MediaRecorder(stream);

        audioChunksRef.current = [];
        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
        };

        let heardVoice = false;
        let lastLoudTs = Date.now();
        const startTs = Date.now();

        // Time-domain RMS speech detector + 5-band live equalizer bars
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioCtx) {
          const actx = new AudioCtx();
          if (actx.state === "suspended") {
            void actx.resume().catch(() => undefined);
          }
          meterCtxRef.current = actx;
          const src = actx.createMediaStreamSource(stream);
          const analyser = actx.createAnalyser();
          analyser.fftSize = 256;
          src.connect(analyser);
          const freqData = new Uint8Array(analyser.frequencyBinCount);
          const timeData = new Uint8Array(analyser.fftSize);

          const sampleMeter = () => {
            if (
              !mediaRecorderRef.current ||
              mediaRecorderRef.current.state !== "recording"
            ) {
              return;
            }
            analyser.getByteTimeDomainData(timeData);
            let sq = 0;
            for (let i = 0; i < timeData.length; i++) {
              const centered = (timeData[i] - 128) / 128;
              sq += centered * centered;
            }
            const rms = Math.sqrt(sq / timeData.length);

            analyser.getByteFrequencyData(freqData);
            // Focus on first 30 voice-range FFT bins (~0-5kHz) for vibrant visual bars
            const speechBins = Math.min(30, freqData.length);
            const sliceSize = Math.max(1, Math.floor(speechBins / 5));
            const bars: number[] = [];
            for (let b = 0; b < 5; b++) {
              let sum = 0;
              for (let k = 0; k < sliceSize; k++) {
                sum += freqData[b * sliceSize + k];
              }
              const norm = Math.min(1, sum / (sliceSize * 135));
              bars.push(Math.max(0.16, norm));
            }
            setAudioLevels(bars);

            const nowTs = Date.now();
            if (rms > 0.022) {
              heardVoice = true;
              lastLoudTs = nowTs;
            } else if (
              heardVoice &&
              nowTs - startTs > 850 &&
              nowTs - lastLoudTs > 1350
            ) {
              recorder.stop();
              return;
            } else if (nowTs - startTs > 14000) {
              recorder.stop();
              return;
            }
            meterRafRef.current = requestAnimationFrame(sampleMeter);
          };
          meterRafRef.current = requestAnimationFrame(sampleMeter);
        }

        recorder.onstop = async () => {
          stopMeter();
          setIsRecordingAudio(false);
          setIsListening(false);
          mediaRecorderRef.current = null;

          const chunks = audioChunksRef.current;
          audioChunksRef.current = [];
          if (!chunks.length) return;

          const blob = new Blob(chunks, {
            type: recorder.mimeType || "audio/webm",
          });
          if (blob.size < 600) {
            setVoiceError("Audio clip was too short — hold or speak a bit longer.");
            return;
          }

          try {
            const wavAudio = await convertBlobToWavBase64(blob);
            if (!wavAudio) {
              setVoiceError("No voice detected — check that your microphone isn't muted.");
              return;
            }
            if (dictateOnly) {
              await transcribeAudioForDictation(wavAudio.data, wavAudio.mimeType);
            } else {
              void sendMessage(
                undefined,
                undefined,
                "voice",
                undefined,
                wavAudio,
                true
              );
            }
          } catch {
            setVoiceError("Could not process recorded voice clip.");
          }
        };

        mediaRecorderRef.current = recorder;
        recorder.start();
        setIsRecordingAudio(true);
        setIsListening(true);
        setVoiceError("");
        playVoiceCue("start");
      } catch {
        stopMeter();
        setIsRecordingAudio(false);
        setIsListening(false);
        setVoiceError(
          "Microphone access denied or blocked. Click the lock/mic icon in your browser address bar to allow Microphone."
        );
      }
    },
    [sendMessage, stopMeter, transcribeAudioForDictation]
  );

  const startVoiceInput = useCallback(
    (autoSendOnEnd: boolean) => {
      unlockSpeechSynthesis();
      stopSpeaking();
      setVoiceError("");

      if (isListening) {
        stopListening();
        playVoiceCue("stop");
        return;
      }

      const dictateOnly = !autoSendOnEnd;

      // Default to Direct Audio (works across Chrome, Edge, Brave, Firefox, Safari)
      if (voiceEngine === "direct" || !speechRecSupported) {
        void startDirectAudioCapture(dictateOnly);
        return;
      }

      const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Ctor) {
        void startDirectAudioCapture(dictateOnly);
        return;
      }

      const recognition = new Ctor();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang =
        (typeof navigator !== "undefined" && navigator.language) || "en-US";

      autoSendVoiceRef.current = autoSendOnEnd;
      transcriptRef.current = "";
      setLiveTranscript("");
      let settledWithText = false;

      const watchdog = window.setTimeout(() => {
        if (!settledWithText && recognitionRef.current === recognition) {
          try {
            recognition.abort();
          } catch {
            // Ignore abort failure
          }
          recognitionRef.current = null;
          setIsListening(false);
          setVoiceEngine("direct");
          void startDirectAudioCapture(dictateOnly);
        }
      }, 4200);

      recognition.onresult = (event) => {
        let combined = "";
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript;
        }
        transcriptRef.current = combined.trim();
        if (transcriptRef.current) settledWithText = true;
        setLiveTranscript(transcriptRef.current);
        if (!autoSendOnEnd) {
          setInput(transcriptRef.current);
        }
      };

      recognition.onerror = (event) => {
        window.clearTimeout(watchdog);
        setIsListening(false);
        recognitionRef.current = null;
        if (event.error === "not-allowed") {
          setVoiceError("Microphone permission was blocked in browser settings.");
        } else {
          // Automatically switch any Browser STT glitch ("network", "language-not-supported", etc.) to Direct Audio
          setVoiceEngine("direct");
          void startDirectAudioCapture(dictateOnly);
        }
      };

      recognition.onend = () => {
        window.clearTimeout(watchdog);
        setIsListening(false);
        recognitionRef.current = null;
        const spoken = transcriptRef.current.trim();
        if (autoSendVoiceRef.current && spoken) {
          setLiveTranscript("");
          void sendMessage(spoken, undefined, "voice", undefined, undefined, true);
        } else if (!autoSendVoiceRef.current && spoken) {
          setLiveTranscript("");
        } else if (!spoken) {
          setVoiceEngine("direct");
          void startDirectAudioCapture(dictateOnly);
        }
      };

      recognitionRef.current = recognition;
      try {
        recognition.start();
        setIsListening(true);
        playVoiceCue("start");
      } catch {
        window.clearTimeout(watchdog);
        recognitionRef.current = null;
        setVoiceEngine("direct");
        void startDirectAudioCapture(dictateOnly);
      }
    },
    [
      isListening,
      sendMessage,
      speechRecSupported,
      startDirectAudioCapture,
      stopListening,
      stopSpeaking,
      voiceEngine,
    ]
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
            aria-label="Ask NeuraGen Studio Assistant"
            className={`mb-3 flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-secondary)]/96 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.92)] backdrop-blur-2xl transition-all duration-300 ${
              expanded
                ? "h-[min(700px,86vh)] w-[min(560px,calc(100vw-2.5rem))]"
                : "h-[min(600px,82vh)] w-[min(425px,calc(100vw-2.5rem))]"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface)]/88 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <BrandSymbol size={24} />
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-white)]">
                    Ask NeuraGen
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--blue-primary)]/35 bg-[var(--bg-primary)] px-2 py-0.5 text-[10px] font-medium text-[var(--blue-primary)]">
                      <Sparkles className="h-2.5 w-2.5" />
                      Studio Advisor
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {isListening
                      ? isRecordingAudio
                        ? "Recording audio — auto-sends on pause..."
                        : "Listening live — speak clearly..."
                      : streaming
                        ? "Thinking & streaming voice response..."
                        : isSpeaking
                          ? "Speaking reply live..."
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
                    { id: "scope", label: "Brief Drafter", icon: Wand2 },
                    { id: "voice", label: "Live Voice", icon: AudioLines },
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
                          ? "bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] text-[#030108] shadow-sm"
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
                <div className="text-xs font-medium text-[var(--blue-primary)]">
                  Pick an area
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
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] px-3 py-1.5 text-xs font-semibold text-[#030108] transition hover:brightness-110 disabled:opacity-50"
                  >
                    Draft Brief
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Main Content Body: Dedicated Live Voice Studio OR Interactive Conversation */}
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
                        ? isRecordingAudio
                          ? "RECORDING — PAUSE TO SEND"
                          : "LISTENING LIVE — SPEAK NOW"
                        : voiceOrbState === "thinking"
                          ? "PROCESSING VOICE..."
                          : voiceOrbState === "speaking"
                            ? "SPEAKING LIVE"
                            : "TAP ORB TO START"}
                    </div>

                    <button
                      type="button"
                      onClick={() => setLiveLoop((v) => !v)}
                      title="Continuously listen again after AI finishes speaking"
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

                {/* Animated Interactive Neural Voice Orb */}
                <div className="relative my-3 flex items-center justify-center">
                  <motion.div
                    animate={
                      voiceOrbState === "idle"
                        ? { scale: [1, 1.06, 1], opacity: [0.35, 0.55, 0.35] }
                        : { scale: [1, 1.26, 1], opacity: [0.45, 0.85, 0.45] }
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
                    whileTap={{ scale: 0.96 }}
                    aria-label={
                      isListening
                        ? "Stop listening and send"
                        : isSpeaking
                          ? "Interrupt AI and speak"
                          : "Tap to speak live to NeuraGen AI"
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
                        {(isRecordingAudio
                          ? audioLevels.map((lvl) => 8 + Math.round(lvl * 26))
                          : [14, 26, 20, 30, 16]
                        ).map((h, i) => (
                          <motion.span
                            key={i}
                            animate={isRecordingAudio ? { height: h } : { height: [8, h, 10] }}
                            transition={
                              isRecordingAudio
                                ? { duration: 0.08 }
                                : { duration: 0.65, repeat: Infinity, delay: i * 0.1 }
                            }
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
                        ? isRecordingAudio
                          ? "SEND NOW"
                          : "STOP"
                        : isSpeaking
                          ? "INTERRUPT"
                          : streaming
                            ? "CANCEL"
                            : "TAP TO TALK"}
                    </span>
                  </motion.button>
                </div>

                {/* Live Speech Captions, Engine Toggle & Latest Reply */}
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
                      onClick={() => {
                        if (isListening) stopListening();
                        setVoiceEngine((prev) =>
                          prev === "auto" ? "direct" : "auto"
                        );
                      }}
                      title="Direct Audio works in all browsers using your microphone directly; Browser STT streams text locally if supported"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-white)]"
                    >
                      Mic Engine:{" "}
                      {voiceEngine === "direct" || !speechRecSupported
                        ? "Direct Audio"
                        : "Browser STT"}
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
                        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] px-3.5 py-2.5 text-[13.5px] font-medium text-[#030108]">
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

                          {(links.length > 0 ||
                            (idx > 0 && msg.content && !streaming)) && (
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
                                    Use Brief in Quote Form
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
                    </div>
                  );
                })}

                {messages.length === 1 && !streaming && mode === "chat" && (
                  <div className="pt-1">
                    <div className="mb-2 text-[11px] font-medium text-[var(--text-muted)]">
                      Suggested questions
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
                      transcribing
                        ? "Transcribing your voice..."
                        : isListening
                          ? isRecordingAudio
                            ? "Recording — pause or tap mic to finish..."
                            : "Listening — speak now..."
                          : mode === "scope"
                            ? "Describe your project to draft a brief..."
                            : "Ask NeuraGen about services or a brief..."
                    }
                    aria-label="Ask NeuraGen Assistant"
                    className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/75 px-3.5 py-2.5 text-[13.5px] text-[var(--text-white)] placeholder:text-[var(--text-muted)] focus:border-[var(--blue-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => startVoiceInput(false)}
                    aria-label={isListening ? "Stop voice input" : "Speak to input"}
                    title={isListening ? "Stop & send" : "Dictate by voice"}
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
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] text-[#030108] transition hover:brightness-110 disabled:opacity-45"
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
        onClick={() => {
          unlockSpeechSynthesis();
          setOpen((prev) => !prev);
        }}
        aria-label={open ? "Close Ask NeuraGen" : "Open Ask NeuraGen"}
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
          {open ? "Close" : "Ask NeuraGen"}
        </span>
      </button>
    </div>
  );
}
