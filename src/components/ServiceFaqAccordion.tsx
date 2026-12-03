"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ServiceFAQ } from "@/data/service-types";

export function ServiceFaqAccordion({ faqs }: { faqs: ServiceFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-[rgba(196,171,228,0.14)] bg-[#0B061B]/85"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-[#120A27]/60"
            >
              <span className="font-display text-[16px] font-medium text-[#FFFFFF]">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#C4ABE4] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[rgba(196,171,228,0.1)] px-6 py-4 text-[15px] leading-relaxed text-[#A89DC2]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
