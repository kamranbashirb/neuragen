"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./MotionPrimitives";

const TEAM_EXPERIENCE_LOGOS = [
  { name: "Adobe", src: "/logos/adobe.svg", width: 100, height: 40 },
  { name: "Novo Nordisk", src: "/logos/novo-nordisk.svg", width: 112, height: 44 },
  { name: "TikTok", src: "/logos/tiktok.svg", width: 116, height: 34 },
  { name: "Tech Mahindra", src: "/logos/tech-mahindra.svg", width: 136, height: 36 },
  { name: "Tata Consultancy Services", src: "/logos/tcs.svg", width: 148, height: 38 },
];

export function ClientTrustStrip({
  heading = "Our team has collaborated with people across global organizations.",
}: {
  tone?: "light" | "dark";
  heading?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Prior team collaboration experience"
      className="relative bg-[var(--bg-primary)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
        <Reveal>
          <p className="text-center text-xs font-medium text-[var(--text-secondary)] sm:text-[13px]">
            {heading}
          </p>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TEAM_EXPERIENCE_LOGOS.map((logo, idx) => (
            <motion.div
              key={logo.name}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              className={`group flex h-20 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[#080412]/90 px-5 transition-colors hover:border-[var(--border-hover)] hover:bg-[#110826]/90 ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="h-6 w-auto object-contain opacity-70 brightness-0 invert transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 sm:h-7"
              />
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-center text-[11px] text-[var(--text-muted)]">
          Reflects prior individual team experience—independent from NeuraGen studio&apos;s interactive prototypes.
        </p>
      </div>
    </section>
  );
}
