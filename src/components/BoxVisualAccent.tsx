import React from "react";

export type AccentVariant =
  | "ribbon"
  | "glass-tile"
  | "particle-wave"
  | "neural-arc"
  | "audio-rings"
  | "vision-grid";

export function BoxVisualAccent({
  variant = "ribbon",
  className = "",
}: {
  variant?: AccentVariant;
  className?: string;
}) {
  switch (variant) {
    case "glass-tile":
      return (
        <svg
          viewBox="0 0 320 140"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none select-none ${className}`}
        >
          <defs>
            <linearGradient id="gt1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--blue-light)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--blue-electric)" stopOpacity="0.03" />
            </linearGradient>
            <radialGradient id="gtGlow" cx="65%" cy="45%" r="60%">
              <stop offset="0%" stopColor="var(--blue-primary)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--blue-primary)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="140" fill="url(#gtGlow)" />
          <rect
            x="44"
            y="14"
            width="136"
            height="86"
            rx="12"
            fill="url(#gt1)"
            stroke="var(--blue-light)"
            strokeOpacity="0.22"
          />
          <rect
            x="148"
            y="34"
            width="138"
            height="88"
            rx="14"
            fill="url(#gt1)"
            stroke="var(--blue-primary)"
            strokeOpacity="0.38"
          />
          {/* Minimal cursor arrow */}
          <path
            d="M236 88 L236 108 L242 102 L248 112 L251 110 L245 100 L253 100 Z"
            fill="var(--bg-primary)"
            stroke="var(--blue-light)"
            strokeWidth="1.2"
          />
        </svg>
      );

    case "particle-wave":
      return (
        <svg
          viewBox="0 0 320 140"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none select-none ${className}`}
        >
          <defs>
            <radialGradient id="pwGlow" cx="55%" cy="55%" r="60%">
              <stop offset="0%" stopColor="var(--blue-electric)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--blue-electric)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="140" fill="url(#pwGlow)" />
          {Array.from({ length: 18 }).map((_, col) =>
            Array.from({ length: 6 }).map((__, row) => {
              const x = 18 + col * 17;
              const wave = Math.sin(col * 0.42 + row * 0.35) * 20;
              const y = 42 + row * 12 + wave;
              const op = 0.2 + ((col + row) % 5) * 0.14;
              return (
                <circle
                  key={`${col}-${row}`}
                  cx={x}
                  cy={y}
                  r={row === 2 ? 1.8 : 1.25}
                  fill="var(--blue-light)"
                  fillOpacity={op}
                />
              );
            })
          )}
        </svg>
      );

    case "neural-arc":
      return (
        <svg
          viewBox="0 0 260 120"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none select-none ${className}`}
        >
          <defs>
            <linearGradient id="na1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--blue-light)" stopOpacity="0.65" />
              <stop offset="100%" stopColor="var(--blue-electric)" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M40 110 C95 70, 145 20, 250 16"
            stroke="url(#na1)"
            strokeWidth="2"
          />
          <path
            d="M70 118 C125 84, 170 42, 255 38"
            stroke="url(#na1)"
            strokeWidth="1.2"
            strokeOpacity="0.7"
          />
          <circle cx="152" cy="48" r="3.5" fill="var(--blue-light)" fillOpacity="0.85" />
          <circle cx="204" cy="24" r="2.5" fill="var(--blue-primary)" fillOpacity="0.75" />
          <circle cx="108" cy="82" r="2.5" fill="var(--blue-primary)" fillOpacity="0.6" />
        </svg>
      );

    case "audio-rings":
      return (
        <svg
          viewBox="0 0 260 120"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none select-none ${className}`}
        >
          {[32, 52, 74, 98].map((r, i) => (
            <circle
              key={r}
              cx="215"
              cy="60"
              r={r}
              stroke="var(--blue-light)"
              strokeOpacity={0.34 - i * 0.06}
              strokeWidth={i === 0 ? 1.5 : 1}
            />
          ))}
        </svg>
      );

    case "vision-grid":
      return (
        <svg
          viewBox="0 0 260 120"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none select-none ${className}`}
        >
          <rect
            x="128"
            y="16"
            width="110"
            height="72"
            rx="10"
            stroke="var(--blue-primary)"
            strokeOpacity="0.34"
          />
          <rect
            x="152"
            y="34"
            width="92"
            height="64"
            rx="10"
            fill="var(--blue-electric)"
            fillOpacity="0.08"
            stroke="var(--blue-light)"
            strokeOpacity="0.28"
          />
        </svg>
      );

    case "ribbon":
    default:
      return (
        <svg
          viewBox="0 0 420 220"
          fill="none"
          aria-hidden="true"
          className={`pointer-events-none select-none ${className}`}
        >
          <defs>
            <linearGradient id="ribA" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--blue-electric)" stopOpacity="0.05" />
              <stop offset="48%" stopColor="var(--blue-primary)" stopOpacity="0.58" />
              <stop offset="85%" stopColor="var(--blue-light)" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="ribB" x1="0" y1="0.8" x2="1" y2="0.1">
              <stop offset="0%" stopColor="var(--blue-electric)" stopOpacity="0.02" />
              <stop offset="55%" stopColor="var(--blue-electric)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--blue-light)" stopOpacity="0.78" />
            </linearGradient>
            <radialGradient id="ribGlow" cx="68%" cy="55%" r="55%">
              <stop offset="0%" stopColor="var(--blue-electric)" stopOpacity="0.48" />
              <stop offset="100%" stopColor="var(--blue-electric)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="220" fill="url(#ribGlow)" />
          <path
            d="M20 215 C120 190, 195 110, 290 48 C345 12, 390 10, 425 18 L425 96 C365 78, 295 104, 215 162 C165 198, 105 218, 20 215 Z"
            fill="url(#ribA)"
            fillOpacity="0.52"
            stroke="url(#ribA)"
            strokeWidth="1.5"
          />
          <path
            d="M85 220 C175 185, 240 120, 345 92 C382 82, 410 88, 425 96 L425 178 C372 152, 300 156, 225 194 C180 216, 130 222, 85 220 Z"
            fill="url(#ribB)"
            fillOpacity="0.42"
            stroke="url(#ribB)"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}
