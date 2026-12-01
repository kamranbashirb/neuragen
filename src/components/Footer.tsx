"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SERVICE_DIVISIONS, SITE_CONFIG, SOLUTION_NAV_ITEMS } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[rgba(155,180,255,0.13)] bg-[#040717] text-[#A0AAC1]">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="footer" />
            </Link>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#A0AAC1]">
              {SITE_CONFIG.tagline} An independent technology, AI, data,
              software engineering, analytics, and interactive audio studio.
            </p>
            <div className="mt-6 space-y-2 text-[14px]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-[#C9DBFF] transition hover:text-[#F5F7FF]"
              >
                <Mail className="h-4 w-4 text-[#91AFFF]" />
                {SITE_CONFIG.email}
              </a>
              <div className="flex items-center gap-2 text-[13px] text-[#A0AAC1]">
                <Globe className="h-3.5 w-3.5 text-[#91AFFF]" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {SITE_CONFIG.social.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[rgba(155,180,255,0.16)] bg-[#0D1530]/70 px-3 py-1 text-[12.5px] text-[#C9DBFF] transition hover:border-[#91AFFF]/50 hover:text-[#F5F7FF]"
                  >
                    {soc.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#91AFFF]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Services Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] text-[#69748E]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {SERVICE_DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link
                    href={div.href}
                    className="transition hover:text-[#F5F7FF]"
                  >
                    {div.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="text-[13px] font-medium text-[#91AFFF] hover:text-[#C9DBFF]"
                >
                  All 28 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-[11px] text-[#69748E]">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {SOLUTION_NAV_ITEMS.map((sol) => (
                <li key={sol.href}>
                  <Link
                    href={sol.href}
                    className="transition hover:text-[#F5F7FF]"
                  >
                    {sol.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-[11px] text-[#69748E]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/about" className="transition hover:text-[#F5F7FF]">
                  About NeuraGen
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="transition hover:text-[#F5F7FF]"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/work" className="transition hover:text-[#F5F7FF]">
                  Work & Demos
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="transition hover:text-[#F5F7FF]"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-[#F5F7FF]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[rgba(155,180,255,0.1)] pt-7 text-[13px] text-[#69748E] sm:flex-row sm:items-center">
          <p>© {currentYear} NeuraGen. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition hover:text-[#C9DBFF]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition hover:text-[#C9DBFF]"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
