"use client";

import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReady } from "@/lib/ready";
import { mountGaze } from "@/lib/gaze";
import { Button } from "@/components/ui";
import { PhantomMark } from "@/components/ui/PhantomMark";
import { Orbit } from "@/components/kit";
import { HeroField } from "./HeroField";

const DISCIPLINES = [
  "Software",
  "Hardware",
  "AI",
  "Web & Apps",
  "Systems",
  "Security",
  "Tools",
];

export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const ready = useReady();

  // Cursor-tracking PhantomMark gaze
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const gaze = mountGaze(el);
    return () => gaze.dispose();
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);
      const split = SplitText.create(q("[data-word]"), { type: "chars" });
      const ring = q("[data-orbit-ring]");

      gsap.set(ring, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(split.chars, { yPercent: 60, opacity: 0 });
      gsap.set(q("[data-logo]"), { scale: 0.65, opacity: 0 });
      gsap.set(q("[data-orbit-ticks], [data-orbit-inner]"), { opacity: 0 });
      gsap.set(q("[data-script]"), { clipPath: "inset(0 100% 0 0)" });
      gsap.set(q("[data-swash]"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q("[data-in]"), { opacity: 0, y: 18 });
      gsap.set(q("[data-art]"), { opacity: 0 });

      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .to(q("[data-art]"), { opacity: 1, duration: 1.1, ease: "power2.out" }, 0)
        .to(ring, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, 0)
        .to(q("[data-orbit-ticks], [data-orbit-inner]"), { opacity: 1, duration: 0.55 }, 0.25)
        .to(q("[data-logo]"), { scale: 1, opacity: 1, duration: 0.85 }, 0.12)
        .to(split.chars, { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.03 }, 0.18)
        .to(q("[data-script]"), { clipPath: "inset(0 0% 0 0)", duration: 0.95, ease: "power2.inOut" }, 0.42)
        .to(q("[data-swash]"), { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, 0.85)
        .to(q("[data-in]"), { opacity: 1, y: 0, duration: 0.75, stagger: 0.05 }, 0.4);

      // Gentle scroll lift & parallax
      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        })
        .to(q("[data-stack]"), { yPercent: -14, opacity: 0.18, ease: "none" }, 0)
        .to(q(".orbit"), { rotate: 90, ease: "none" }, 0);

      return () => split.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (ready) tl.current?.play();
  }, [ready]);

  return (
    <section
      ref={root}
      id="intro"
      data-section="Intro"
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-between overflow-hidden"
    >
      {/* Interactive dot-matrix & crimson ambient glow backdrop */}
      <div data-art className="absolute inset-0 -z-20">
        <HeroField />
      </div>

      {/* Subtle top-to-bottom atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(56% 42% at 50% 42%, rgba(225,13,13,0.11) 0%, transparent 72%)",
        }}
      />

      {/* Centered Clean Hero Stack */}
      <div
        data-stack
        className="relative z-10 my-auto flex w-full max-w-4xl flex-col items-center px-4 pb-6 pt-[clamp(5.8rem,12vh,7.8rem)] text-center"
      >
        {/* Cursor-tracking SVG mark inside Orbit */}
        <div className="[perspective:900px]">
          <Orbit
            className="h-[clamp(6.4rem,15vh,9.8rem)] w-[clamp(6.4rem,15vh,9.8rem)] text-fg"
            inset="16%"
          >
            <div data-logo className="h-full w-full">
              <div
                data-gaze-tilt
                className="h-full w-full will-change-transform [transform-style:preserve-3d]"
              >
                <PhantomMark
                  className="h-full w-full drop-shadow-[0_0_26px_rgba(225,13,13,0.32)]"
                  label="Phantoms studio mark"
                />
              </div>
            </div>
          </Orbit>
        </div>

        {/* Full-scope studio pill badge (prof.theseif.com style) */}
        <div
          data-in
          className="mono mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-muted backdrop-blur-md sm:text-[0.62rem]"
        >
          <span className="status-dot pulse-dot" />
          <span className="text-fg">Alexandria</span>
          <span className="opacity-40">/</span>
          <span>{DISCIPLINES.join(" · ")}</span>
        </div>

        {/* Main display wordmark */}
        <h1 className="font-display mt-4 text-center font-extrabold leading-[0.84] tracking-[-0.055em]">
          <span className="sr-only">
            Phantoms — Software, Hardware, AI, Web, Apps, Systems, Security &amp; Tools Studio
          </span>
          <span
            aria-hidden="true"
            data-word
            className="slant block whitespace-nowrap text-[clamp(3.35rem,min(14.5vw,20vh),12.5rem)]"
          >
            PHANTOMS
          </span>
        </h1>

        {/* Restored signature script line + red swash */}
        <div className="relative mt-2">
          <div
            data-script
            className="script text-[clamp(1.95rem,4vw,3.4rem)] leading-[1.2] text-fg"
          >
            Design from the shadow
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 300 14"
            preserveAspectRatio="none"
            className="absolute -bottom-1 left-[4%] h-3 w-[92%] overflow-visible"
          >
            <path
              data-swash
              d="M2 9 C 70 3, 150 2, 298 7"
              pathLength={1}
              fill="none"
              stroke="var(--red)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Concise value line + Arabic accent */}
        <p
          data-in
          className="mt-5 max-w-2xl text-sm leading-relaxed text-fg/80 sm:text-[1.02rem]"
        >
          One engineering team building production software, AI systems, web &amp; mobile apps,
          embedded hardware, security architectures, and custom tools.
        </p>

        <p
          data-in
          className="ar mt-2 text-base font-semibold text-muted"
          dir="rtl"
        >
          من خلف الشاشة إلى أرض الواقع
        </p>

        {/* Focused CTA buttons with crimson glow on primary */}
        <div
          data-in
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Button
            href="/contact"
            variant="red"
            cursor="START"
            className="shadow-[0_10px_34px_rgba(225,13,13,0.36)] hover:shadow-[0_14px_42px_rgba(225,13,13,0.48)]"
          >
            Start a project
          </Button>
          <Button href="/work" variant="ghost">
            Explore our work
          </Button>
        </div>
      </div>

      {/* Minimal Centered Bottom Scroll Cue */}
      <div
        data-in
        className="mono relative z-10 flex items-center gap-2 pb-6 text-[0.6rem] uppercase tracking-[0.22em] text-muted"
      >
        <ArrowDown size={13} className="float-y text-red" />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
