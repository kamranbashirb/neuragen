"use client";

import React, { useEffect, useRef } from "react";

export interface SoyAudioBands {
  level: number;
  low: number;
  mid: number;
  high: number;
}

export type SoyOrbTheme = "siri" | "mono" | "ocean" | "sunset" | "emerald";

const ORB_PALETTES: Record<
  SoyOrbTheme,
  {
    a: [number, number, number];
    b: [number, number, number];
    c: [number, number, number];
    crest: [number, number, number];
  }
> = {
  siri: {
    a: [0.20, 0.78, 1.00],
    b: [0.50, 0.28, 0.98],
    c: [0.98, 0.34, 0.68],
    crest: [1.00, 0.72, 0.50],
  },
  mono: {
    a: [0.70, 0.72, 0.76],
    b: [0.46, 0.48, 0.53],
    c: [0.88, 0.89, 0.92],
    crest: [0.99, 0.99, 1.00],
  },
  ocean: {
    a: [0.10, 0.84, 0.96],
    b: [0.16, 0.46, 0.98],
    c: [0.18, 0.92, 0.78],
    crest: [0.82, 0.96, 1.00],
  },
  sunset: {
    a: [1.00, 0.56, 0.26],
    b: [0.96, 0.28, 0.54],
    c: [1.00, 0.78, 0.38],
    crest: [1.00, 0.92, 0.82],
  },
  emerald: {
    a: [0.16, 0.90, 0.62],
    b: [0.10, 0.62, 0.58],
    c: [0.48, 0.96, 0.72],
    crest: [0.86, 1.00, 0.92],
  },
};

interface SoyGlslOrbProps {
  /** Real-time audio sampler called once per animation frame (zero React re-renders) */
  sampleAudioRef?: React.MutableRefObject<(() => SoyAudioBands) | null>;
  /** Fallback direct ref if caller updates bands externally */
  audioBandsRef?: React.MutableRefObject<SoyAudioBands>;
  /** Current interaction mode: 0 = idle, 1 = connecting, 2 = listening, 3 = speaking */
  modeRef: React.MutableRefObject<number>;
  /** Normalized cursor position (-1..1, -1..1) */
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  /** Optional live color theme ref controlled by voice design tool */
  themeRef?: React.MutableRefObject<SoyOrbTheme>;
  /** Optional animation speed multiplier ref (default 1.0) */
  speedScaleRef?: React.MutableRefObject<number>;
  /** Optional halo element behind the orb driven directly by GPU transform/opacity */
  haloRef?: React.RefObject<HTMLDivElement | null>;
  /** Respect user prefers-reduced-motion */
  reducedMotion?: boolean;
  className?: string;
}

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

// Real-time 3D ray-marched SDF neutral monochrome Apple Liquid Glass orb.
// Uses monotonically integrated uPhase (never multiplies total time by speed) so
// transitions between idle, connecting, listening, and speaking never jump or stutter.
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;
uniform float uPhase;
uniform float uOrbitPhase;
uniform float uAudio;
uniform vec3 uBands;       // x = low, y = mid, z = high
uniform vec4 uModeWeights; // x = active, y = connecting, z = listening, w = speaking
uniform vec2 uMouse;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;
uniform vec3 uColCrest;

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

// Smooth organic 3D trigonometric displacement creating silky liquid glass folds
float liquidDisp(vec3 p, float t, float energy, float wListen, float wSpeak) {
  vec3 q = p;
  q.xz *= rot2(t * 0.24 + uMouse.x * 0.38);
  q.yz *= rot2(t * 0.17 - uMouse.y * 0.30);

  // Broad undulating base lobes
  float f1 = sin(q.x * 2.15 + t * 0.62) * cos(q.y * 2.02 - t * 0.44) * sin(q.z * 1.98 + t * 0.48);
  // Secondary flowing ridge folding organically over the sphere shoulders
  float f2 = sin((q.x * 1.35 - q.y * 1.85) * 1.95 + t * 0.80 + f1 * 1.35);
  // Tertiary liquid contour ripple reacting visibly to mid/high voice frequencies
  float f3 = cos((q.y * 2.15 + q.z * 1.95 - q.x * 1.05) * 1.65 - t * 1.08 + f2 * 0.82);

  // Responsive yet serene amplitude: breathes calmly at idle, sculpts unmistakably with voice
  float listenBoost = wListen * 0.035;
  float speakBoost  = wSpeak  * 0.042;
  float lowAmp  = 0.068 + uBands.x * 0.105 + energy * 0.035 + listenBoost * 0.35;
  float midAmp  = 0.036 + uBands.y * 0.072 + energy * 0.022 + speakBoost * 0.25;
  float highAmp = 0.012 + uBands.z * 0.048 + (wListen + wSpeak) * uAudio * 0.016;

  // Smooth magnetic cursor distortion: pulls & ripples the liquid glass toward the pointer
  float cursorMag = clamp(length(uMouse), 0.0, 1.0);
  float cursorDisp = 0.0;
  if (cursorMag > 0.005) {
    vec3 cursorDir = normalize(vec3(uMouse.x * 1.15, -uMouse.y * 1.15, 0.72));
    float align = max(0.0, dot(p, cursorDir));
    float pull = pow(align, 3.2) * 0.092 * cursorMag;
    float ripple = sin(align * 11.5 - t * 2.2) * pow(align, 2.2) * 0.022 * cursorMag;
    // Subtract so positive pull pushes the liquid surface outward toward cursor
    cursorDisp = -(pull + ripple);
  }

  return f1 * lowAmp + f2 * midAmp + f3 * highAmp + cursorDisp;
}

float mapSDF(vec3 p, float t, float energy, float wListen, float wSpeak) {
  float breathe = sin(t * 0.82) * 0.012;
  float swell = uAudio * (0.065 + wListen * 0.025 + wSpeak * 0.032);
  float baseR = 0.92 + breathe + swell;
  float d = length(p) - baseR;
  d += liquidDisp(normalize(p + 1e-5), t, energy, wListen, wSpeak);
  return d * 0.72;
}

// 4-tap tetrahedron normal (33% fewer SDF evaluations than 6-tap central difference)
vec3 calcNormal(vec3 p, float t, float energy, float wListen, float wSpeak) {
  const float e = 0.0032;
  vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * mapSDF(p + k.xyy * e, t, energy, wListen, wSpeak) +
    k.yyx * mapSDF(p + k.yyx * e, t, energy, wListen, wSpeak) +
    k.yxy * mapSDF(p + k.yxy * e, t, energy, wListen, wSpeak) +
    k.xxx * mapSDF(p + k.xxx * e, t, energy, wListen, wSpeak)
  );
}

void main() {
  vec2 uv = vUv;
  float uvLen = length(uv);
  if (uvLen > 0.995) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float wActive  = uModeWeights.x;
  float wConnect = uModeWeights.y;
  float wListen  = uModeWeights.z;
  float wSpeak   = uModeWeights.w;

  float t = uPhase;
  float energy = clamp(uAudio * 1.15 + wActive * 0.14, 0.0, 1.35);

  vec3 ro = vec3(0.0, 0.0, 2.95);
  vec3 rd = normalize(vec3(uv * 1.12, -1.76));

  // Analytical bounding-sphere early exit to skip empty outer pixels (huge FPS boost)
  float b = dot(ro, rd);
  float h = b * b - (dot(ro, ro) - 1.56 * 1.56);
  if (h < 0.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  float tStart = max(0.0, -b - sqrt(h));

  // Live morphing liquid-glass color spectrum (defaults to Apple Siri iridescent)
  float uvAng = atan(uv.y, uv.x);
  vec3 cCyan   = uColA;
  vec3 cViolet = uColB;
  vec3 cRose   = uColC;
  vec3 cPeach  = uColCrest;
  vec3 cWhite  = vec3(0.995, 0.995, 1.00);

  // Smooth rotating Siri color flow around the orb perimeter
  float phaseMix = uvAng / 6.28318 + uPhase * 0.08 + uBands.y * 0.14;
  float w1 = 0.5 + 0.5 * sin(phaseMix * 6.28318);
  float w2 = 0.5 + 0.5 * sin(phaseMix * 6.28318 + 2.094);
  float w3 = 0.5 + 0.5 * sin(phaseMix * 6.28318 + 4.188);
  vec3 siriFlow = (cCyan * w1 + cViolet * w2 + cRose * w3) / max(w1 + w2 + w3, 0.001);
  // Subtle warm pearl crest blended in so it feels rich and glassy, never harsh neon
  float warmCrest = pow(0.5 + 0.5 * cos((uvAng - 0.8) + uPhase * 0.45), 3.0);
  vec3 siriRim   = mix(siriFlow, cPeach, warmCrest * 0.32);
  vec3 siriDeep  = mix(cViolet * 0.38, cCyan * 0.32, w1);

  vec3 activeSilver = mix(siriRim * 0.95, mix(siriRim, cWhite, 0.32), clamp(wSpeak * 0.45 + wListen * 0.35 + uAudio * 0.35, 0.0, 1.0));
  vec3 activeDeep   = mix(siriDeep * 0.82, siriFlow * 0.48, clamp(wActive * 0.42 + uAudio * 0.40, 0.0, 1.0));

  // Ray-march SDF starting right at the bounding shell
  float dist = tStart;
  float minD = 999.0;
  float hit = 0.0;
  vec3 glowAccum = vec3(0.0);

  for (int i = 0; i < 34; i++) {
    vec3 p = ro + rd * dist;
    float d = mapSDF(p, t, energy, wListen, wSpeak);
    minD = min(minD, d);

    if (d < 0.26) {
      float prox = exp(-max(d, 0.0) * (13.8 - uAudio * 3.0));
      glowAccum += mix(activeDeep, activeSilver, prox) * prox * 0.023;
    }

    if (d < 0.0028) {
      hit = 1.0;
      break;
    }
    if (dist > 4.4) break;
    dist += max(d, 0.011);
  }

  vec3 col = vec3(0.0);

  if (hit > 0.5) {
    vec3 p = ro + rd * dist;
    vec3 N = calcNormal(p, t, energy, wListen, wSpeak);
    vec3 V = -rd;

    float NoV = clamp(dot(N, V), 0.0, 1.0);

    float fresnelBroad = pow(1.0 - NoV, 2.25);
    float fresnelMid   = pow(1.0 - NoV, 4.2);
    float fresnelRazor = pow(1.0 - NoV, 9.2);

    // Smoked obsidian core with delicate Siri internal aurora sheen (keeps Mic icon crisp)
    float innerPulse = (0.28 + (wListen + wSpeak) * uAudio * 0.72) * pow(NoV, 1.35);
    float swirl = 0.5 + 0.5 * sin(N.x * 3.2 + N.y * 2.8 + uPhase * 0.75);
    vec3 innerTint = mix(cViolet, cCyan, swirl) * (0.045 + innerPulse * 0.095);
    col = mix(
      vec3(0.014, 0.012, 0.024) + innerTint,
      mix(cViolet, cRose, w3) * 0.14,
      fresnelBroad * 0.72
    );

    // Multi-layered flowing Siri refraction ribbons inside curved glass folds
    float ridgeA = pow(0.5 + 0.5 * sin(N.x * 4.8 - N.y * 4.0 + t * 0.62 + uBands.y * 2.2), 5.6);
    float ridgeB = pow(0.5 + 0.5 * cos(N.y * 5.4 + N.z * 3.5 - t * 0.48 + uBands.x * 1.9), 7.4);
    col += mix(cCyan, cRose, ridgeA) * fresnelBroad * (0.55 + ridgeA * 0.92) * (0.85 + energy * 0.52);
    col += mix(cViolet, cPeach, ridgeB) * fresnelBroad * (0.35 + ridgeB * 0.72) * (0.82 + energy * 0.45);

    // Listening / speaking orbital shimmer hugging the glass meniscus
    float ang = atan(p.y, p.x);
    float connectWave = (0.5 + 0.5 * sin(ang * 2.0 - uOrbitPhase * 2.4)) * wConnect;
    float listenWave  = (0.5 + 0.5 * sin(ang * 3.0 + uOrbitPhase * 1.35)) * wListen * (0.28 + uAudio * 0.95);
    float speakWave   = (0.5 + 0.5 * sin(ang * 4.0 - uOrbitPhase * 1.95)) * wSpeak  * (0.24 + uAudio * 1.05);

    // Main luminous iridescent Siri contour glow along silhouette & overlapping folds
    col += activeSilver * fresnelMid * (
      1.22 +
      uAudio * 0.95 +
      connectWave * 0.55 +
      listenWave * 0.65 +
      speakWave * 0.75
    );

    // Crisp incandescent white-iridescent liquid meniscus edge highlight
    col += mix(siriRim, cWhite, clamp(0.45 + uAudio * 0.42 + wSpeak * 0.14 + wListen * 0.12, 0.0, 1.0))
      * fresnelRazor
      * (1.58 + uAudio * 0.92 + (connectWave + listenWave + speakWave) * 0.45);

    // Dual glossy studio softbox reflections tinted delicately by Siri hues
    vec3 L1 = normalize(vec3(0.56 + uMouse.x * 0.42, 0.72 - uMouse.y * 0.28, 0.42));
    vec3 L2 = normalize(vec3(-0.68 - uMouse.x * 0.16, -0.52, 0.40));
    vec3 L3 = normalize(vec3(-0.42, 0.68, 0.56));
    float rim1 = pow(max(0.0, dot(N, L1)), 4.0) * pow(1.0 - NoV, 1.6);
    float rim2 = pow(max(0.0, dot(N, L2)), 4.6) * pow(1.0 - NoV, 1.85);
    col += mix(siriRim, cWhite, 0.42) * (rim1 * 0.92 + rim2 * 0.58) * (1.0 + uAudio * 0.55);

    // Crisp wet glass specular glints gliding slowly over liquid ridges
    vec3 H1 = normalize(L1 + V);
    vec3 H3 = normalize(L3 + V);
    float specBroad = pow(max(0.0, dot(N, H1)), 18.0) * pow(1.0 - NoV, 1.15);
    float specTight = pow(max(0.0, dot(N, H1)), 60.0);
    float specLeft  = pow(max(0.0, dot(N, H3)), 44.0) * pow(1.0 - NoV, 1.35);
    col += mix(cCyan, cWhite, 0.55) * specBroad * (0.30 + uAudio * 0.26);
    col += cWhite * specTight * (1.16 + uAudio * 0.62);
    col += mix(cRose, cWhite, 0.55) * specLeft * (0.68 + uAudio * 0.34);

    col += glowAccum * (0.72 + uAudio * 0.52);
  } else {
    // Outside silhouette: soft iridescent Siri aurora halo fading smoothly to 0
    float outerDist = max(0.0, minD);
    float edgeBoxFade = smoothstep(0.985, 0.72, uvLen);
    float glowSpread = 8.8 - uAudio * 2.5 - wListen * 0.65 - wSpeak * 0.8;
    float outerGlow = exp(-outerDist * max(4.2, glowSpread)) * edgeBoxFade;
    vec3 corona = mix(activeDeep, activeSilver, outerGlow) * outerGlow * (
      0.66 +
      uAudio * 0.82 +
      wConnect * 0.16 +
      wListen * 0.26 +
      wSpeak * 0.30
    );
    col = corona + glowAccum * edgeBoxFade * (0.80 + uAudio * 0.44);
  }

  // Soft ACES-like filmic roll-off so luminous crests stay silky
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = clamp(col, 0.0, 1.0);

  float lum = max(col.r, max(col.g, col.b));
  float alpha = hit > 0.5 ? 1.0 : smoothstep(0.006, 0.16, lum);
  alpha *= smoothstep(0.995, 0.80, uvLen);

  gl_FragColor = vec4(col, alpha);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/** Frame-rate independent exponential smoothing helper */
function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function SoyGlslOrb({
  sampleAudioRef,
  audioBandsRef,
  modeRef,
  mouseRef,
  themeRef,
  speedScaleRef,
  haloRef,
  reducedMotion = false,
  className = "",
}: SoyGlslOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uPhase = gl.getUniformLocation(program, "uPhase");
    const uOrbitPhase = gl.getUniformLocation(program, "uOrbitPhase");
    const uAudio = gl.getUniformLocation(program, "uAudio");
    const uBands = gl.getUniformLocation(program, "uBands");
    const uModeWeights = gl.getUniformLocation(program, "uModeWeights");
    const uMouse = gl.getUniformLocation(program, "uMouse");
    const uColA = gl.getUniformLocation(program, "uColA");
    const uColB = gl.getUniformLocation(program, "uColB");
    const uColC = gl.getUniformLocation(program, "uColC");
    const uColCrest = gl.getUniformLocation(program, "uColCrest");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // Use ResizeObserver instead of per-frame getBoundingClientRect() to avoid layout thrashing
    const applySize = (width: number, height: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const initialRect = canvas.getBoundingClientRect();
    applySize(initialRect.width, initialRect.height);

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            if (entry) {
              applySize(entry.contentRect.width, entry.contentRect.height);
            }
          })
        : null;
    ro?.observe(canvas);

    const onWindowResize = () => {
      const r = canvas.getBoundingClientRect();
      applySize(r.width, r.height);
    };
    if (!ro) window.addEventListener("resize", onWindowResize);

    // Pause animation cleanly when tab is hidden or scrolled completely offscreen
    let isVisible = true;
    let isTabActive = typeof document === "undefined" ? true : !document.hidden;

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
              if (isVisible && isTabActive && !reducedMotion && !rafId) {
                lastNow = performance.now();
                rafId = window.requestAnimationFrame(render);
              }
            },
            { threshold: 0.01 }
          )
        : null;
    io?.observe(canvas);

    const onVisibility = () => {
      isTabActive = !document.hidden;
      if (isVisible && isTabActive && !reducedMotion && !rafId) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    let rafId = 0;
    let lastNow = performance.now();
    let phase = reducedMotion ? 1.8 : 0.0;
    let orbitPhase = 0.0;

    let smoothLevel = 0;
    let smoothLow = 0;
    let smoothMid = 0;
    let smoothHigh = 0;

    let smoothActive = 0;
    let smoothConnect = 0;
    let smoothListen = 0;
    let smoothSpeak = 0;

    let smoothMx = 0;
    let smoothMy = 0;
    let smoothSpeed = 0.42;

    const initPal = ORB_PALETTES[themeRef?.current ?? "siri"];
    const curA: [number, number, number] = [...initPal.a];
    const curB: [number, number, number] = [...initPal.b];
    const curC: [number, number, number] = [...initPal.c];
    const curCrest: [number, number, number] = [...initPal.crest];

    const render = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;

      // Sample audio directly at display refresh rate (no setInterval jitter, no React re-renders)
      const rawBands = sampleAudioRef?.current
        ? sampleAudioRef.current()
        : audioBandsRef?.current ?? { level: 0, low: 0, mid: 0, high: 0 };

      // Fast liquid attack so orb reacts immediately to voice; slow viscous release
      smoothLevel = damp(
        smoothLevel,
        rawBands.level,
        rawBands.level > smoothLevel ? 11.0 : 3.8,
        dt
      );
      smoothLow = damp(
        smoothLow,
        rawBands.low,
        rawBands.low > smoothLow ? 10.0 : 3.2,
        dt
      );
      smoothMid = damp(
        smoothMid,
        rawBands.mid,
        rawBands.mid > smoothMid ? 11.5 : 3.6,
        dt
      );
      smoothHigh = damp(
        smoothHigh,
        rawBands.high,
        rawBands.high > smoothHigh ? 13.0 : 4.2,
        dt
      );

      // Smooth continuous mode weights (zero binary popping between states)
      const m = modeRef.current || 0;
      smoothActive = damp(smoothActive, m > 0.5 ? 1 : 0, 4.2, dt);
      smoothConnect = damp(smoothConnect, m === 1 ? 1 : 0, 4.8, dt);
      smoothListen = damp(smoothListen, m === 2 ? 1 : 0, 4.5, dt);
      smoothSpeak = damp(smoothSpeak, m === 3 ? 1 : 0, 4.5, dt);

      // Smooth cursor light tracking
      smoothMx = damp(smoothMx, mouseRef.current?.x ?? 0, 6.2, dt);
      smoothMy = damp(smoothMy, mouseRef.current?.y ?? 0, 6.2, dt);

      // Monotonic phase integration — NEVER jumps when voice volume or mode changes!
      const speedScale = speedScaleRef?.current ?? 1.0;
      const targetSpeed =
        (0.44 +
          smoothConnect * 0.24 +
          smoothListen * 0.14 +
          smoothSpeak * 0.26 +
          smoothLevel * 0.72) *
        speedScale;
      smoothSpeed = damp(smoothSpeed, targetSpeed, 3.8, dt);

      if (!reducedMotion) {
        phase += dt * smoothSpeed;
        orbitPhase += dt * (0.9 + smoothConnect * 1.15 + smoothLevel * 0.9) * speedScale;
      }

      // Smoothly morph liquid-glass palette colors when Soy updates design by voice
      const targetPal = ORB_PALETTES[themeRef?.current ?? "siri"];
      for (let i = 0; i < 3; i++) {
        curA[i] = damp(curA[i], targetPal.a[i], 3.2, dt);
        curB[i] = damp(curB[i], targetPal.b[i], 3.2, dt);
        curC[i] = damp(curC[i], targetPal.c[i], 3.2, dt);
        curCrest[i] = damp(curCrest[i], targetPal.crest[i], 3.2, dt);
      }

      // Drive background soft pearl halo directly on GPU (zero React re-renders)
      const haloEl = haloRef?.current;
      if (haloEl) {
        const breath = Math.sin(phase * 0.85) * 0.025;
        const haloScale = 0.98 + breath + smoothActive * 0.08 + smoothLevel * 0.24;
        const haloOpacity = Math.min(
          0.72,
          0.22 + smoothActive * 0.16 + smoothLevel * 0.34
        );
        haloEl.style.transform = `translate3d(0, 0, 0) scale(${haloScale.toFixed(4)})`;
        haloEl.style.opacity = haloOpacity.toFixed(3);
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uPhase, phase);
      gl.uniform1f(uOrbitPhase, orbitPhase);
      gl.uniform1f(uAudio, smoothLevel);
      gl.uniform3f(uBands, smoothLow, smoothMid, smoothHigh);
      gl.uniform4f(uModeWeights, smoothActive, smoothConnect, smoothListen, smoothSpeak);
      gl.uniform2f(uMouse, smoothMx, smoothMy);
      gl.uniform3f(uColA, curA[0], curA[1], curA[2]);
      gl.uniform3f(uColB, curB[0], curB[1], curB[2]);
      gl.uniform3f(uColC, curC[0], curC[1], curC[2]);
      gl.uniform3f(uColCrest, curCrest[0], curCrest[1], curCrest[2]);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!reducedMotion && isVisible && isTabActive) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener("resize", onWindowResize);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [audioBandsRef, haloRef, modeRef, mouseRef, reducedMotion, sampleAudioRef, speedScaleRef, themeRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`h-full w-full will-change-transform ${className}`}
    />
  );
}
