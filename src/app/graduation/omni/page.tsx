import type { Metadata } from "next";
import { ArrowLeft, Lock, Wrench } from "lucide-react";
import { TLink } from "@/components/layout/PageTransition";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "OMNI · Under Construction",
  description:
    "OMNI — Phantoms' upcoming open-source sim2real desktop biped robot is currently under construction.",
};

export default function OmniPage() {
  return (
    <>
      <main className="ink relative isolate flex min-h-[78vh] items-center overflow-hidden border-b border-line pb-20 pt-32">
        <div aria-hidden className="page-hero-field pointer-events-none absolute inset-0 -z-10 opacity-70" />
        <div className="wrap">
          <div className="mx-auto max-w-2xl rounded-[var(--r-lg)] border border-white/15 bg-[#0b0b0f] p-8 text-center sm:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-red/50 bg-red/15 px-3.5 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.2em] text-white">
              <Lock size={12} className="text-red" />
              <span>Under Construction</span>
            </div>

            <h1 className="font-display tight mt-7 text-[clamp(3.8rem,10vw,7.5rem)] font-extrabold tracking-[-0.065em] text-white">
              OMNI<span className="text-red">.</span>
            </h1>

            <p className="ar mt-4 text-xl font-bold text-white/90 sm:text-2xl">
              تحت الإنشاء — قريباً
            </p>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
              We&apos;re currently building OMNI — our compact open-source sim2real biped robot. The interactive showcase and full engineering case study will unlock once the build is ready.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-white/70">
              <Wrench size={13} className="text-red" />
              <span>Graduation 02 · Open-Source Biped Robotics</span>
            </div>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <TLink href="/graduation" className="btn btn-red">
                <span>Back to Graduation Projects</span>
                <span className="btn-icon">
                  <ArrowLeft size={16} />
                </span>
              </TLink>
              <TLink href="/graduation/rafiq" className="btn btn-ghost">
                <span>Explore RAFIQ (Live)</span>
              </TLink>
            </div>
          </div>
        </div>
      </main>
      <CTA />
    </>
  );
}
