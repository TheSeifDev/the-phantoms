"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown } from "lucide-react";
import { useTheme } from "next-themes";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReady } from "@/lib/ready";
import { mountGaze } from "@/lib/gaze";
import { Button } from "@/components/ui";
import { PhantomMark } from "@/components/ui/PhantomMark";
import { Orbit } from "@/components/kit";
import { DEVICE_LAYERS, type DeviceLayerId } from "./DeviceScene";

const DeviceScene = dynamic(
  () => import("./DeviceScene").then((m) => m.DeviceScene),
  { ssr: false },
);

export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const progressRef = useRef(0);
  const ready = useReady();
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [activeLayer, setActiveLayer] = useState<DeviceLayerId | null>(null);
  const [scrollLayerIndex, setScrollLayerIndex] = useState<number>(-1);
  const [exploded, setExploded] = useState(false);

  // Cursor-tracking PhantomMark gaze (adapted from donor portfolio)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const gaze = mountGaze(el);
    return () => gaze.dispose();
  }, []);

  // Scroll-driven 3D device explosion progress (works with Lenis & native scroll)
  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const updateProgress = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      const p = Math.min(1, Math.max(0, raw));
      progressRef.current = p;

      const isNowExploded = p > 0.28;
      setExploded((prev) => (prev === isNowExploded ? prev : isNowExploded));

      if (p < 0.22) {
        setScrollLayerIndex((prev) => (prev === -1 ? prev : -1));
      } else {
        const norm = (p - 0.22) / 0.78;
        const idx = Math.min(
          DEVICE_LAYERS.length - 1,
          Math.max(0, Math.floor(norm * DEVICE_LAYERS.length)),
        );
        setScrollLayerIndex((prev) => (prev === idx ? prev : idx));
      }
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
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
      gsap.set(q("[data-in]"), { opacity: 0, y: 18 });
      gsap.set(q("[data-stage]"), { opacity: 0 });

      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .to(q("[data-stage]"), { opacity: 1, duration: 0.9, ease: "power2.out" }, 0)
        .to(ring, { strokeDashoffset: 0, duration: 0.95, ease: "power2.inOut" }, 0)
        .to(q("[data-orbit-ticks], [data-orbit-inner]"), { opacity: 1, duration: 0.5 }, 0.2)
        .to(q("[data-logo]"), { scale: 1, opacity: 1, duration: 0.75 }, 0.1)
        .to(split.chars, { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.028 }, 0.16)
        .to(q("[data-in]"), { opacity: 1, y: 0, duration: 0.65, stagger: 0.045 }, 0.28);

      // Smoothly lift and quiet the hero copy as the 3D device explodes into center stage
      gsap
        .timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "45% top",
            scrub: 0.5,
          },
        })
        .to(q("[data-hero-copy]"), { yPercent: -14, opacity: 0, ease: "none" }, 0)
        .to(q(".orbit"), { rotate: 75, ease: "none" }, 0);

      // Bring in the concise teardown header once copy clears
      gsap.fromTo(
        q("[data-teardown-head]"),
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "26% top",
            end: "46% top",
            scrub: 0.4,
          },
        },
      );

      return () => split.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (ready) tl.current?.play();
  }, [ready]);

  const isLight = mounted && resolvedTheme === "light";
  const focusedLayer =
    DEVICE_LAYERS.find((l) => l.id === activeLayer) ??
    (scrollLayerIndex >= 0 ? DEVICE_LAYERS[scrollLayerIndex] : null);

  return (
    <section
      ref={root}
      id="intro"
      data-section="Intro"
      className="relative isolate min-h-[250svh] sm:min-h-[275svh]"
    >
      {/* Sticky full-viewport stage */}
      <div className="sticky top-0 flex h-[100svh] flex-col items-center overflow-hidden">
        {/* Subtle studio radial depth behind device (no blue, no glow) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background: isLight
              ? "radial-gradient(60% 48% at 50% 62%, rgba(5,5,5,0.05) 0%, transparent 72%)"
              : "radial-gradient(60% 48% at 50% 62%, rgba(225,13,13,0.06) 0%, transparent 72%)",
          }}
        />

        {/* Real-time 3D Smart Device Canvas (explodes into 5 layers on scroll) */}
        <div
          data-stage
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <DeviceScene
            progressRef={progressRef}
            activeLayer={activeLayer}
            isLight={isLight}
          />
        </div>

        {/* Clean Centered Hero Stack — Logo on top, title, concise line, CTA */}
        <div
          data-hero-copy
          className={`relative z-10 flex w-full max-w-3xl flex-col items-center px-4 pt-[clamp(4.9rem,9.5vh,6.6rem)] text-center transition-opacity duration-300 ${
            activeLayer ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="[perspective:900px]">
            <Orbit
              className="h-[clamp(5.6rem,13.5vh,8.8rem)] w-[clamp(5.6rem,13.5vh,8.8rem)] text-fg"
              inset="16%"
            >
              <div data-logo className="h-full w-full">
                <div
                  data-gaze-tilt
                  className="h-full w-full will-change-transform [transform-style:preserve-3d]"
                >
                  <PhantomMark
                    className="h-full w-full"
                    label="Phantoms studio mark"
                  />
                </div>
              </div>
            </Orbit>
          </div>

          <h1 className="font-display mt-[clamp(0.7rem,1.8vh,1.25rem)] text-center font-extrabold leading-[0.86] tracking-[-0.055em]">
            <span className="sr-only">
              Phantoms — Software and Hardware Engineering Studio in Alexandria
            </span>
            <span
              aria-hidden="true"
              data-word
              className="slant block whitespace-nowrap text-[clamp(3.15rem,min(13.2vw,18vh),10.5rem)]"
            >
              PHANTOMS
            </span>
          </h1>

          <p
            data-in
            className="mt-3 max-w-2xl text-sm leading-relaxed text-fg/80 sm:text-base"
          >
            Software, AI &amp; hardware studio — from interface to circuit board.
          </p>

          <p
            data-in
            className="ar mt-1 text-sm font-semibold text-muted sm:text-base"
            dir="rtl"
          >
            من خلف الشاشة إلى أرض الواقع
          </p>

          <div
            data-in
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
          >
            <Button href="/contact" variant="red" cursor="START">
              Start a project
            </Button>
            <Button href="#services" variant="ghost">
              Try live demo
            </Button>
          </div>
        </div>

        {/* Minimal Teardown Header — appears cleanly once the device explodes into center stage */}
        <div
          data-teardown-head
          className={`pointer-events-none absolute inset-x-0 top-[clamp(5.2rem,10vh,6.8rem)] z-10 flex flex-col items-center px-4 text-center transition-opacity duration-300 ${
            activeLayer ? "!opacity-100" : "opacity-0"
          }`}
        >
          <span className="mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">
            Smart Device Architecture · 05 Layers
          </span>
          <div className="font-display mt-1.5 text-xl font-extrabold tracking-[-0.04em] text-fg sm:text-2xl">
            {focusedLayer ? (
              <>
                <span className="text-red">{focusedLayer.code}</span> — {focusedLayer.label}
              </>
            ) : (
              "Full-Stack System Teardown"
            )}
          </div>
          <p className="mt-1 max-w-md text-xs text-muted sm:text-sm">
            {focusedLayer
              ? focusedLayer.detail
              : "Screen, software, AI chip, sensors, and custom board engineered as one unit."}
          </p>
        </div>

        {/* Single Centered Bottom Inspector Pill Bar (zero left/right side cards) */}
        <div
          data-in
          className="relative z-20 mt-auto flex w-full flex-col items-center gap-2.5 px-3 pb-4 sm:pb-6"
        >
          <div
            role="group"
            aria-label="Inspect 3D smart device layers"
            className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[24px] border border-line bg-surface/90 p-1.5 backdrop-blur-md sm:rounded-full sm:p-1"
          >
            {DEVICE_LAYERS.map((layer, idx) => {
              const isSelected =
                activeLayer === layer.id ||
                (!activeLayer && scrollLayerIndex === idx);
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() =>
                    setActiveLayer((prev) => (prev === layer.id ? null : layer.id))
                  }
                  aria-pressed={activeLayer === layer.id}
                  className={`mono inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.14em] transition-colors sm:px-3.5 sm:text-[0.62rem] ${
                    isSelected
                      ? "bg-red text-[#F4F4F6]"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  <span className={isSelected ? "opacity-80" : "opacity-55"}>
                    {layer.code}
                  </span>
                  <span>{layer.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mono flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.2em] text-muted">
            <ArrowDown size={12} className="float-y text-red" />
            <span>
              {activeLayer
                ? "Click active layer again to resume scroll"
                : exploded
                  ? "Keep scrolling for live software demo"
                  : "Scroll to explode device · or select a layer"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
