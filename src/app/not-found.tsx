import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-5 pt-20 text-center">
      <EclipseBackdrop variant="compact" />
      <div className="relative z-10 max-w-xl">
        <span className="font-mono-tech text-[11px] text-[#C4ABE4]">
          ERROR 404
        </span>
        <h1 className="text-section mt-4 text-[#FFFFFF]">
          Page Beyond Orbit
        </h1>
        <p className="mt-4 text-base text-[#A89DC2]">
          The route you requested could not be found. Explore our core studio
          divisions or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#C4ABE4] px-6 py-3 text-sm font-semibold text-[#030108]"
          >
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-[rgba(196,171,228,0.25)] bg-[#120A27]/70 px-6 py-3 text-sm font-medium text-[#FFFFFF]"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
