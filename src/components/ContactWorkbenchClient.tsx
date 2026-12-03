"use client";

import React, { Suspense, useState } from "react";
import { ProjectEstimator } from "./ProjectEstimator";
import { ContactFormClient } from "./ContactFormClient";

export function ContactWorkbenchClient() {
  const [prefill, setPrefill] = useState<{
    service: string;
    budget: string;
    timeline: string;
    brief: string;
    nonce: number;
  } | null>(null);

  return (
    <div className="space-y-8">
      <ProjectEstimator
        onApplyToForm={(data) =>
          setPrefill({
            ...data,
            nonce: Date.now(),
          })
        }
      />

      <Suspense
        fallback={
          <div className="glass-surface h-[520px] animate-pulse rounded-2xl" />
        }
      >
        <ContactFormClient externalPrefill={prefill} />
      </Suspense>
    </div>
  );
}
