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
      className="bg-[#F5F5F7] py-16 text-[#1D1D1F]"
    >
      <div className="mx-auto max-w-[1024px] px-5 sm:px-6">
        <Reveal>
          <p className="text-center text-[14px] font-medium tracking-[-0.01em] text-[#6E6E73]">
            {heading}
          </p>
        </Reveal>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TEAM_EXPERIENCE_LOGOS.map((logo, idx) => (
            <motion.div
              key={logo.name}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex h-20 items-center justify-center rounded-2xl bg-white px-5 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-0.5 ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="h-6 w-auto object-contain opacity-85 transition-opacity hover:opacity-100 sm:h-7"
              />
            </motion.div>
          ))}
        </div>

        <p className="mt-4 text-center text-[11.5px] text-[#86868B]">
          Reflects prior individual team experience—independent from NeuraGen studio&apos;s interactive prototypes.
        </p>
      </div>
    </section>
  );
}
