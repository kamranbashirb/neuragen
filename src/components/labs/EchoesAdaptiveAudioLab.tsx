"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Activity, Play, Sliders, Square, Zap } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface LayerConfig {
  id: string;
  name: string;
  role: string;
  color: string;
  computeGain: (intensity: number) => number;
}

const LAYERS: LayerConfig[] = [
  {
    id: "ambient",
    name: "Layer 01 · Eclipse Ambient Pad",
    role: "Sub-horizon harmonic bed (0%–55%)",
    color: "#C4ABE4",
    computeGain: (i) => Math.max(0.12, Math.min(1, 1 - Math.max(0, (i - 35) / 65) * 0.78)),
  },
  {
    id: "pulse",
    name: "Layer 02 · Tactical Tension Pulse",
    role: "Syncopated synth arpeggio (20%–85%)",
    color: "#8B5CF6",
    computeGain: (i) => {
      if (i < 15) return 0;
      if (i < 50) return (i - 15) / 35;
      if (i > 85) return Math.max(0.45, 1 - (i - 85) / 30);
      return 1;
    },
  },
  {
    id: "drums",
    name: "Layer 03 · Combat Percussion & Bass",
    role: "Procedural kick, snare & bass drive (42%–100%)",
    color: "#EDE5FA",
    computeGain: (i) => (i < 38 ? 0 : Math.min(1, (i - 38) / 42)),
  },
  {
    id: "lead",
    name: "Layer 04 · Crisis Lead & Brass Alarm",
    role: "High-intensity combat motif (65%–100%)",
    color: "#60A5FA",
    computeGain: (i) => (i < 62 ? 0 : Math.min(1, (i - 62) / 32)),
  },
];

const PRESETS = [
  { label: "Calm Exploration", value: 12, state: "Exploration" },
  { label: "Alert / Tension", value: 46, state: "Tension" },
  { label: "Active Combat", value: 76, state: "Combat" },
  { label: "Peak Surge", value: 98, state: "Peak Surge" },
];

export function EchoesAdaptiveAudioLab() {
  const [intensity, setIntensity] = useState<number>(28);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [lastStinger, setLastStinger] = useState<string | null>(null);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const layerGainsRef = useRef<Record<string, GainNode>>({});
  const continuousNodesRef = useRef<AudioNode[]>([]);
  const seqTimerRef = useRef<number | null>(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
    const ctx = ctxRef.current;
    if (!ctx || !isPlaying) return;
    const now = ctx.currentTime;
    for (const layer of LAYERS) {
      const node = layerGainsRef.current[layer.id];
      if (node) {
        const target = layer.computeGain(intensity) * 0.42;
        node.gain.setTargetAtTime(target, now, 0.14);
      }
    }
  }, [intensity, isPlaying]);

  const stopEngine = useCallback(() => {
    if (seqTimerRef.current !== null) {
      window.clearInterval(seqTimerRef.current);
      seqTimerRef.current = null;
    }
    continuousNodesRef.current.forEach((n) => {
      try {
        if ("stop" in n && typeof (n as OscillatorNode).stop === "function") {
          (n as OscillatorNode).stop();
        }
        n.disconnect();
      } catch {
        // Already stopped
      }
    });
    continuousNodesRef.current = [];
    layerGainsRef.current = {};
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  useEffect(() => {
    return () => {
      stopEngine();
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => undefined);
      }
    };
  }, [stopEngine]);

  const ensureContext = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }
    return ctxRef.current;
  };

  const triggerStepVoices = useCallback((ctx: AudioContext, step: number) => {
    const now = ctx.currentTime;
    const pulseOut = layerGainsRef.current["pulse"];
    const drumOut = layerGainsRef.current["drums"];
    const leadOut = layerGainsRef.current["lead"];

    // Layer 2: Tactical arpeggio note (D minor pentatonic)
    if (pulseOut) {
      const notes = [146.83, 174.61, 220.0, 261.63, 220.0, 174.61, 293.66, 220.0];
      const freq = notes[step % notes.length];
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.28, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
      osc.connect(g);
      g.connect(pulseOut);
      osc.start(now);
      osc.stop(now + 0.23);
    }

    // Layer 3: Combat percussion & sub-bass
    if (drumOut) {
      if (step % 4 === 0 || step % 8 === 6) {
        // Kick + sub hit
        const kick = ctx.createOscillator();
        const kg = ctx.createGain();
        kick.type = "sine";
        kick.frequency.setValueAtTime(135, now);
        kick.frequency.exponentialRampToValueAtTime(42, now + 0.14);
        kg.gain.setValueAtTime(0.65, now);
        kg.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        kick.connect(kg);
        kg.connect(drumOut);
        kick.start(now);
        kick.stop(now + 0.24);
      }
      if (step % 4 === 2) {
        // Snare / metallic pulse
        const snare = ctx.createOscillator();
        const sg = ctx.createGain();
        snare.type = "square";
        snare.frequency.setValueAtTime(240, now);
        snare.frequency.exponentialRampToValueAtTime(95, now + 0.09);
        sg.gain.setValueAtTime(0.18, now);
        sg.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        snare.connect(sg);
        sg.connect(drumOut);
        snare.start(now);
        snare.stop(now + 0.13);
      }
    }

    // Layer 4: High-intensity crisis lead motif on strong beats
    if (leadOut && (step % 8 === 0 || step % 8 === 3 || step % 8 === 5)) {
      const leadNotes = [587.33, 659.25, 698.46];
      const f = leadNotes[step % leadNotes.length];
      const osc = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const lg = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f, now);
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(2200, now);
      lg.gain.setValueAtTime(0.001, now);
      lg.gain.linearRampToValueAtTime(0.22, now + 0.03);
      lg.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(filt);
      filt.connect(lg);
      lg.connect(leadOut);
      osc.start(now);
      osc.stop(now + 0.38);
    }
  }, []);

  const startEngine = () => {
    const ctx = ensureContext();
    if (!ctx) return;
    stopEngine();

    const master = ctx.createGain();
    master.gain.value = 0.65;
    master.connect(ctx.destination);
    masterGainRef.current = master;
    continuousNodesRef.current.push(master);

    // Create 4 stem gain buses
    const gains: Record<string, GainNode> = {};
    for (const layer of LAYERS) {
      const g = ctx.createGain();
      g.gain.value = layer.computeGain(intensityRef.current) * 0.42;
      g.connect(master);
      gains[layer.id] = g;
      continuousNodesRef.current.push(g);
    }
    layerGainsRef.current = gains;

    // Layer 1: Continuous ambient pad oscillators (D2 + A2 + E3)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 680;
    padFilter.connect(gains["ambient"]);
    continuousNodesRef.current.push(padFilter);

    [73.42, 110.0, 164.81].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = idx === 1 ? "triangle" : "sine";
      osc.frequency.value = freq;
      oscGain.gain.value = idx === 0 ? 0.42 : 0.22;
      osc.connect(oscGain);
      oscGain.connect(padFilter);
      osc.start();
      continuousNodesRef.current.push(osc, oscGain);
    });

    setIsPlaying(true);
    trackEvent("adaptive_audio_start", { intensity: intensityRef.current });

    let step = 0;
    triggerStepVoices(ctx, step);
    seqTimerRef.current = window.setInterval(() => {
      step = (step + 1) % 16;
      setStepIndex(step);
      triggerStepVoices(ctx, step);
    }, 220);
  };

  const playStinger = (kind: "shield" | "radar" | "phase") => {
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.connect(ctx.destination);

    if (kind === "shield") {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.45);
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      osc.connect(g);
      osc.start(now);
      osc.stop(now + 0.5);
      setLastStinger("Shield Impact SFX");
    } else if (kind === "radar") {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1174.66, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(g);
      osc.start(now);
      osc.stop(now + 0.4);
      setLastStinger("Scanner Ping SFX");
    } else {
      [293.66, 440, 587.33].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const sg = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        sg.gain.setValueAtTime(0.16, now + idx * 0.08);
        sg.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.45);
        osc.connect(sg);
        sg.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.48);
      });
      setLastStinger("Phase Shift Stinger");
    }
  };

  const activeState =
    PRESETS.reduce((prev, curr) =>
      Math.abs(curr.value - intensity) < Math.abs(prev.value - intensity)
        ? curr
        : prev
    );

  return (
    <div className="glass-surface overflow-hidden rounded-2xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(196,171,228,0.12)] pb-5">
        <div>
          <span className="text-xs font-medium text-[#C4ABE4]">
            Adaptive Game Music · Echoes of Eclipse
          </span>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#FFFFFF]">
            Interactive Calm → Combat Music Crossfader
          </h3>
          <p className="mt-1 text-xs text-[#A89DC2]">
            Start the 4-layer live score and drag the slider to blend smoothly from quiet exploration to full combat.
          </p>
        </div>

        <button
          type="button"
          onClick={isPlaying ? stopEngine : startEngine}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition ${
            isPlaying
              ? "border border-rose-400/50 bg-rose-500/20 text-rose-100 hover:bg-rose-500/30"
              : "bg-gradient-to-r from-[#8B5CF6] via-[#C4ABE4] to-[#EDE5FA] text-[#030108] shadow-[0_0_28px_-6px_rgba(196,171,228,0.7)] hover:brightness-110"
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="h-4 w-4 fill-current" /> Stop Adaptive Score
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-current" /> Play Adaptive Score
            </>
          )}
        </button>
      </div>

      {/* Intensity Slider + State Presets */}
      <div className="mt-6 rounded-xl border border-[rgba(196,171,228,0.16)] bg-[#040819] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-[#C4ABE4]" />
            <span className="text-xs font-semibold text-[#FFFFFF]">
              Scene Intensity: {intensity}%
            </span>
          </div>
          <span className="rounded-full border border-[#C4ABE4]/35 bg-[#26164A] px-3 py-0.5 text-[11px] font-medium text-[#EDE5FA]">
            {activeState.label}
          </span>
        </div>

        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={100}
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            aria-label="Adaptive music combat intensity slider"
            className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-gradient-to-r from-[#1D2D66] via-[#8B5CF6] to-[#F43F5E] accent-[#FFFFFF]"
          />
          <div className="mt-2 flex justify-between font-mono text-[10.5px] text-[#70648A]">
            <span>0% CALM EXPLORATION</span>
            <span>50% TACTICAL ALERT</span>
            <span>100% COMBAT SURGE</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.state}
              type="button"
              onClick={() => {
                setIntensity(preset.value);
                if (!isPlaying) startEngine();
              }}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                Math.abs(intensity - preset.value) <= 10
                  ? "border-[#C4ABE4] bg-[#8B5CF6]/25 text-[#FFFFFF]"
                  : "border-[rgba(196,171,228,0.15)] bg-[#0B061B] text-[#A89DC2] hover:text-[#FFFFFF]"
              }`}
            >
              {preset.label} ({preset.value}%)
            </button>
          ))}
        </div>
      </div>

      {/* 4 Synchronized Stem Layer Meters + Stinger Triggers */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-3 rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4 sm:p-5 lg:col-span-8">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
              <Activity className="h-4 w-4 text-[#C4ABE4]" />
              Live Vertical Layer Mix
            </span>
            <span className="font-mono text-[11px] text-[#70648A]">
              {isPlaying ? `136 BPM · Step ${String(stepIndex + 1).padStart(2, "0")}/16` : "Engine Standby"}
            </span>
          </div>

          <div className="space-y-3 pt-1">
            {LAYERS.map((layer) => {
              const gainPct = Math.round(layer.computeGain(intensity) * 100);
              return (
                <div key={layer.id}>
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="font-medium text-[#FFFFFF]">{layer.name}</span>
                      <span className="ml-2 hidden text-[11px] text-[#70648A] sm:inline">
                        {layer.role}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#EDE5FA]">{gainPct}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#040819]">
                    <div
                      className="h-full rounded-full transition-all duration-150"
                      style={{
                        width: `${gainPct}%`,
                        backgroundColor: layer.color,
                        opacity: isPlaying ? 1 : 0.55,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[rgba(196,171,228,0.14)] bg-[#090517] p-4 sm:p-5 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#FFFFFF]">
              <Zap className="h-4 w-4 text-[#C4ABE4]" />
              Sound Cue Triggers
            </div>
            <p className="mt-1 text-xs text-[#70648A]">
              Trigger one-shot effects layered on top of the active music mix.
            </p>
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => playStinger("shield")}
                className="flex w-full items-center justify-between rounded-xl border border-[rgba(196,171,228,0.15)] bg-[#030108] px-3.5 py-2.5 text-left text-xs font-medium text-[#FFFFFF] transition hover:border-[#C4ABE4]/50"
              >
                <span>Shield Impact</span>
                <span className="text-[11px] text-[#C4ABE4]">Play</span>
              </button>
              <button
                type="button"
                onClick={() => playStinger("radar")}
                className="flex w-full items-center justify-between rounded-xl border border-[rgba(196,171,228,0.15)] bg-[#030108] px-3.5 py-2.5 text-left text-xs font-medium text-[#FFFFFF] transition hover:border-[#C4ABE4]/50"
              >
                <span>Scanner Ping</span>
                <span className="text-[11px] text-[#C4ABE4]">Play</span>
              </button>
              <button
                type="button"
                onClick={() => playStinger("phase")}
                className="flex w-full items-center justify-between rounded-xl border border-[rgba(196,171,228,0.15)] bg-[#030108] px-3.5 py-2.5 text-left text-xs font-medium text-[#FFFFFF] transition hover:border-[#C4ABE4]/50"
              >
                <span>Phase Transition</span>
                <span className="text-[11px] text-[#C4ABE4]">Play</span>
              </button>
            </div>
          </div>

          <div className="mt-4 border-t border-[rgba(196,171,228,0.1)] pt-3 text-[11px] text-[#C4ABE4]">
            {lastStinger ? `Last played: ${lastStinger}` : "Synthesized live in your browser"}
          </div>
        </div>
      </div>
    </div>
  );
}
