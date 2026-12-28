"use client";

import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PhantomMark } from "@/components/ui/PhantomMark";

const CAPABILITIES = [
  "Software",
  "Hardware",
  "AI",
  "Web & Apps",
  "Systems",
  "Security",
  "Tools",
];

export function HomePoint() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const pinEl = stage.current;
      if (!el || !pinEl) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const q = gsap.utils.selector(pinEl);

          // Initial dramatic theatrical frame (Phase 1)
          gsap.set(q("[data-top-head]"), {
            scale: 1,
            y: 0,
            x: 0,
            transformOrigin: "left top",
          });
          gsap.set(q("[data-bot-head]"), {
            scale: 1,
            yPercent: 55,
            opacity: 0.4,
            transformOrigin: "right bottom",
          });
          gsap.set(q("[data-slit]"), {
            clipPath: "inset(0% 50% 0% 50%)",
            scale: 0.92,
            opacity: 0,
          });
          gsap.set(q("[data-eclipse]"), { scale: 0.52, opacity: 0 });
          gsap.set(q("[data-eclipse-bloom]"), { scale: 0.55, opacity: 0 });
          gsap.set(q("[data-mark-wrap]"), { scale: 0.86, y: 26 });
          gsap.set(q("[data-left-col]"), { x: -44, opacity: 0 });
          gsap.set(q("[data-right-col]"), { x: 44, opacity: 0 });
          gsap.set(q("[data-caps]"), { y: 18, opacity: 0 });
          gsap.set(q("[data-next-cue]"), { y: 20, opacity: 0 });

          // Phantom Mark inner layer choreography
          const plume = q("[data-layer='ribbon-plume']");
          const mid = q("[data-layer='ribbon-mid']");
          const low = q("[data-layer='ribbon-low']");
          const eyes = q("[data-eye]");
          if (plume.length) gsap.set(plume, { x: -36, opacity: 0.25 });
          if (mid.length) gsap.set(mid, { x: -48, opacity: 0.25 });
          if (low.length) gsap.set(low, { x: -36, opacity: 0.25 });
          if (eyes.length) gsap.set(eyes, { scaleY: 0.15, transformOrigin: "50% 50%" });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: "top top",
              end: "+=280%",
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
            },
          });

          // ── PHASE 1 (0 → 0.24): Bottom-right headline rises into frame ──
          tl.to(
            q("[data-bot-head]"),
            { yPercent: 0, opacity: 1, duration: 0.22, ease: "power2.out" },
            0,
          );

          // ── PHASE 2 (0.18 → 0.54): Headlines scale down to corners & center shutter slit peels open ──
          tl.to(
            q("[data-top-head]"),
            { scale: 0.54, y: -6, duration: 0.34, ease: "power2.inOut" },
            0.18,
          )
            .to(
              q("[data-bot-head]"),
              { scale: 0.54, y: 8, duration: 0.34, ease: "power2.inOut" },
              0.18,
            )
            .to(
              q("[data-slit]"),
              {
                clipPath: "inset(0% 39% 0% 39%)",
                opacity: 1,
                scale: 0.96,
                duration: 0.18,
                ease: "power2.out",
              },
              0.2,
            )
            .to(
              q("[data-slit]"),
              {
                clipPath: "inset(-24% -24% -24% -24%)",
                scale: 1,
                duration: 0.26,
                ease: "power3.inOut",
              },
              0.36,
            )
            .to(
              q("[data-mark-wrap]"),
              { scale: 1, y: 0, duration: 0.32, ease: "power2.out" },
              0.26,
            );

          // Assemble Phantom Mark ribbons & awaken eyes during center reveal
          if (plume.length) tl.to(plume, { x: 0, opacity: 1, duration: 0.24, ease: "power2.out" }, 0.34);
          if (mid.length) tl.to(mid, { x: 0, opacity: 1, duration: 0.24, ease: "power2.out" }, 0.37);
          if (low.length) tl.to(low, { x: 0, opacity: 1, duration: 0.24, ease: "power2.out" }, 0.4);
          if (eyes.length) tl.to(eyes, { scaleY: 1, duration: 0.18, ease: "back.out(2)" }, 0.44);

          // ── PHASE 3 (0.48 → 0.78): Crimson Eclipse blooms + Waza (System) & Takumi (Experience) glide in ──
          tl.to(
            q("[data-eclipse]"),
            { scale: 1, opacity: 1, duration: 0.28, ease: "power2.out" },
            0.46,
          )
            .to(
              q("[data-eclipse-bloom]"),
              { scale: 1, opacity: 1, duration: 0.32, ease: "power2.out" },
              0.46,
            )
            .to(
              q("[data-left-col]"),
              { x: 0, opacity: 1, duration: 0.24, ease: "power3.out" },
              0.52,
            )
            .to(
              q("[data-right-col]"),
              { x: 0, opacity: 1, duration: 0.24, ease: "power3.out" },
              0.56,
            )
            .to(
              q("[data-caps]"),
              { y: 0, opacity: 1, duration: 0.2, ease: "power2.out" },
              0.62,
            );

          // ── PHASE 4 (0.82 → 1.0): Editorial text quietly recedes, Crimson Eclipse & Mark remain + Next Team cue ──
          tl.to(
            q("[data-top-head], [data-bot-head], [data-left-col], [data-right-col], [data-caps]"),
            { opacity: 0.08, duration: 0.18, ease: "power2.inOut" },
            0.82,
          )
            .to(
              q("[data-mark-wrap]"),
              { scale: 1.07, duration: 0.18, ease: "power2.out" },
              0.82,
            )
            .to(
              q("[data-eclipse]"),
              { scale: 1.08, opacity: 0.88, duration: 0.18, ease: "power2.out" },
              0.82,
            )
            .to(
              q("[data-eclipse-bloom]"),
              { scale: 1.12, opacity: 0.92, duration: 0.18, ease: "power2.out" },
              0.82,
            )
            .to(
              q("[data-next-cue]"),
              { y: 0, opacity: 1, duration: 0.16, ease: "power2.out" },
              0.85,
            );

          // Continuous scrub progress bar along top edge of stage
          tl.fromTo(
            q("[data-seq-progress]"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: "none" },
            0,
          );
        },
      );

      // Mobile / reduced-motion gentle reveals without pinning
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const q = gsap.utils.selector(pinEl);
          gsap.fromTo(
            q("[data-mobile-in]"),
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: "expo.out",
              scrollTrigger: { trigger: pinEl, start: "top 82%", once: true },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="the-point"
      data-section="The point"
      className="relative bg-[#050505] text-[#F4F4F6]"
    >
      <div
        ref={stage}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] px-5 py-20 sm:px-10 lg:h-[100svh] lg:px-14 lg:py-12"
      >
        {/* Subtle top scrub progress hairline (desktop sequence) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 hidden h-[2px] bg-white/8 lg:block"
        >
          <div
            data-seq-progress
            className="h-full origin-left bg-red"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* Pure atmospheric crimson wash (NO dots — dots are Hero-only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(56% 52% at 50% 50%, rgba(225,13,13,0.12) 0%, rgba(122,6,6,0.04) 45%, transparent 74%)",
          }}
        />

        {/* ── TOP ROW: Eyebrow + Giant Top-Left Statement ── */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] pt-6 lg:pt-12">
          <div data-mobile-in className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-red shadow-[0_0_12px_rgba(225,13,13,0.9)]" />
            <span className="mono text-[0.68rem] uppercase tracking-[0.22em] text-[#8B8B93]">
              02 — The point
            </span>
          </div>

          <div
            data-top-head
            data-mobile-in
            className="mt-4 will-change-transform lg:mt-5"
          >
            <h2 className="font-display text-[clamp(2.5rem,7.2vw,6.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[#F4F4F6] motion-reduce:lg:text-[clamp(2.2rem,3.8vw,3.5rem)]">
              <span className="block">We engineer</span>
              <span className="block">
                the <span className="slant text-red">whole stack</span>
              </span>
            </h2>
          </div>
        </div>

        {/* ── CENTER STAGE: Shutter-Revealed Crimson Eclipse + Monumental Phantom Mark + Flank Columns ── */}
        <div className="relative z-10 mx-auto my-10 grid w-full max-w-[1440px] items-center gap-10 lg:pointer-events-none lg:absolute lg:inset-0 lg:my-0 lg:grid-cols-12 lg:px-14">
          {/* Left Flank — 01 The System */}
          <div
            data-left-col
            data-mobile-in
            className="pointer-events-auto lg:col-span-4 lg:mt-16"
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-extrabold tracking-[-0.04em] text-red">
                01
              </span>
              <span className="mono text-[0.66rem] uppercase tracking-[0.24em] text-[#8B8B93]">
                Architecture &amp; Security
              </span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-3xl">
              The System
            </h3>
            <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-[#a8a8b2]">
              Software, APIs, databases, AI pipelines, embedded hardware, and security boundaries
              engineered as one system — typed end to end, audited for real traffic, and built to
              keep working long after launch.
            </p>
          </div>

          {/* Centerpiece — Vertical Shutter Slit + Crimson Eclipse Orb + 8-Layer Phantom Mark */}
          <div className="relative flex items-center justify-center lg:col-span-4">
            {/* Unclipped ambient crimson eclipse bloom behind the shutter */}
            <div
              data-eclipse-bloom
              aria-hidden="true"
              className="pointer-events-none absolute h-[clamp(26rem,50vw,40rem)] w-[clamp(26rem,50vw,40rem)] rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle, rgba(225,13,13,0.34) 0%, rgba(122,6,6,0.2) 38%, rgba(122,6,6,0.04) 62%, transparent 74%)",
              }}
            />

            <div
              data-slit
              className="relative grid h-[clamp(17rem,36vw,27rem)] w-[clamp(17rem,36vw,27rem)] place-items-center will-change-transform"
            >
              {/* Crimson Blood-Moon Eclipse Orb */}
              <div
                data-eclipse
                aria-hidden="true"
                className="pointer-events-none absolute h-[76%] w-[76%] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 36% 32%, #ff3b3b 0%, #E10D0D 34%, #7A0606 70%, #1a0202 100%)",
                  boxShadow:
                    "0 0 56px rgba(225,13,13,0.45), inset -18px -22px 44px rgba(5,5,5,0.68)",
                }}
              />

              {/* Monumental Layered Phantom Mark */}
              <div
                data-mark-wrap
                className="relative z-10 h-[66%] w-[66%] will-change-transform"
              >
                <PhantomMark
                  decorative
                  className="h-full w-full drop-shadow-[0_24px_48px_rgba(5,5,5,0.82)]"
                />
              </div>
            </div>
          </div>

          {/* Right Flank — 02 The Experience */}
          <div
            data-right-col
            data-mobile-in
            className="pointer-events-auto lg:col-span-4 lg:mt-24 lg:pl-8"
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-extrabold tracking-[-0.04em] text-red">
                02
              </span>
              <span className="mono text-[0.66rem] uppercase tracking-[0.24em] text-[#8B8B93]">
                Craft &amp; Ownership
              </span>
            </div>
            <h3 className="font-display mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-3xl">
              The Experience
            </h3>
            <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-[#a8a8b2]">
              Interfaces and custom tools held to the same engineering discipline — clear hierarchy,
              purposeful motion, direct communication with the builders, and weekly working builds
              so complexity stays out of the way.
            </p>
          </div>
        </div>

        {/* ── BOTTOM ROW: Capabilities Strip + Giant Bottom-Right Counterpart + Next Cue ── */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-col gap-6 pb-2 lg:flex-row lg:items-end lg:justify-between">
          {/* Bottom-left capabilities strip (single horizontal rail on desktop) */}
          <div data-caps data-mobile-in className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap">
            {CAPABILITIES.map((cap) => (
              <span
                key={cap}
                className="mono whitespace-nowrap rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-[0.58rem] uppercase tracking-[0.13em] text-[#F4F4F6]/80"
              >
                {cap}
              </span>
            ))}
          </div>

          {/* Giant Bottom-Right Statement */}
          <div
            data-bot-head
            data-mobile-in
            className="text-left will-change-transform lg:text-right"
          >
            <div className="font-display text-[clamp(2.5rem,7.2vw,6.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[#F4F4F6] motion-reduce:lg:text-[clamp(2.2rem,3.8vw,3.5rem)]">
              <span className="block">so it feels</span>
              <span className="slant block text-red">effortless.</span>
            </div>
          </div>
        </div>

        {/* Phase 4 Finale Next Cue (centered at bottom as text recedes) */}
        <div
          data-next-cue
          aria-hidden="true"
          className="mono pointer-events-none absolute inset-x-0 bottom-7 z-30 hidden items-center justify-center gap-2 text-[0.64rem] uppercase tracking-[0.26em] text-[#8B8B93] lg:flex"
        >
          <span>Next · The Team</span>
          <ArrowDown size={13} className="text-red" />
        </div>
      </div>
    </section>
  );
}
