import React from "react";

interface BrandLogoProps {
  variant?: "desktop" | "mobile" | "footer" | "mark";
  className?: string;
}

export function BrandSymbol({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_0_12px_rgba(145,175,255,0.45)]"
    >
      <circle
        cx="20"
        cy="20"
        r="16.5"
        stroke="url(#ng-ring)"
        strokeWidth="1.25"
        strokeOpacity="0.65"
      />
      <path
        d="M20 4.5C21.15 14.35 25.65 18.85 35.5 20C25.65 21.15 21.15 25.65 20 35.5C18.85 25.65 14.35 21.15 4.5 20C14.35 18.85 18.85 14.35 20 4.5Z"
        fill="url(#ng-star)"
      />
      <circle cx="20" cy="20" r="2.2" fill="#05091C" />
      <circle cx="20" cy="20" r="1.2" fill="#F5F7FF" />
      <defs>
        <linearGradient
          id="ng-ring"
          x1="20"
          y1="3"
          x2="20"
          y2="37"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#C9DBFF" />
          <stop offset="0.65" stopColor="#7196FF" stopOpacity="0.3" />
          <stop offset="1" stopColor="#7196FF" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient
          id="ng-star"
          x1="6"
          y1="6"
          x2="34"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F5F7FF" />
          <stop offset="0.6" stopColor="#C9DBFF" />
          <stop offset="1" stopColor="#7196FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BrandLogo({
  variant = "desktop",
  className = "",
}: BrandLogoProps) {
  if (variant === "mark") {
    return <BrandSymbol size={34} />;
  }

  const symbolSize = variant === "footer" ? 30 : variant === "mobile" ? 26 : 28;
  const textClass =
    variant === "footer"
      ? "text-[16px] tracking-[0.26em]"
      : variant === "mobile"
        ? "text-[14px] tracking-[0.22em]"
        : "text-[15px] tracking-[0.24em]";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <BrandSymbol size={symbolSize} />
      <span
        className={`font-display font-semibold text-[#F5F7FF] uppercase ${textClass}`}
        style={{
          textShadow: "0 0 18px rgba(145, 175, 255, 0.25)",
        }}
      >
        NEURAGEN
      </span>
    </span>
  );
}
