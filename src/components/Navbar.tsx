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
  ChevronDown,
  Code2,
  Layers,
  Menu,
  ScanEye,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ThemeSwitcher } from "./ThemeProvider";
import { SERVICE_DIVISIONS, SOLUTION_NAV_ITEMS } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

const DIVISION_ICONS = {
  BrainCircuit,
  ScanEye,
  Code2,
  Layers,
  BarChart3,
  AudioWaveform,
};

const TOP_LINKS = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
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
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 backdrop-blur-2xl backdrop-saturate-150"
            : "bg-gradient-to-b from-[var(--bg-primary)]/75 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-[60px] max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            aria-label="NeuraGen Home"
            className="relative z-10 flex items-center focus-visible:rounded-md"
          >
            <BrandLogo variant="desktop" className="hidden sm:inline-flex" />
            <BrandLogo variant="mobile" className="inline-flex sm:hidden" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/"
              className={`group relative px-3 py-2 text-[14px] font-medium transition-colors ${
                isActive("/") ? "text-[#F5F7FF]" : "text-[#A0AAC1] hover:text-[#F5F7FF]"
              }`}
            >
              Home
              <span
                className={`absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-[#91AFFF] to-[#C9DBFF] transition-transform duration-300 origin-left ${
                  isActive("/") ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>

            {/* Services Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleOpen("services")}
              onMouseLeave={handleScheduleClose}
            >
              <Link
                href="/services"
                aria-expanded={openMenu === "services"}
                onFocus={() => handleOpen("services")}
                className={`group relative inline-flex items-center gap-1 px-3 py-2 text-[14px] font-medium transition-colors ${
                  isActive("/services")
                    ? "text-[#F5F7FF]"
                    : "text-[#A0AAC1] hover:text-[#F5F7FF]"
                }`}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "services" ? "rotate-180 text-[#91AFFF]" : ""
                  }`}
                />
                <span
                  className={`absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-[#91AFFF] to-[#C9DBFF] transition-transform duration-300 origin-left ${
                    isActive("/services")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            </div>

            {/* Solutions Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleOpen("solutions")}
              onMouseLeave={handleScheduleClose}
            >
              <Link
                href="/solutions"
                aria-expanded={openMenu === "solutions"}
                onFocus={() => handleOpen("solutions")}
                className={`group relative inline-flex items-center gap-1 px-3 py-2 text-[14px] font-medium transition-colors ${
                  isActive("/solutions")
                    ? "text-[#F5F7FF]"
                    : "text-[#A0AAC1] hover:text-[#F5F7FF]"
                }`}
              >
                Solutions
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === "solutions" ? "rotate-180 text-[#91AFFF]" : ""
                  }`}
                />
                <span
                  className={`absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-[#91AFFF] to-[#C9DBFF] transition-transform duration-300 origin-left ${
                    isActive("/solutions")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            </div>

            {TOP_LINKS.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative px-3 py-2 text-[14px] font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-[#F5F7FF]"
                    : "text-[#A0AAC1] hover:text-[#F5F7FF]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 bottom-1 h-px bg-gradient-to-r from-[#91AFFF] to-[#C9DBFF] transition-transform duration-300 origin-left ${
                    isActive(item.href)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA, Theme Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <ThemeSwitcher compact />
            </div>
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_click", { location: "navbar", label: "Get a Quote" })
              }
              className="group hidden items-center gap-1.5 rounded-full bg-[var(--text-white)] px-4 py-1.5 text-[12.5px] font-medium text-[#05091C] transition-all duration-200 hover:opacity-90 lg:inline-flex"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(155,180,255,0.16)] bg-[#0D1530]/80 text-[#F5F7FF] transition hover:border-[#91AFFF]/40 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Dropdowns */}
        <AnimatePresence>
          {openMenu === "services" && (
            <motion.div
              key="dropdown-services"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={() => handleOpen("services")}
              onMouseLeave={handleScheduleClose}
              className="hidden border-y border-[rgba(155,180,255,0.14)] bg-[#070C20]/96 backdrop-blur-2xl lg:block"
            >
              <div className="mx-auto max-w-[1280px] px-8 py-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] text-[#69748E]">
                    Six Multidisciplinary Studio Divisions
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#91AFFF] hover:text-[#C9DBFF]"
                  >
                    View all 28 services <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {SERVICE_DIVISIONS.map((div) => {
                    const Icon = DIVISION_ICONS[div.iconName];
                    return (
                      <div
                        key={div.id}
                        className="rounded-xl border border-[rgba(155,180,255,0.11)] bg-[#0D1530]/60 p-4 transition-colors hover:border-[#91AFFF]/35"
                      >
                        <Link href={div.href} className="group flex items-start gap-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#91AFFF]/25 bg-[#111B38] text-[#91AFFF]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[#F5F7FF] group-hover:text-[#C9DBFF]">
                              {div.title}
                              <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </div>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-[#A0AAC1]">
                              {div.shortDesc}
                            </p>
                          </div>
                        </Link>
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[rgba(155,180,255,0.08)] pt-2.5">
                          {div.featuredLinks.slice(0, 4).map((lnk) => (
                            <Link
                              key={lnk.href}
                              href={lnk.href}
                              className="rounded-md bg-[#080E24] px-2 py-0.5 text-[11.5px] text-[#A0AAC1] transition hover:text-[#F5F7FF]"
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
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={() => handleOpen("solutions")}
              onMouseLeave={handleScheduleClose}
              className="hidden border-y border-[rgba(155,180,255,0.14)] bg-[#070C20]/96 backdrop-blur-2xl lg:block"
            >
              <div className="mx-auto max-w-[1280px] px-8 py-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] text-[#69748E]">
                    Tailored By Organization & Stage
                  </span>
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#91AFFF] hover:text-[#C9DBFF]"
                  >
                    Explore all solutions <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-3.5">
                  {SOLUTION_NAV_ITEMS.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      className="group rounded-xl border border-[rgba(155,180,255,0.11)] bg-[#0D1530]/60 p-4 transition-all hover:border-[#91AFFF]/35 hover:bg-[#111B38]/80"
                    >
                      <div className="flex items-center justify-between text-[14px] font-semibold text-[#F5F7FF] group-hover:text-[#C9DBFF]">
                        {sol.title}
                        <ArrowRight className="h-3.5 w-3.5 text-[#91AFFF] transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#A0AAC1]">
                        {sol.desc}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#05091C]/98 px-6 pb-12 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-lg space-y-2">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 }}
              >
                <Link
                  href="/"
                  className="block rounded-xl border border-[rgba(155,180,255,0.1)] bg-[#0D1530]/50 px-4 py-3.5 text-lg font-medium text-[#F5F7FF]"
                >
                  Home
                </Link>
              </motion.div>

              {/* Services Accordion */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="rounded-xl border border-[rgba(155,180,255,0.1)] bg-[#0D1530]/50"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((p) => (p === "services" ? null : "services"))
                  }
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-lg font-medium text-[#F5F7FF]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#91AFFF] transition-transform ${
                      mobileAccordion === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "services" && (
                  <div className="space-y-2 border-t border-[rgba(155,180,255,0.1)] px-4 py-3">
                    <Link
                      href="/services"
                      className="block py-1 text-sm font-medium text-[#91AFFF]"
                    >
                      All Service Divisions →
                    </Link>
                    {SERVICE_DIVISIONS.map((div) => (
                      <Link
                        key={div.id}
                        href={div.href}
                        className="block rounded-lg bg-[#080E24] px-3 py-2 text-sm text-[#F5F7FF]"
                      >
                        <div className="font-medium">{div.title}</div>
                        <div className="text-xs text-[#A0AAC1]">{div.shortDesc}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Solutions Accordion */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="rounded-xl border border-[rgba(155,180,255,0.1)] bg-[#0D1530]/50"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((p) => (p === "solutions" ? null : "solutions"))
                  }
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-lg font-medium text-[#F5F7FF]"
                >
                  <span>Solutions</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#91AFFF] transition-transform ${
                      mobileAccordion === "solutions" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "solutions" && (
                  <div className="space-y-1.5 border-t border-[rgba(155,180,255,0.1)] px-4 py-3">
                    <Link
                      href="/solutions"
                      className="block py-1 text-sm font-medium text-[#91AFFF]"
                    >
                      All Solutions Overview →
                    </Link>
                    {SOLUTION_NAV_ITEMS.map((sol) => (
                      <Link
                        key={sol.href}
                        href={sol.href}
                        className="block rounded-lg bg-[#080E24] px-3 py-2 text-sm text-[#F5F7FF]"
                      >
                        {sol.title}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>

              {TOP_LINKS.slice(1).map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 + idx * 0.03 }}
                >
                  <Link
                    href={item.href}
                    className="block rounded-xl border border-[rgba(155,180,255,0.1)] bg-[#0D1530]/50 px-4 py-3.5 text-lg font-medium text-[#F5F7FF]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34 }}
                className="space-y-4 pt-4"
              >
                <div className="flex items-center justify-between rounded-xl border border-[rgba(155,180,255,0.1)] bg-[#0D1530]/50 px-4 py-3">
                  <span className="text-sm text-[#A0AAC1]">Color Scheme</span>
                  <ThemeSwitcher />
                </div>
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-primary)] px-6 py-3.5 text-base font-semibold text-[#05091C]"
                >
                  Get a Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
