import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-5 pt-20 text-center">
      <EclipseBackdrop variant="compact" />
      <div className="relative z-10 max-w-xl">
        <span className="font-mono-tech text-[11px] text-[#91AFFF]">
          ERROR 404
        </span>
        <h1 className="text-section mt-4 text-[#F5F7FF]">
          Page Beyond Orbit
        </h1>
        <p className="mt-4 text-base text-[#A0AAC1]">
          The route you requested could not be found. Explore our core studio
          divisions or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7196FF] to-[#91AFFF] px-6 py-3 text-sm font-semibold text-[#05091C]"
          >
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-[rgba(155,180,255,0.25)] bg-[#0D1530]/70 px-6 py-3 text-sm font-medium text-[#F5F7FF]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
