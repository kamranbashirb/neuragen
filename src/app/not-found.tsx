import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EclipseBackdrop } from "@/components/EclipseBackdrop";
import { HeroContentParallax } from "@/components/MotionPrimitives";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-5 pt-20 text-center">
      <EclipseBackdrop variant="division" />
      <HeroContentParallax className="relative z-10 max-w-xl">
        <span className="font-mono-tech text-[11px] text-[#E5E5EA]">
          ERROR 404
        </span>
        <h1 className="text-section mt-4 text-[#FFFFFF]">
          Page Beyond Orbit
        </h1>
        <p className="mt-4 text-base text-[#A1A1A6]">
          The route you requested could not be found. Explore our core studio
          divisions or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] px-6 py-3 text-sm font-semibold text-black transition hover:bg-white"
          >
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-[rgba(255,255,255,0.25)] bg-[#161617]/70 px-6 py-3 text-sm font-medium text-[#FFFFFF]"
          >
            Explore Services
          </Link>
        </div>
      </HeroContentParallax>
    </section>
  );
}
