"use client";

import React, { useEffect, useRef } from "react";

export interface SoyAudioBands {
  level: number;
  low: number;
  mid: number;
  high: number;
}

interface SoyGlslOrbProps {
  /** Real-time audio amplitude & 3-band FFT energy from ElevenLabs */
  audioBandsRef: React.MutableRefObject<SoyAudioBands>;
  /** Current interaction mode: 0 = idle, 1 = connecting, 2 = listening, 3 = speaking */
  modeRef: React.MutableRefObject<number>;
  /** Normalized cursor position (-1..1, -1..1) */
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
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

// Real-time 3D ray-marched SDF organic liquid-glass sphere matching the dark hollow
// obsidian core + glowing electric ice-cyan overlapping rim folds aesthetic.
// Light intensity, fold amplitude, and corona respond continuously to live voice FFT
// energy for both listening (user voice) and speaking (Soy voice).
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform float uAudio;
uniform vec3 uBands; // x = low, y = mid, z = high
uniform float uMode; // 0 idle, 1 connecting, 2 listening, 3 speaking
uniform vec2 uMouse;

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

// Smooth organic 3D trigonometric displacement creating silky liquid folds & ridges
float liquidDisp(vec3 p, float t, float energy) {
  vec3 q = p;
  q.xz *= rot2(t * 0.22 + uMouse.x * 0.45);
  q.yz *= rot2(t * 0.16 - uMouse.y * 0.35);

  // Broad undulating base lobes (creates the sweeping curved folds around silhouette)
  float f1 = sin(q.x * 2.25 + t * 0.65) * cos(q.y * 2.10 - t * 0.48) * sin(q.z * 2.05 + t * 0.52);
  // Secondary flowing ridge folding organically over the sphere shoulders
  float f2 = sin((q.x * 1.4 - q.y * 1.9) * 2.0 + t * 0.85 + f1 * 1.5);
  // Tertiary fine liquid contour ripple (responds strongly to mid/high voice frequencies)
  float f3 = cos((q.y * 2.2 + q.z * 2.0 - q.x * 1.1) * 1.65 - t * 1.15 + f2 * 0.9);

  // Very slow, calm organic 3D liquid-glass displacement (smooth breathing folds)
  float lowAmp  = 0.095 + uBands.x * 0.055 + energy * 0.022;
  float midAmp  = 0.048 + uBands.y * 0.038 + energy * 0.014;
  float highAmp = 0.016 + uBands.z * 0.022;

  return f1 * lowAmp + f2 * midAmp + f3 * highAmp;
}

float mapSDF(vec3 p, float t, float energy) {
  float baseR = 0.94 + uAudio * 0.038 + sin(t * 0.95) * 0.008;
  float d = length(p) - baseR;
  d += liquidDisp(normalize(p + 1e-5), t, energy);
  return d * 0.68; // Conservative Lipschitz step so overlapping ridges never artifact
}

vec3 calcNormal(vec3 p, float t, float energy) {
  float e = 0.0028;
  return normalize(vec3(
    mapSDF(p + vec3(e, 0.0, 0.0), t, energy) - mapSDF(p - vec3(e, 0.0, 0.0), t, energy),
    mapSDF(p + vec3(0.0, e, 0.0), t, energy) - mapSDF(p - vec3(0.0, e, 0.0), t, energy),
    mapSDF(p + vec3(0.0, 0.0, e), t, energy) - mapSDF(p - vec3(0.0, 0.0, e), t, energy)
  ));
}

void main() {
  vec2 uv = vUv;
  float isActive = uMode > 0.5 ? 1.0 : 0.0;
  float isListening = (uMode > 1.5 && uMode < 2.5) ? 1.0 : 0.0;
  float isSpeaking = uMode > 2.5 ? 1.0 : 0.0;

  // Deliberately slow, serene motion even while listening or speaking
  float t = uTime * (0.42 + uAudio * 0.22 + isSpeaking * 0.14 + isListening * 0.08);
  float energy = clamp(uAudio * 0.85 + isActive * 0.12, 0.0, 1.15);

  // Perspective camera centered cleanly so bigger liquid folds never clip canvas edge
  vec3 ro = vec3(0.0, 0.0, 2.95);
  vec3 rd = normalize(vec3(uv * 1.12, -1.76));

  // Pure neutral monochrome Apple Liquid Glass palette (zero saturated hue)
  vec3 cDeepGlass  = vec3(0.11, 0.12, 0.14);
  vec3 cSilver     = vec3(0.66, 0.68, 0.72);
  vec3 cPearl      = vec3(0.89, 0.90, 0.93);
  vec3 cWhite      = vec3(0.99, 0.99, 1.00);

  // Subtle neutral luminosity boost when listening vs speaking (no neon color tint)
  vec3 activeSilver = mix(cSilver, cPearl, isSpeaking * 0.35 + isListening * 0.2);
  vec3 activeDeep   = mix(cDeepGlass, vec3(0.18, 0.19, 0.22), isActive * 0.4);

  // Ray-march SDF while accumulating soft luminous edge glow along grazing ridges
  float dist = 0.0;
  float minD = 999.0;
  float hit = 0.0;
  vec3 glowAccum = vec3(0.0);

  for (int i = 0; i < 46; i++) {
    vec3 p = ro + rd * dist;
    float d = mapSDF(p, t, energy);
    minD = min(minD, d);

    // Accumulate ultra-soft neutral silver-white optical aura hugging liquid ridges
    if (d < 0.24) {
      float prox = exp(-max(d, 0.0) * (14.5 - uAudio * 2.5));
      glowAccum += mix(activeDeep, activeSilver, prox) * prox * 0.017;
    }

    if (d < 0.0022) {
      hit = 1.0;
      break;
    }
    if (dist > 4.6) break;
    dist += max(d, 0.008);
  }

  vec3 col = vec3(0.0);

  if (hit > 0.5) {
    vec3 p = ro + rd * dist;
    vec3 N = calcNormal(p, t, energy);
    vec3 V = -rd;

    float NoV = clamp(dot(N, V), 0.0, 1.0);

    // Core signature: glossy liquid-glass Fresnel rim leaving deep smoked obsidian center
    float fresnelBroad = pow(1.0 - NoV, 2.4);
    float fresnelMid   = pow(1.0 - NoV, 4.6);
    float fresnelRazor = pow(1.0 - NoV, 10.5);

    // Smoked translucent neutral dark crystal core (Apple Liquid Glass look)
    col = mix(vec3(0.012, 0.013, 0.016), vec3(0.06, 0.064, 0.072), fresnelBroad * 0.75);

    // Multi-layered soft frosted refraction ribbons hugging curved glass folds
    float ridgeA = pow(0.5 + 0.5 * sin(N.x * 5.0 - N.y * 4.2 + t * 0.65 + uBands.y * 1.6), 7.0);
    float ridgeB = pow(0.5 + 0.5 * cos(N.y * 5.8 + N.z * 3.6 - t * 0.5 + uBands.x * 1.4), 9.0);
    col += activeDeep * fresnelBroad * (0.95 + ridgeA * 0.75 + ridgeB * 0.45) * (0.92 + energy * 0.42);

    // Main luminous neutral frosted-silver contour glow along silhouette & overlapping folds
    col += activeSilver * fresnelMid * (1.18 + uAudio * 0.52 + isSpeaking * 0.22);

    // Crisp incandescent frosted-white liquid meniscus edge highlight
    col += mix(cPearl, cWhite, clamp(0.35 + uAudio * 0.45 + isSpeaking * 0.2, 0.0, 1.0)) * fresnelRazor * (1.55 + uAudio * 0.62);

    // Dual glossy studio softbox reflections (neutral white Apple glass curvature)
    vec3 L1 = normalize(vec3(0.56 + uMouse.x * 0.42, 0.72 - uMouse.y * 0.28, 0.42));
    vec3 L2 = normalize(vec3(-0.68 - uMouse.x * 0.16, -0.52, 0.40));
    vec3 L3 = normalize(vec3(-0.42, 0.68, 0.56));
    float rim1 = pow(max(0.0, dot(N, L1)), 4.2) * pow(1.0 - NoV, 1.65);
    float rim2 = pow(max(0.0, dot(N, L2)), 4.8) * pow(1.0 - NoV, 1.9);
    col += mix(activeSilver, cPearl, 0.6) * (rim1 * 0.96 + rim2 * 0.55) * (1.0 + uAudio * 0.42);

    // Crisp wet glass specular glints sliding slowly over bulging ridges
    vec3 H1 = normalize(L1 + V);
    vec3 H3 = normalize(L3 + V);
    float specBroad = pow(max(0.0, dot(N, H1)), 18.0) * pow(1.0 - NoV, 1.15);
    float specTight = pow(max(0.0, dot(N, H1)), 64.0);
    float specLeft  = pow(max(0.0, dot(N, H3)), 48.0) * pow(1.0 - NoV, 1.4);
    col += cPearl * specBroad * (0.28 + uAudio * 0.2);
    col += cWhite * specTight * (1.12 + uAudio * 0.5);
    col += mix(cPearl, cWhite, 0.55) * specLeft * (0.68 + uAudio * 0.28);

    // Blend accumulated ridge glow for silky liquid optical diffusion
    col += glowAccum * (0.62 + uAudio * 0.35);
  } else {
    // Outside silhouette: serene neutral frosted-silver halo fading smoothly to 0
    float outerDist = max(0.0, minD);
    float edgeBoxFade = smoothstep(0.98, 0.74, length(uv));
    float outerGlow = exp(-outerDist * (9.5 - uAudio * 1.6)) * edgeBoxFade;
    vec3 corona = mix(activeDeep, activeSilver, outerGlow) * outerGlow * (0.62 + uAudio * 0.34 + isSpeaking * 0.16);
    col = corona + glowAccum * edgeBoxFade * (0.72 + uAudio * 0.28);
  }

  // Soft filmic roll-off so neon crests never clip harshly
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = clamp(col, 0.0, 1.0);

  // Smooth alpha mask so the black pure-void hero seamlessly shows the glowing cyan glass orb
  float lum = max(col.r, max(col.g, col.b));
  float alpha = hit > 0.5 ? 1.0 : smoothstep(0.008, 0.18, lum);
  alpha *= smoothstep(1.0, 0.82, length(uv));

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

export function SoyGlslOrb({
  audioBandsRef,
  modeRef,
  mouseRef,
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

    const uTime = gl.getUniformLocation(program, "uTime");
    const uAudio = gl.getUniformLocation(program, "uAudio");
    const uBands = gl.getUniformLocation(program, "uBands");
    const uMode = gl.getUniformLocation(program, "uMode");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const startTime = performance.now();
    let smoothLevel = 0;
    let smoothLow = 0;
    let smoothMid = 0;
    let smoothHigh = 0;
    let smoothMx = 0;
    let smoothMy = 0;

    const render = (now: number) => {
      resize();
      const elapsed = reducedMotion ? 1.8 : (now - startTime) * 0.001;

      const bands = audioBandsRef.current;
      // Extra-smooth slow exponential damping so voice reactivity feels liquid & serene
      smoothLevel += (bands.level - smoothLevel) * 0.045;
      smoothLow += (bands.low - smoothLow) * 0.055;
      smoothMid += (bands.mid - smoothMid) * 0.06;
      smoothHigh += (bands.high - smoothHigh) * 0.065;

      const targetMx = mouseRef.current?.x ?? 0;
      const targetMy = mouseRef.current?.y ?? 0;
      smoothMx += (targetMx - smoothMx) * 0.08;
      smoothMy += (targetMy - smoothMy) * 0.08;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uAudio, smoothLevel);
      gl.uniform3f(uBands, smoothLow, smoothMid, smoothHigh);
      gl.uniform1f(uMode, modeRef.current || 0);
      gl.uniform2f(uMouse, smoothMx, smoothMy);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [audioBandsRef, modeRef, mouseRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`h-full w-full ${className}`}
    />
  );
}
