"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Sliders, Volume2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface AudioTrackDemo {
  id: string;
  category: "Game Audio" | "UI/UX Sound" | "AI & Tech" | "Sonic Branding";
  title: string;
  description: string;
  durationSec: number;
  synthType:
    | "combat-pulse"
    | "orbital-ambience"
    | "ui-confirm"
    | "ui-notify"
    | "ai-wake"
    | "ai-think"
    | "sonic-logo";
}

const TRACKS: AudioTrackDemo[] = [
  {
    id: "combat-pulse",
    category: "Game Audio",
    title: "Plasma Pulse & Sub-Impact",
    description: "Layered sci-fi weapon discharge with sub-harmonic tail.",
    durationSec: 2.2,
    synthType: "combat-pulse",
  },
  {
    id: "orbital-ambience",
    category: "Game Audio",
    title: "Eclipse Station Ambience",
    description: "Evolving dark atmospheric drone for sci-fi environments.",
    durationSec: 4.5,
    synthType: "orbital-ambience",
  },
  {
    id: "ui-confirm",
    category: "UI/UX Sound",
    title: "Crystalline Action Confirm",
    description: "Soft transient micro-interaction click for SaaS & product UI.",
    durationSec: 0.9,
    synthType: "ui-confirm",
  },
  {
    id: "ui-notify",
    category: "UI/UX Sound",
    title: "Calm Harmonic Notification",
    description: "Non-fatiguing dual-interval chime for desktop notifications.",
    durationSec: 1.4,
    synthType: "ui-notify",
  },
  {
    id: "ai-wake",
    category: "AI & Tech",
    title: "Assistant Wake & Listen",
    description: "Rising harmonic cue signaling active voice/copilot capture.",
    durationSec: 1.5,
    synthType: "ai-wake",
  },
  {
    id: "ai-think",
    category: "AI & Tech",
    title: "Inference Processing Bed",
    description: "Gentle shimmering pulse bridging AI response latency.",
    durationSec: 3.4,
    synthType: "ai-think",
  },
  {
    id: "sonic-logo",
    category: "Sonic Branding",
    title: "NeuraGen Eclipse Mnemonic",
    description: "4-note futuristic brand signature with atmospheric tail.",
    durationSec: 3.2,
    synthType: "sonic-logo",
  },
];

export function AudioLaboratory() {
  const [selectedId, setSelectedId] = useState<string>(TRACKS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [processed, setProcessed] = useState(true);
  const [volume, setVolume] = useState(0.75);
  const [progress, setProgress] = useState(0);

  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const activeNodesRef = useRef<AudioNode[]>([]);

  const selectedTrack = TRACKS.find((t) => t.id === selectedId) ?? TRACKS[0];

  const stopPlayback = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    activeNodesRef.current.forEach((node) => {
      try {
        if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    activeNodesRef.current = [];
    setIsPlaying(false);
    setProgress(0);
  };

  useEffect(() => {
    return () => {
      stopPlayback();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playSynthesizedTrack = (track: AudioTrackDemo) => {
    stopPlayback();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = volume * 0.6;

    // Optional spatial delay/filter chain for Before vs After comparison
    let outputNode: AudioNode = masterGain;
    if (processed) {
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 5800;

      const delay = ctx.createDelay();
      delay.delayTime.value = 0.16;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.28;

      filter.connect(masterGain);
      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(masterGain);
      outputNode = filter;
      activeNodesRef.current.push(filter, delay, feedback);
    }
    masterGain.connect(ctx.destination);
    activeNodesRef.current.push(masterGain);

    const now = ctx.currentTime;
    const dur = track.durationSec;

    const addTone = (
      freqStart: number,
      freqEnd: number,
      startOffset: number,
      length: number,
      type: OscillatorType,
      amp: number
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now + startOffset);
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, freqEnd),
        now + startOffset + length
      );
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.linearRampToValueAtTime(amp, now + startOffset + Math.min(0.05, length * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + length);
      osc.connect(gain);
      gain.connect(outputNode);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + length + 0.05);
      activeNodesRef.current.push(osc, gain);
    };

    switch (track.synthType) {
      case "combat-pulse":
        addTone(440, 48, 0, 0.55, "sawtooth", 0.45);
        addTone(130, 32, 0.02, 1.4, "sine", 0.65);
        addTone(980, 210, 0, 0.25, "triangle", 0.25);
        break;
      case "orbital-ambience":
        addTone(73.42, 73.42, 0, dur, "sine", 0.4);
        addTone(110.0, 110.5, 0.1, dur - 0.1, "triangle", 0.22);
        addTone(220.0, 218.0, 0.3, dur - 0.3, "sine", 0.14);
        break;
      case "ui-confirm":
        addTone(880, 1174, 0, 0.16, "sine", 0.35);
        addTone(1318, 1318, 0.07, 0.32, "sine", 0.25);
        break;
      case "ui-notify":
        addTone(587.33, 587.33, 0, 0.35, "sine", 0.28);
        addTone(880, 880, 0.14, 0.65, "sine", 0.28);
        break;
      case "ai-wake":
        addTone(392, 587.33, 0, 0.28, "sine", 0.3);
        addTone(587.33, 783.99, 0.16, 0.45, "sine", 0.28);
        addTone(1174.66, 1174.66, 0.32, 0.65, "triangle", 0.16);
        break;
      case "ai-think":
        addTone(293.66, 293.66, 0, 1.5, "sine", 0.2);
        addTone(440, 440, 0.4, 1.5, "sine", 0.16);
        addTone(587.33, 587.33, 0.9, 1.6, "sine", 0.16);
        addTone(440, 440, 1.6, 1.4, "sine", 0.15);
        break;
      case "sonic-logo":
        addTone(261.63, 261.63, 0, 0.6, "triangle", 0.28);
        addTone(329.63, 329.63, 0.25, 0.65, "sine", 0.28);
        addTone(392.0, 392.0, 0.5, 0.85, "sine", 0.3);
        addTone(523.25, 523.25, 0.8, 1.9, "sine", 0.34);
        break;
    }

    setIsPlaying(true);
    trackEvent("audio_demo_play", { track: track.id, processed });

    let startTime: number | null = null;
    const tick = (nowMs: number) => {
      if (startTime === null) startTime = nowMs;
      const elapsed = (nowMs - startTime) / 1000;
      const pct = Math.min(100, (elapsed / dur) * 100);
      setProgress(pct);
      if (elapsed < dur) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    timerRef.current = window.setTimeout(() => {
      stopPlayback();
    }, dur * 1000 + 80);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      playSynthesizedTrack(selectedTrack);
    }
  };

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
            INTERACTIVE AUDIO LABORATORY · LIVE WEB AUDIO SYNTHESIS
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
            Audition Original Interactive Sound Demonstrations
          </h3>
        </div>

        {/* Before / After Comparison Toggle */}
        <div className="flex items-center gap-2 rounded-full border border-[rgba(196,171,228,0.16)] bg-[#0B061B] p-1">
          <button
            type="button"
            onClick={() => setProcessed(false)}
            className={`rounded-full px-3 py-1 text-[12px] font-medium transition ${
              !processed ? "bg-[#C4ABE4] text-[#030108]" : "text-[#A89DC2] hover:text-[#FFFFFF]"
            }`}
          >
            Before (Dry)
          </button>
          <button
            type="button"
            onClick={() => setProcessed(true)}
            className={`rounded-full px-3 py-1 text-[12px] font-medium transition ${
              processed ? "bg-[#8B5CF6] text-[#030108]" : "text-[#A89DC2] hover:text-[#FFFFFF]"
            }`}
          >
            After (Spatial Mix)
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Track Selector */}
        <div className="space-y-2 lg:col-span-7">
          {TRACKS.map((track) => {
            const active = track.id === selectedId;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  setSelectedId(track.id);
                  playSynthesizedTrack(track);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
                  active
                    ? "border-[#C4ABE4]/45 bg-[#26164A]/90"
                    : "border-[rgba(196,171,228,0.1)] bg-[#090517]/70 hover:border-[#C4ABE4]/25"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
                      {track.category}
                    </span>
                    <span className="text-[11px] text-[#70648A]">
                      {track.durationSec.toFixed(1)}s
                    </span>
                  </div>
                  <div className="mt-0.5 text-[14.5px] font-semibold text-[#FFFFFF]">
                    {track.title}
                  </div>
                  <div className="text-[12.5px] text-[#A89DC2]">
                    {track.description}
                  </div>
                </div>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                    active && isPlaying
                      ? "border-[#EDE5FA] bg-[#8B5CF6] text-[#030108]"
                      : "border-[rgba(196,171,228,0.2)] bg-[#120A27] text-[#EDE5FA]"
                  }`}
                >
                  {active && isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-0.5" />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Player & Waveform */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between text-xs text-[#A89DC2]">
              <span className="font-mono-tech text-[10px] text-[#C4ABE4]">
                {isPlaying ? "PLAYING DEMO" : "READY TO AUDITION"}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px]">
                <Sliders className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {processed ? "Spatial Echo + Filter" : "Dry Raw Oscillator"}
              </span>
            </div>

            <h4 className="mt-3 font-display text-lg font-semibold text-[#FFFFFF]">
              {selectedTrack.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#A89DC2]">
              {selectedTrack.description}
            </p>

            {/* Animated Waveform Bars */}
            <div
              aria-hidden="true"
              className="mt-6 flex h-28 items-center justify-between gap-1.5 rounded-xl border border-[rgba(196,171,228,0.1)] bg-[#030108] px-4"
            >
              {Array.from({ length: 28 }).map((_, i) => {
                const base = 24 + ((i * 19) % 60);
                const passed = (i / 28) * 100 <= progress;
                const heightPct = isPlaying
                  ? Math.max(18, Math.min(92, base + Math.sin(progress * 0.25 + i) * 26))
                  : base * 0.55;
                return (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-150 ${
                      passed || isPlaying ? "bg-[#C4ABE4]" : "bg-[#1A2854]"
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#26164A]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EDE5FA] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Transport & Volume */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(196,171,228,0.1)] pt-4">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-5 py-2 text-sm font-semibold text-[#030108] transition hover:brightness-110"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" /> Stop
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" /> Play Sound
                </>
              )}
            </button>

            <label className="flex items-center gap-2 text-xs text-[#A89DC2]">
              <Volume2 className="h-4 w-4 text-[#C4ABE4]" />
              <span className="sr-only">Playback volume</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-24 accent-[#C4ABE4]"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
