"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  AudioWaveform,
  BarChart3,
  BrainCircuit,
  Calendar,
  ChevronDown,
  ChevronRight,
  Code2,
  Layers,
  Menu,
  ScanEye,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SoundToggle } from "./SoundExperienceProvider";
import { SERVICE_DIVISIONS, SITE_CONFIG, SOLUTION_NAV_ITEMS } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

const DIVISION_ICONS = {
  BrainCircuit,
  ScanEye,
  Code2,
  Layers,
  BarChart3,
  AudioWaveform,
};

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Tools", href: "/tools" },
  { label: "Templates", href: "/templates" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"services" | "solutions" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<"services" | "solutions" | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);
  const closeTimeout = useRef<number | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpen = (menu: "services" | "solutions") => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setOpenMenu(menu);
  };

  const handleScheduleClose = () => {
    closeTimeout.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Exact Apple-style full-width translucent frosted global nav (48px) */}
      <header
        ref={navRef}
        className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-black/74 backdrop-blur-xl backdrop-saturate-150"
      >
        <div className="mx-auto flex h-[48px] max-w-[1024px] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            aria-label="NeuraGen Home"
            className="flex items-center focus-visible:rounded-md"
          >
            <BrandLogo variant="desktop" className="hidden sm:inline-flex" />
            <BrandLogo variant="mobile" className="inline-flex sm:hidden" />
          </Link>

          {/* Centered Apple-style 12px Nav Row */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            <div
              className="relative"
              onMouseEnter={() => handleOpen("services")}
              onMouseLeave={handleScheduleClose}
            >
              <Link
                href="/services"
                aria-expanded={openMenu === "services"}
                onFocus={() => handleOpen("services")}
                className={`inline-flex items-center gap-1 py-2 text-[12px] font-normal tracking-[-0.01em] transition-colors ${
                  isActive("/services")
                    ? "text-white"
                    : "text-[#E8E8ED]/80 hover:text-white"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-3 w-3 opacity-70 transition-transform duration-200 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>

            <div
              className="relative"
              onMouseEnter={() => handleOpen("solutions")}
              onMouseLeave={handleScheduleClose}
            >
              <Link
                href="/solutions"
                aria-expanded={openMenu === "solutions"}
                onFocus={() => handleOpen("solutions")}
                className={`inline-flex items-center gap-1 py-2 text-[12px] font-normal tracking-[-0.01em] transition-colors ${
                  isActive("/solutions")
                    ? "text-white"
                    : "text-[#E8E8ED]/80 hover:text-white"
                }`}
              >
                Solutions
                <ChevronDown
                  className={`h-3 w-3 opacity-70 transition-transform duration-200 ${
                    openMenu === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>

            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-2 text-[12px] font-normal tracking-[-0.01em] transition-colors ${
                  isActive(item.href)
                    ? "text-white"
                    : "text-[#E8E8ED]/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <SoundToggle compact />
            </div>

            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_click", { location: "navbar", label: "Get a Quote" })
              }
              className="hidden rounded-full bg-[#F5F5F7] px-3.5 py-1 text-[12px] font-medium text-black transition hover:bg-white lg:inline-flex"
            >
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#F5F5F7] transition hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Apple-style Frosted Full-Width Curtain Dropdowns */}
        <AnimatePresence>
          {openMenu === "services" && (
            <motion.div
              key="dropdown-services"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handleOpen("services")}
              onMouseLeave={handleScheduleClose}
              className="hidden border-b border-white/10 bg-[#161617]/96 backdrop-blur-2xl lg:block"
            >
              <div className="mx-auto max-w-[1024px] px-6 py-8">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#86868B]">
                    Explore NeuraGen Services
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-0.5 text-[12px] font-normal text-[#F5F5F7] hover:underline"
                  >
                    View all 28 services <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-5">
                  {SERVICE_DIVISIONS.map((div) => {
                    const Icon = DIVISION_ICONS[div.iconName];
                    return (
                      <div key={div.id} className="space-y-2">
                        <Link href={div.href} className="group flex items-start gap-2.5">
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1A6] group-hover:text-white" />
                          <div>
                            <div className="text-[13px] font-semibold text-[#F5F5F7] group-hover:text-white">
                              {div.title}
                            </div>
                            <p className="mt-0.5 text-[12px] leading-snug text-[#86868B]">
                              {div.shortDesc}
                            </p>
                          </div>
                        </Link>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 pl-6">
                          {div.featuredLinks.slice(0, 3).map((lnk) => (
                            <Link
                              key={lnk.href}
                              href={lnk.href}
                              className="text-[11.5px] text-[#A1A1A6] hover:text-white"
                            >
                              {lnk.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {openMenu === "solutions" && (
            <motion.div
              key="dropdown-solutions"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handleOpen("solutions")}
              onMouseLeave={handleScheduleClose}
              className="hidden border-b border-white/10 bg-[#161617]/96 backdrop-blur-2xl lg:block"
            >
              <div className="mx-auto max-w-[1024px] px-6 py-8">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[#86868B]">
                    Solutions by Team
                  </span>
                  <div className="flex items-center gap-5">
                    <Link
                      href="/stack"
                      className="text-[12px] text-[#A1A1A6] hover:text-white"
                    >
                      Studio Stack
                    </Link>
                    <Link
                      href="/solutions"
                      className="inline-flex items-center gap-0.5 text-[12px] text-[#F5F5F7] hover:underline"
                    >
                      All solutions <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-5">
                  {SOLUTION_NAV_ITEMS.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      className="group rounded-xl p-2 transition hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center justify-between text-[13px] font-semibold text-[#F5F5F7] group-hover:text-white">
                        {sol.title}
                        <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                      </div>
                      <p className="mt-1 text-[12px] text-[#86868B]">{sol.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Fullscreen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#161617]/98 px-6 pb-12 pt-20 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-md space-y-1">
              <Link
                href="/"
                className="block border-b border-white/10 py-3.5 text-xl font-semibold text-[#F5F5F7]"
              >
                Home
              </Link>

              <div className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((p) => (p === "services" ? null : "services"))
                  }
                  className="flex w-full items-center justify-between py-3.5 text-left text-xl font-semibold text-[#F5F5F7]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#86868B] transition-transform ${
                      mobileAccordion === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "services" && (
                  <div className="space-y-2 pb-4 pl-2">
                    <Link
                      href="/services"
                      className="block py-1 text-sm font-medium text-[#F5F5F7]"
                    >
                      All 28 Services →
                    </Link>
                    {SERVICE_DIVISIONS.map((div) => (
                      <Link
                        key={div.id}
                        href={div.href}
                        className="block py-1.5 text-sm text-[#E8E8ED]"
                      >
                        {div.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block border-b border-white/10 py-3.5 text-xl font-semibold text-[#F5F5F7]"
                >
                  {item.label}
                </Link>
              ))}

              <div className="space-y-3 pt-6">
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-[#A1A1A6]">Sound</span>
                  <SoundToggle />
                </div>
                <a
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/30 py-3 text-sm font-medium text-[#F5F5F7]"
                >
                  <Calendar className="h-4 w-4" /> Book a Discovery Call
                </a>
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F7] py-3 text-sm font-medium text-black"
                >
                  Get a Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
