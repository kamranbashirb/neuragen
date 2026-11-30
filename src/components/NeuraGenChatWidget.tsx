"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  KeyRound,
  Maximize2,
  MessageSquare,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { BrandSymbol } from "./BrandLogo";

interface ChatEntry {
  id: string;
  role: "user" | "assistant";
  content: string;
  isConfigNotice?: boolean;
}

const WELCOME_MSG: ChatEntry = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi — I'm **NeuraGen AI**. Ask me anything about AI engineering, data annotation, SaaS development, BI dashboards, or game audio—or brainstorm your project scope.",
};

const QUICK_PROMPTS = [
  "How should an AI startup scope an MVP?",
  "Compare bounding boxes vs polygon segmentation",
  "How do you integrate Wwise or FMOD in games?",
  "Help me pick the right NeuraGen service",
];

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
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatEntry[]>([WELCOME_MSG]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const idCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}_${idCounterRef.current}`;
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming, open]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 140);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const stopGeneration = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const sendMessage = async (textOverride?: string, baseHistory?: ChatEntry[]) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || streaming) return;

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
    };

    const conversation = [...historySeed, userMsg];
    setMessages([...conversation, assistantStub]);
    if (!textOverride) setInput("");
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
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
  };

  const handleRegenerate = () => {
    if (streaming || messages.length < 2) return;
    const lastUserIdx = [...messages]
      .reverse()
      .findIndex((m) => m.role === "user");
    if (lastUserIdx === -1) return;
    const actualIdx = messages.length - 1 - lastUserIdx;
    const promptText = messages[actualIdx].content;
    const trimmedHistory = messages.slice(0, actualIdx);
    sendMessage(promptText, trimmedHistory);
  };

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
            aria-label="NeuraGen AI Assistant"
            className={`mb-3 flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-secondary)]/96 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.92)] backdrop-blur-2xl transition-all duration-300 ${
              expanded
                ? "h-[min(680px,84vh)] w-[min(540px,calc(100vw-2.5rem))]"
                : "h-[min(560px,78vh)] w-[min(405px,calc(100vw-2.5rem))]"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface)]/88 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <BrandSymbol size={24} />
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-white)]">
                    NeuraGen AI
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--blue-primary)]/35 bg-[var(--bg-primary)] px-2 py-0.5 font-mono-tech text-[9px] text-[var(--blue-primary)]">
                      <Sparkles className="h-2.5 w-2.5" />
                      OUR GEN AI
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    Real-time studio intelligence assistant
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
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
                  title="New chat"
                  onClick={() => {
                    stopGeneration();
                    setMessages([WELCOME_MSG]);
                  }}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--bg-primary)] hover:text-[var(--text-white)]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Close chat"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--bg-primary)] hover:text-[var(--text-white)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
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

                        {links.length > 0 && (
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
                          </div>
                        )}

                        {msg.content &&
                          !msg.isConfigNotice &&
                          idx > 0 &&
                          !(streaming && isLastAssistant) && (
                            <div className="flex items-center gap-2 pl-1 text-[11px] text-[var(--text-muted)]">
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

              {messages.length === 1 && !streaming && (
                <div className="pt-1">
                  <div className="mb-2 font-mono-tech text-[10px] text-[var(--text-muted)]">
                    TRY ASKING OUR GEN AI
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((qp) => (
                      <button
                        key={qp}
                        type="button"
                        onClick={() => sendMessage(qp)}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 px-3 py-1.5 text-left text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--blue-primary)]/50 hover:text-[var(--text-white)]"
                      >
                        {qp}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (streaming) {
                  stopGeneration();
                } else {
                  sendMessage();
                }
              }}
              className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/92 p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Our Gen AI anything..."
                  aria-label="Ask Our Gen AI Assistant"
                  className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/75 px-3.5 py-2.5 text-[13.5px] text-[var(--text-white)] placeholder:text-[var(--text-muted)] focus:border-[var(--blue-primary)] focus:outline-none"
                />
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close Our Gen AI Chat" : "Open Our Gen AI Chat"}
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
          <MessageSquare className="h-4 w-4 text-[var(--blue-primary)]" />
        )}
        <span className="hidden sm:inline">{open ? "Close" : "Ask Our Gen AI"}</span>
      </button>
    </div>
  );
}
