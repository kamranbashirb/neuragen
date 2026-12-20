"use client";

import React from "react";
import Link from "next/link";
import { SERVICE_DIVISIONS, SITE_CONFIG, SOLUTION_NAV_ITEMS } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    /* Authentic Apple.com #F5F5F7 light-gray multi-column directory footer */
    <footer className="border-t border-[#D2D2D7] bg-[#F5F5F7] text-[#424245]">
      <div className="mx-auto max-w-[1024px] px-5 py-10 sm:px-6">
        {/* Apple-style subtle top transparency & studio footnote */}
        <div className="border-b border-[#D2D2D7] pb-6 text-[12px] leading-relaxed text-[#6E6E73]">
          <p>
            1. Interactive playgrounds across Helios, VisionGuard, Meridian, and
            Echoes of Eclipse run on clearly labeled sample data and browser-synthesized audio.
          </p>
          <p className="mt-1.5">
            2. {SITE_CONFIG.operatingModel} Reach us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#1D1D1F] underline hover:text-black"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            or{" "}
            <a
              href={SITE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1D1D1F] underline hover:text-black"
            >
              schedule a discovery call
            </a>
            .
          </p>
        </div>

        {/* Apple-style 4-column directory */}
        <div className="grid grid-cols-2 gap-8 py-8 text-[12px] sm:grid-cols-4">
          <div>
            <h3 className="font-semibold text-[#1D1D1F]">Services</h3>
            <ul className="mt-3 space-y-2">
              {SERVICE_DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link href={div.href} className="hover:text-[#1D1D1F] hover:underline">
                    {div.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-medium text-[#1D1D1F] hover:underline">
                  All 28 Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1D1D1F]">Solutions</h3>
            <ul className="mt-3 space-y-2">
              {SOLUTION_NAV_ITEMS.map((sol) => (
                <li key={sol.href}>
                  <Link href={sol.href} className="hover:text-[#1D1D1F] hover:underline">
                    {sol.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/industries" className="hover:text-[#1D1D1F] hover:underline">
                  Industries
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1D1D1F]">Tools &amp; Templates</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/work" className="hover:text-[#1D1D1F] hover:underline">
                  Interactive Demos
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-[#1D1D1F] hover:underline">
                  Free AI &amp; Audio Tools
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-[#1D1D1F] hover:underline">
                  BI Dashboard Templates
                </Link>
              </li>
              <li>
                <Link href="/contact#estimator" className="hover:text-[#1D1D1F] hover:underline">
                  Project Estimator
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#1D1D1F] hover:underline">
                  Insights &amp; Checklists
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#1D1D1F]">NeuraGen Studio</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/about" className="hover:text-[#1D1D1F] hover:underline">
                  About NeuraGen
                </Link>
              </li>
              <li>
                <Link href="/stack" className="hover:text-[#1D1D1F] hover:underline">
                  Studio Stack
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1D1D1F] hover:underline">
                  Get a Quote
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1D1D1F] hover:underline"
                >
                  Book a Call
                </a>
              </li>
              {SITE_CONFIG.social.map((soc) => (
                <li key={soc.label}>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1D1D1F] hover:underline"
                  >
                    {soc.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#D2D2D7] pt-5 text-[12px] text-[#6E6E73] sm:flex-row sm:items-center">
          <p>Copyright © {currentYear} NeuraGen. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#1D1D1F] hover:underline">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[#D2D2D7]">|</span>
            <Link href="/terms-and-conditions" className="hover:text-[#1D1D1F] hover:underline">
              Terms of Use
            </Link>
            <span aria-hidden="true" className="text-[#D2D2D7]">|</span>
            <span>India · Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
