import React, { useId } from "react";

interface BrandLogoProps {
  variant?: "desktop" | "mobile" | "footer" | "mark";
  className?: string;
}

export function BrandSymbol({ size = 28 }: { size?: number }) {
  const uid = useId().replace(/:/g, "");
  const ringId = `ng-ring-${uid}`;
  const starId = `ng-star-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="20"
        cy="20"
        r="16.5"
        stroke={`url(#${ringId})`}
        strokeWidth="1.25"
        strokeOpacity="0.55"
      />
      <path
        d="M20 4.5C21.15 14.35 25.65 18.85 35.5 20C25.65 21.15 21.15 25.65 20 35.5C18.85 25.65 14.35 21.15 4.5 20C14.35 18.85 18.85 14.35 20 4.5Z"
        fill={`url(#${starId})`}
      />
      <circle cx="20" cy="20" r="2.2" fill="#000000" />
      <circle cx="20" cy="20" r="1.2" fill="#FFFFFF" />
      <defs>
        <linearGradient
          id={ringId}
          x1="20"
          y1="3"
          x2="20"
          y2="37"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" />
          <stop offset="0.65" stopColor="#A1A1A6" stopOpacity="0.38" />
          <stop offset="1" stopColor="#86868B" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient
          id={starId}
          x1="6"
          y1="6"
          x2="34"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#E5E5EA" />
          <stop offset="1" stopColor="#A1A1A6" />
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

  const symbolSize = variant === "footer" ? 30 : variant === "mobile" ? 26 : 27;
  const textClass =
    variant === "footer"
      ? "text-[16px]"
      : variant === "mobile"
        ? "text-[14px]"
        : "text-[14px] sm:text-[15px]";

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none ${className}`}>
      <BrandSymbol size={symbolSize} />
      <span
        className={`font-display font-semibold tracking-[-0.02em] text-[#F5F5F7] ${textClass}`}
      >
        NeuraGen
      </span>
    </span>
  );
}
