"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Radio, Volume2, VolumeX } from "lucide-react";

interface SoundContextValue {
  uiSoundEnabled: boolean;
  ambientEnabled: boolean;
  toggleUiSound: () => void;
  toggleAmbient: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  uiSoundEnabled: false,
  ambientEnabled: false,
  toggleUiSound: () => {},
  toggleAmbient: () => {},
});

export function useSoundExperience() {
  return useContext(SoundContext);
}

export function SoundExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [uiSoundEnabled, setUiSoundEnabled] = useState(false);
  const [ambientEnabled, setAmbientEnabled] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const lastHoverAtRef = useRef(0);
  const ambientNodesRef = useRef<AudioNode[]>([]);
  const ambientMasterRef = useRef<GainNode | null>(null);

  const getContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume().catch(() => undefined);
    }
    return ctxRef.current;
  }, []);

  const playTone = useCallback(
    (kind: "hover" | "click" | "activate") => {
      const ctx = getContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (kind === "hover") {
        const ts = performance.now();
        if (ts - lastHoverAtRef.current < 95) return;
        lastHoverAtRef.current = ts;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(1120, now + 0.032);
        gain.gain.setValueAtTime(0.0005, now);
        gain.gain.linearRampToValueAtTime(0.013, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.048);
        return;
      }

      if (kind === "click") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(960, now + 0.048);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.026, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.085);
        return;
      }

      // Activate welcome harmonic interval
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);
        gain.gain.setValueAtTime(0.0005, now + idx * 0.055);
        gain.gain.linearRampToValueAtTime(0.028, now + idx * 0.055 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.3);
      });
    },
    [getContext]
  );

  const stopAmbient = useCallback(() => {
    const ctx = ctxRef.current;
    if (ambientMasterRef.current && ctx) {
      try {
        ambientMasterRef.current.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
      } catch {
        // Ignore gain stop error
      }
    }
    window.setTimeout(() => {
      ambientNodesRef.current.forEach((n) => {
        try {
          if ("stop" in n && typeof (n as OscillatorNode).stop === "function") {
            (n as OscillatorNode).stop();
          }
          n.disconnect();
        } catch {
          // Ignore already stopped
        }
      });
      ambientNodesRef.current = [];
      ambientMasterRef.current = null;
    }, 200);
  }, []);

  const startAmbient = useCallback(() => {
    const ctx = getContext();
    if (!ctx) return;
    if (ambientNodesRef.current.length > 0) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.setTargetAtTime(0.045, now, 0.55);
    master.connect(ctx.destination);
    ambientMasterRef.current = master;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;
    filter.connect(master);

    // Subtle slow LFO modulating warmth
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    ambientNodesRef.current.push(master, filter, lfo, lfoGain);

    [73.42, 110.0, 146.83, 220.0].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;
      g.gain.value = idx === 0 ? 0.35 : 0.18;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      ambientNodesRef.current.push(osc, g);
    });
  }, [getContext]);

  useEffect(() => {
    if (!uiSoundEnabled) return;

    const isInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest("a[href], button, [role='tab'], summary"));
    };

    const onPointerOver = (e: PointerEvent) => {
      if (isInteractive(e.target)) {
        playTone("hover");
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (isInteractive(e.target)) {
        playTone("click");
      }
    };

    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [uiSoundEnabled, playTone]);

  useEffect(() => {
    return () => {
      stopAmbient();
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => undefined);
      }
    };
  }, [stopAmbient]);

  const toggleUiSound = useCallback(() => {
    setUiSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playTone("activate");
      } else {
        setAmbientEnabled(false);
        stopAmbient();
      }
      return next;
    });
  }, [playTone, stopAmbient]);

  const toggleAmbient = useCallback(() => {
    setAmbientEnabled((prev) => {
      const next = !prev;
      if (next) {
        setUiSoundEnabled(true);
        startAmbient();
      } else {
        stopAmbient();
      }
      return next;
    });
  }, [startAmbient, stopAmbient]);

  return (
    <SoundContext.Provider
      value={{ uiSoundEnabled, ambientEnabled, toggleUiSound, toggleAmbient }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function SoundToggle({ compact = false }: { compact?: boolean }) {
  const { uiSoundEnabled, ambientEnabled, toggleUiSound, toggleAmbient } =
    useSoundExperience();

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/80 p-0.5">
      <button
        type="button"
        onClick={toggleUiSound}
        aria-label={uiSoundEnabled ? "Mute UI sounds" : "Enable UI sound design"}
        title={
          uiSoundEnabled
            ? "UI Sound Design: ON (click to mute)"
            : "Enable NeuraGen UI Sound Design"
        }
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
          uiSoundEnabled
            ? "bg-[var(--blue-primary)]/20 text-[var(--blue-light)]"
            : "text-[var(--text-secondary)] hover:text-[var(--text-white)]"
        }`}
      >
        {uiSoundEnabled ? (
          <Volume2 className="h-3.5 w-3.5 text-[var(--blue-primary)]" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
        )}
        {!compact && (
          <span className="text-[11px] font-medium">
            {uiSoundEnabled ? "Sound On" : "Sound"}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={toggleAmbient}
        aria-label={
          ambientEnabled ? "Turn off ambient soundscape" : "Play ambient soundscape"
        }
        title={
          ambientEnabled
            ? "Ambient Soundscape: On"
            : "Play subtle ambient background"
        }
        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-medium transition ${
          ambientEnabled
            ? "bg-emerald-400/20 text-emerald-200"
            : "text-[var(--text-muted)] hover:text-[var(--text-white)]"
        }`}
      >
        <Radio className={`h-3 w-3 ${ambientEnabled ? "animate-pulse" : ""}`} />
        {!compact && <span className="text-[11px]">Ambient</span>}
      </button>
    </div>
  );
}
