"use client";

import React, { useEffect, useId, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ClientBrand {
  name: string;
  sector: string;
  src: string;
  width: number;
  height: number;
  imgClass: string;
  accentFrom: string;
  accentTo: string;
  glowBg: string;
  dotColor: string;
}

const CLIENT_LOGOS: ClientBrand[] = [
  {
    name: "Adobe",
    sector: "Creative Software & Digital Media",
    src: "/logos/adobe.svg",
    width: 112,
    height: 46,
    imgClass: "h-8 sm:h-9 w-auto",
    accentFrom: "#CC2229",
    accentTo: "#FF4B55",
    glowBg: "rgba(204, 34, 41, 0.12)",
    dotColor: "#CC2229",
  },
  {
    name: "Novo Nordisk",
    sector: "Global Healthcare & Life Sciences",
    src: "/logos/novo-nordisk.svg",
    width: 126,
    height: 50,
    imgClass: "h-9 sm:h-10 w-auto",
    accentFrom: "#23488E",
    accentTo: "#3B82F6",
    glowBg: "rgba(35, 72, 142, 0.12)",
    dotColor: "#23488E",
  },
  {
    name: "TikTok",
    sector: "Global Short-Form Media & Creators",
    src: "/logos/tiktok.svg",
    width: 132,
    height: 38,
    imgClass: "h-6 sm:h-[26px] w-auto",
    accentFrom: "#00F2EA",
    accentTo: "#FF004F",
    glowBg: "rgba(0, 242, 234, 0.13)",
    dotColor: "#FF004F",
  },
  {
    name: "Tech Mahindra",
    sector: "Connected Systems & IT Engineering",
    src: "/logos/tech-mahindra.svg",
    width: 156,
    height: 40,
    imgClass: "h-6 sm:h-[26px] w-auto",
    accentFrom: "#E51635",
    accentTo: "#4A4A4F",
    glowBg: "rgba(229, 22, 53, 0.11)",
    dotColor: "#E51635",
  },
  {
    name: "Tata Consultancy Services",
    sector: "Enterprise Consulting & Technology",
    src: "/logos/tcs.svg",
    width: 170,
    height: 44,
    imgClass: "h-7 sm:h-[30px] w-auto",
    accentFrom: "#00A9E0",
    accentTo: "#E4007C",
    glowBg: "rgba(0, 169, 224, 0.12)",
    dotColor: "#00A9E0",
  },
];

const RIBBON_ITEMS = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

export function ClientTrustStrip({
  heading = "Trusted by global brands and enterprise teams.",
}: {
  tone?: "light" | "dark";
  heading?: string;
}) {
  const prefersReduced = useReducedMotion();
  const instanceId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });

  useEffect(() => {
    if (prefersReduced || hoveredIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CLIENT_LOGOS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReduced, hoveredIndex]);

  const displayedIndex = hoveredIndex ?? activeIndex;
  const activeBrand = CLIENT_LOGOS[displayedIndex];

  return (
    <section
      aria-label="Client and enterprise partners"
      className="apple-light-section relative overflow-hidden border-y border-black/[0.06] bg-white py-12 sm:py-14"
    >
      {/* Dynamic subtle ambient color bloom reacting to the highlighted company */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(62% 72% at 50% 42%, ${activeBrand.glowBg} 0%, rgba(255,255,255,0) 72%)`,
        }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Subtle architectural dot matrix faded at edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent)]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(29, 29, 31, 0.11) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1060px] px-5 sm:px-8">
        {/* Header & Apple Dynamic Island Spotlight Pill */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-[#F5F5F7] px-3 py-1">
            <span
              className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
              style={{
                backgroundColor: activeBrand.dotColor,
                boxShadow: `0 0 8px ${activeBrand.dotColor}`,
              }}
            />
            <span className="font-mono-tech text-[10px] font-medium text-[#1D1D1F]">
              Global Brand &amp; Enterprise Partners
            </span>
          </div>

          <h2 className="mt-2.5 font-display text-[18px] font-semibold tracking-tight text-[#1D1D1F] sm:text-[22px]">
            {heading}
          </h2>
        </motion.div>

        {/* Interactive Floating 5-Tile Apple Bento Dock */}
        <div
          className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-5"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {CLIENT_LOGOS.map((logo, idx) => {
            const isSpotlighted = displayedIndex === idx;
            const isHovered = hoveredIndex === idx;

            return (
              <motion.div
                key={logo.name}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 26, scale: 0.94, filter: "blur(6px)" }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  idx === 4 ? "col-span-2 sm:col-span-1" : "col-span-1"
                }
              >
                <motion.button
                  type="button"
                  onMouseEnter={() => {
                    setHoveredIndex(idx);
                    setActiveIndex(idx);
                  }}
                  onFocus={() => {
                    setHoveredIndex(idx);
                    setActiveIndex(idx);
                  }}
                  onBlur={() => setHoveredIndex(null)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setPointerPos({
                      x: ((e.clientX - rect.left) / rect.width) * 100,
                      y: ((e.clientY - rect.top) / rect.height) * 100,
                    });
                  }}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${logo.name} — ${logo.sector}`}
                  animate={
                    prefersReduced
                      ? undefined
                      : isSpotlighted
                        ? { y: -6, scale: 1.02 }
                        : {
                            y: [0, -4, 0],
                            scale: 1,
                          }
                  }
                  transition={
                    isSpotlighted
                      ? { type: "spring", stiffness: 320, damping: 24 }
                      : {
                          y: {
                            duration: 4.8 + idx * 0.35,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: idx * 0.45,
                          },
                          scale: { duration: 0.35 },
                        }
                  }
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className={`group relative flex h-[96px] w-full flex-col items-center justify-between overflow-hidden rounded-[18px] border px-3 py-2.5 text-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066CC] ${
                    isSpotlighted
                      ? "border-black/[0.11] bg-white shadow-[0_18px_36px_-18px_rgba(0,0,0,0.16),0_2px_8px_-2px_rgba(0,0,0,0.04)]"
                      : "border-black/[0.05] bg-[#F5F5F7]/90 shadow-[0_6px_18px_-14px_rgba(0,0,0,0.08)] hover:bg-white"
                  }`}
                >
                  {/* Travelling top brand laser hairline using Framer Motion layoutId */}
                  {isSpotlighted && (
                    <motion.span
                      layoutId={`client-spotlight-bar-${instanceId}`}
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-x-5 top-0 h-[2.5px] rounded-b-full"
                      style={{
                        background: `linear-gradient(90deg, ${logo.accentFrom}, ${logo.accentTo})`,
                      }}
                    />
                  )}

                  {/* Cursor proximity spotlight glow inside hovered tile */}
                  {isHovered && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-90 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(150px circle at ${pointerPos.x}% ${pointerPos.y}%, ${logo.glowBg}, transparent 70%)`,
                      }}
                    />
                  )}

                  {/* Specular light sweep when tile becomes active */}
                  {isSpotlighted && !prefersReduced && (
                    <span
                      key={`sheen-${displayedIndex}`}
                      aria-hidden="true"
                      className="logo-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                    />
                  )}

                  {/* Subtle back halo behind crisp colored SVG */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-16 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl transition-opacity duration-500 ${
                      isSpotlighted ? "opacity-90" : "opacity-0"
                    }`}
                    style={{ background: logo.glowBg }}
                  />

                  <div className="relative z-10 flex flex-1 items-center justify-center pt-1">
                    <Image
                      src={logo.src}
                      alt={`${logo.name} logo`}
                      width={logo.width}
                      height={logo.height}
                      className={`${logo.imgClass} object-contain transition-transform duration-500 ${
                        isSpotlighted ? "scale-[1.06]" : "opacity-90"
                      }`}
                    />
                  </div>

                  <span
                    className={`relative z-10 text-[10.5px] font-medium tracking-tight transition-colors duration-300 ${
                      isSpotlighted ? "text-[#1D1D1F]" : "text-[#86868B]"
                    }`}
                  >
                    {logo.name}
                  </span>
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Apple Dynamic Island Spotlight Pill */}
        <div className="mt-5 flex justify-center">
          <div className="inline-flex min-h-[34px] items-center gap-2.5 rounded-full bg-[#1D1D1F] px-4 py-1.5 text-white shadow-[0_12px_24px_-12px_rgba(0,0,0,0.38)]">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500"
              style={{
                backgroundColor: activeBrand.dotColor,
                boxShadow: `0 0 10px ${activeBrand.dotColor}`,
              }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBrand.name}
                initial={prefersReduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-center gap-x-2 text-[11.5px]"
              >
                <span className="font-display font-semibold text-white">
                  {activeBrand.name}
                </span>
                <span className="text-white/35">·</span>
                <span className="text-[#D2D2D7]">{activeBrand.sector}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Continuous Kinetic Brand Ribbon with Soft Side Fades */}
        <div
          aria-hidden="true"
          className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <div className="animate-logo-marquee flex w-max items-center gap-4 py-1.5">
            {RIBBON_ITEMS.map((logo, idx) => (
              <div
                key={`${logo.name}-ribbon-${idx}`}
                className="flex items-center gap-2.5 rounded-full border border-black/[0.06] bg-[#F5F5F7]/85 px-3.5 py-1.5 backdrop-blur-sm transition-colors hover:border-black/[0.14] hover:bg-white"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: logo.dotColor }}
                />
                <Image
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  className="h-3.5 w-auto object-contain"
                />
                <span className="font-mono-tech text-[9.5px] text-[#6E6E73]">
                  {logo.sector.split("&")[0].trim()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
