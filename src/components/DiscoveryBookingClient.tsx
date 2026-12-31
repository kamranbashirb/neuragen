"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Globe,
  Loader2,
  Sparkles,
} from "lucide-react";

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:30 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM",
  "08:00 PM",
];

const SERVICE_OPTIONS = [
  "AI Development",
  "AI Agents",
  "AI Automation",
  "Web Development",
  "SaaS Development",
  "Custom Software",
  "UI/UX Design",
  "Data Annotation",
  "Computer Vision",
  "Business Intelligence",
  "Game Audio",
  "UI/UX Sound Design",
  "Sonic Branding",
  "Other",
];

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  month: string;
  fullLabel: string;
}

function buildUpcomingDays(count = 12): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  // Start from tomorrow so visitors never accidentally book a past slot today
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    // Skip Sunday (0) — keep Mon–Sat
    if (cursor.getDay() !== 0) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, "0");
      const d = String(cursor.getDate()).padStart(2, "0");
      days.push({
        iso: `${y}-${m}-${d}`,
        weekday: cursor.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: d,
        month: cursor.toLocaleDateString("en-US", { month: "short" }),
        fullLabel: cursor.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function parseSlotToDate(isoDate: string, slot: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  const match = slot.match(/^(\d+):(\d+)\s*(AM|PM)$/i);
  let hours = 10;
  let minutes = 0;
  if (match) {
    hours = Number(match[1]);
    minutes = Number(match[2]);
    const period = match[3].toUpperCase();
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
  }
  return new Date(y, m - 1, d, hours, minutes, 0);
}

function formatIcsDate(dt: Date): string {
  return dt
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function downloadIcsInvite(args: {
  title: string;
  description: string;
  start: Date;
  durationMin?: number;
}) {
  const end = new Date(args.start.getTime() + (args.durationMin ?? 20) * 60000);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NeuraGen//Discovery Call//EN",
    "BEGIN:VEVENT",
    `UID:neuragen-${Date.now()}@neuragen.in`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(args.start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${args.title}`,
    `DESCRIPTION:${args.description.replace(/\n/g, "\\n")}`,
    "LOCATION:Google Meet / Remote (link sent via email)",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "neuragen-discovery-call.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function DiscoveryBookingClient() {
  const days = useMemo(() => buildUpcomingDays(12), []);
  const detectedTz = useMemo(() => {
    if (typeof Intl === "undefined") return "UTC";
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    } catch {
      return "UTC";
    }
  }, []);

  const loadedAtRef = useRef<number>(0);
  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);
  const [selectedDay, setSelectedDay] = useState<string>(days[0]?.iso ?? "");
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[1]);
  const [timezone, setTimezone] = useState<string>(detectedTz);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceCategory, setServiceCategory] = useState(SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmation, setConfirmation] = useState<{
    inquiryId: string;
    dateLabel: string;
    slot: string;
    timezone: string;
    fullName: string;
    email: string;
    serviceCategory: string;
    startDate: Date;
  } | null>(null);

  const activeDayObj = days.find((d) => d.iso === selectedDay) ?? days[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const slotSummary = `${activeDayObj.fullLabel} at ${selectedSlot} (${timezone})`;
      const description = [
        `Discovery call booked for ${slotSummary}.`,
        notes.trim() || `Requested 20-minute scoping session regarding ${serviceCategory}.`,
      ].join("\n");

      const fd = new FormData();
      fd.append("fullName", fullName.trim());
      fd.append("email", email.trim());
      fd.append("company", company.trim());
      fd.append("serviceCategory", serviceCategory);
      fd.append("timeline", slotSummary);
      fd.append("budget", "Discovery Call (20 min)");
      fd.append("description", description);
      fd.append("company_fax", "");
      fd.append(
        "form_loaded_at",
        String(loadedAtRef.current > 0 ? Math.min(loadedAtRef.current, Date.now() - 4000) : Date.now() - 4000)
      );

      const res = await fetch("/api/contact", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        inquiryId?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not confirm your booking right now.");
      }

      setConfirmation({
        inquiryId: data.inquiryId || `call_${Date.now()}`,
        dateLabel: activeDayObj.fullLabel,
        slot: selectedSlot,
        timezone,
        fullName: fullName.trim(),
        email: email.trim(),
        serviceCategory,
        startDate: parseSlotToDate(activeDayObj.iso, selectedSlot),
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-[680px] rounded-[28px] border border-white/[0.12] bg-[#111113]/95 p-8 text-center shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15">
          <CheckCircle2 className="h-7 w-7 text-emerald-300" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
          Discovery call requested.
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#A1A1A6]">
          We&apos;ve logged your slot and will send the meeting link to{" "}
          <span className="font-medium text-white">{confirmation.email}</span>.
        </p>

        <div className="mt-6 space-y-2 rounded-2xl border border-white/[0.09] bg-black/50 p-5 text-left text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#86868B]">Reference</span>
            <span className="font-mono text-xs text-[#E5E5EA]">{confirmation.inquiryId}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#86868B]">Date</span>
            <span className="font-medium text-white">{confirmation.dateLabel}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#86868B]">Time</span>
            <span className="font-medium text-white">
              {confirmation.slot} ({confirmation.timezone})
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#86868B]">Topic</span>
            <span className="text-[#E5E5EA]">{confirmation.serviceCategory}</span>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              downloadIcsInvite({
                title: `NeuraGen Discovery Call — ${confirmation.serviceCategory}`,
                description: `20-minute scoping session with NeuraGen.\nRef: ${confirmation.inquiryId}\nTopic: ${confirmation.serviceCategory}`,
                start: confirmation.startDate,
                durationMin: 20,
              })
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white"
          >
            <Download className="h-4 w-4" />
            Add to Calendar (.ics)
          </button>
          <a
            href={`mailto:hello@neuragen.in?subject=${encodeURIComponent(`Discovery Call — ${confirmation.serviceCategory} (${confirmation.inquiryId})`)}&body=${encodeURIComponent(`Hi NeuraGen,\n\nI just requested a 20-minute discovery call:\n- Name: ${confirmation.fullName}\n- Email: ${confirmation.email}\n- Date: ${confirmation.dateLabel}\n- Time: ${confirmation.slot} (${confirmation.timezone})\n- Topic: ${confirmation.serviceCategory}\n- Ref: ${confirmation.inquiryId}\n`)}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-5 py-2.5 text-sm font-medium text-[#E5E5EA] transition hover:border-white/40 hover:text-white"
          >
            Send Copy via Email
          </a>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-5 py-2.5 text-sm font-medium text-[#E5E5EA] transition hover:border-white/40 hover:text-white"
          >
            Book Another Slot
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-[#A1A1A6] transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto grid max-w-[1040px] gap-6 rounded-[28px] border border-white/[0.12] bg-[#111113]/92 p-6 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-8 lg:grid-cols-12"
    >
      {/* Left: Date & Time Picker */}
      <div className="space-y-6 lg:col-span-7">
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A1A1A6]">
              <Calendar className="h-3.5 w-3.5 text-[#F5F5F7]" />
              1. Pick a Date
            </label>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[#86868B]">
              <Globe className="h-3.5 w-3.5" />
              {timezone}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {days.map((d) => {
              const active = d.iso === selectedDay;
              return (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => setSelectedDay(d.iso)}
                  className={`flex flex-col items-center rounded-2xl border px-2 py-3 text-center transition ${
                    active
                      ? "border-white bg-[#F5F5F7] text-black shadow-md"
                      : "border-white/[0.1] bg-black/50 text-[#D1D5DB] hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span
                    className={`text-[10.5px] font-medium uppercase tracking-wider ${
                      active ? "text-black/65" : "text-[#86868B]"
                    }`}
                  >
                    {d.weekday}
                  </span>
                  <span className="mt-0.5 font-display text-lg font-semibold leading-tight">
                    {d.dayNum}
                  </span>
                  <span
                    className={`text-[10.5px] ${
                      active ? "text-black/70" : "text-[#86868B]"
                    }`}
                  >
                    {d.month}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A1A1A6]">
            <Clock className="h-3.5 w-3.5 text-[#F5F5F7]" />
            2. Pick a Time (20 min)
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIME_SLOTS.map((slot) => {
              const active = slot === selectedSlot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-full border px-3 py-2.5 text-[12.5px] font-medium transition ${
                    active
                      ? "border-white bg-[#F5F5F7] text-black"
                      : "border-white/[0.1] bg-black/50 text-[#D1D5DB] hover:border-white/30 hover:text-white"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-black/45 px-4 py-3 text-[12px] text-[#A1A1A6]">
          <span className="font-medium text-[#F5F5F7]">Selected:</span>{" "}
          {activeDayObj.fullLabel} · <span className="text-white">{selectedSlot}</span>
          <div className="mt-2 flex items-center gap-2">
            <label htmlFor="booking-tz" className="text-[11px] text-[#86868B]">
              Timezone:
            </label>
            <input
              id="booking-tz"
              type="text"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full max-w-[240px] rounded-lg border border-white/[0.1] bg-black/60 px-2 py-1 text-[11.5px] text-white focus:border-white/35 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Right: Your Details */}
      <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
        <div className="space-y-3.5">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A1A1A6]">
            <Sparkles className="h-3.5 w-3.5 text-[#F5F5F7]" />
            3. Your Details
          </p>

          <div>
            <label htmlFor="book-name" className="mb-1 block text-xs text-[#A1A1A6]">
              Full Name *
            </label>
            <input
              id="book-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full rounded-xl border border-white/[0.12] bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E6E73] focus:border-white/40 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="book-email" className="mb-1 block text-xs text-[#A1A1A6]">
              Email Address *
            </label>
            <input
              id="book-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="w-full rounded-xl border border-white/[0.12] bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E6E73] focus:border-white/40 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="book-company" className="mb-1 block text-xs text-[#A1A1A6]">
                Company (optional)
              </label>
              <input
                id="book-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Studio Co."
                className="w-full rounded-xl border border-white/[0.12] bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E6E73] focus:border-white/40 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="book-service" className="mb-1 block text-xs text-[#A1A1A6]">
                Topic
              </label>
              <select
                id="book-service"
                value={serviceCategory}
                onChange={(e) => setServiceCategory(e.target.value)}
                className="w-full rounded-xl border border-white/[0.12] bg-black/60 px-3 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="book-notes" className="mb-1 block text-xs text-[#A1A1A6]">
              What would you like to discuss?
            </label>
            <textarea
              id="book-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Briefly share your idea, website, AI agent, or timeline..."
              className="w-full resize-none rounded-xl border border-white/[0.12] bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E6E73] focus:border-white/40 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          {errorMsg && (
            <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              {errorMsg}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-3 text-sm font-semibold text-black transition hover:bg-white disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Booking your slot...
              </>
            ) : (
              <>
                <Calendar className="h-4 w-4" />
                Confirm Discovery Call
              </>
            )}
          </button>
          <p className="text-center text-[11px] text-[#86868B]">
            100% free 20-minute call · remote worldwide · instant .ics invite
          </p>
        </div>
      </div>
    </form>
  );
}
