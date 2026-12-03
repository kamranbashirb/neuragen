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
  Code2,
  Layers,
  Menu,
  ScanEye,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ThemeSwitcher } from "./ThemeProvider";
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

const COMPACT_TOP_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Tools", href: "/tools" },
  { label: "About", href: "/about" },
];

const MOBILE_LINKS = [
  { label: "Work & Demos", href: "/work" },
  { label: "Free Tools", href: "/tools" },
  { label: "BI Templates", href: "/templates" },
  { label: "Studio Stack", href: "/stack" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "solutions" | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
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
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-2xl"
            : "bg-gradient-to-b from-[var(--bg-primary)]/75 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
          {/* Mobile Left Logo */}
          <Link
            href="/"
            aria-label="NeuraGen Home"
            className="relative z-10 flex items-center focus-visible:rounded-md lg:hidden"
          >
            <BrandLogo variant="mobile" />
          </Link>

          <div className="hidden w-32 xl:block" aria-hidden="true" />

          {/* Unified Centered Capsule Bar matching Hero Reference */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-1.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl lg:flex"
          >
            <Link
              href="/"
              aria-label="NeuraGen Home"
              className="flex items-center pr-1 focus-visible:rounded-md"
            >
              <BrandLogo variant="desktop" />
            </Link>

            <span className="h-4 w-px bg-[var(--border-subtle)]" aria-hidden="true" />

            <div
              className="flex items-center gap-0.5"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => {
                  handleOpen("services");
                  setHoveredNav("/services");
                }}
                onMouseLeave={handleScheduleClose}
              >
                {(hoveredNav === "/services" || (!hoveredNav && isActive("/services"))) && (
                  <motion.span
                    layoutId="nav-capsule-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--surface-elevated)]"
                  />
                )}
                <Link
                  href="/services"
                  aria-expanded={openMenu === "services"}
                  onFocus={() => handleOpen("services")}
                  className={`relative z-10 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive("/services") || hoveredNav === "/services"
                      ? "text-white"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  Services
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      openMenu === "services" ? "rotate-180 text-[var(--blue-primary)]" : ""
                    }`}
                  />
                </Link>
              </div>

              {/* Solutions Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => {
                  handleOpen("solutions");
                  setHoveredNav("/solutions");
                }}
                onMouseLeave={handleScheduleClose}
              >
                {(hoveredNav === "/solutions" || (!hoveredNav && isActive("/solutions"))) && (
                  <motion.span
                    layoutId="nav-capsule-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--surface-elevated)]"
                  />
                )}
                <Link
                  href="/solutions"
                  aria-expanded={openMenu === "solutions"}
                  onFocus={() => handleOpen("solutions")}
                  className={`relative z-10 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive("/solutions") || hoveredNav === "/solutions"
                      ? "text-white"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  Solutions
                  <ChevronDown
                    className={`h-3 w-3 transition-transform duration-200 ${
                      openMenu === "solutions" ? "rotate-180 text-[var(--blue-primary)]" : ""
                    }`}
                  />
                </Link>
              </div>

              {COMPACT_TOP_LINKS.map((item) => {
                const active = hoveredNav === item.href || (!hoveredNav && isActive(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.href)}
                    className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                      active ? "text-white" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-capsule-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--surface-elevated)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_click", { location: "navbar", label: "Get a Quote" })
              }
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hover)] bg-[#26164A]/70 px-4 py-1.5 text-[12.5px] font-medium text-white transition hover:bg-[#331F62]"
            >
              <span>Get a Quote</span>
            </Link>
          </nav>

          {/* Subtle Right Sound & Theme Controls */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 md:flex">
              <SoundToggle compact />
              <ThemeSwitcher compact />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/80 text-[var(--text-white)] transition hover:border-[var(--border-hover)] lg:hidden"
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
              className="hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/96 backdrop-blur-2xl lg:block"
            >
              <div className="mx-auto max-w-[1200px] px-8 py-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    Six Studio Disciplines
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--blue-primary)] hover:text-white"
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
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/60 p-4 transition-colors hover:border-[var(--border-hover)]"
                      >
                        <Link href={div.href} className="group flex items-start gap-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--blue-primary)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <div className="flex items-center gap-1.5 text-[14px] font-semibold text-white group-hover:text-[var(--blue-primary)]">
                              {div.title}
                              <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </div>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                              {div.shortDesc}
                            </p>
                          </div>
                        </Link>
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                          {div.featuredLinks.slice(0, 4).map((lnk) => (
                            <Link
                              key={lnk.href}
                              href={lnk.href}
                              className="rounded-md bg-[var(--bg-primary)] px-2 py-0.5 text-[11.5px] text-[var(--text-secondary)] transition hover:text-white"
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
              className="hidden border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/96 backdrop-blur-2xl lg:block"
            >
              <div className="mx-auto max-w-[1200px] px-8 py-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    Tailored By Team &amp; Stage
                  </span>
                  <div className="flex items-center gap-4">
                    <Link
                      href="/templates"
                      className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-white"
                    >
                      BI Templates
                    </Link>
                    <Link
                      href="/solutions"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--blue-primary)] hover:text-white"
                    >
                      All solutions <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3.5">
                  {SOLUTION_NAV_ITEMS.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/60 p-4 transition-all hover:border-[var(--border-hover)] hover:bg-[var(--surface-elevated)]/80"
                    >
                      <div className="flex items-center justify-between text-[14px] font-semibold text-white group-hover:text-[var(--blue-primary)]">
                        {sol.title}
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--blue-primary)] transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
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
            className="fixed inset-0 z-40 overflow-y-auto bg-[var(--bg-primary)]/98 px-6 pb-12 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-lg space-y-2">
              <Link
                href="/"
                className="block rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-3.5 text-lg font-medium text-white"
              >
                Home
              </Link>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/55">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion((p) => (p === "services" ? null : "services"))
                  }
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left text-lg font-medium text-white"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[var(--blue-primary)] transition-transform ${
                      mobileAccordion === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "services" && (
                  <div className="space-y-2 border-t border-[var(--border-subtle)] px-4 py-3">
                    <Link
                      href="/services"
                      className="block py-1 text-sm font-medium text-[var(--blue-primary)]"
                    >
                      All Service Divisions →
                    </Link>
                    {SERVICE_DIVISIONS.map((div) => (
                      <Link
                        key={div.id}
                        href={div.href}
                        className="block rounded-lg bg-[var(--bg-primary)] px-3 py-2 text-sm text-white"
                      >
                        <div className="font-medium">{div.title}</div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {div.shortDesc}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {MOBILE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-3.5 text-lg font-medium text-white"
                >
                  {item.label}
                </Link>
              ))}

              <div className="space-y-3 pt-4">
                <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-3">
                  <span className="text-sm text-[var(--text-secondary)]">Theme</span>
                  <ThemeSwitcher />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]/55 px-4 py-3">
                  <span className="text-sm text-[var(--text-secondary)]">Sound</span>
                  <SoundToggle />
                </div>
                <a
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-hover)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-white"
                >
                  <Calendar className="h-4 w-4 text-[var(--blue-primary)]" /> Book a Discovery Call
                </a>
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-[#030108]"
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
