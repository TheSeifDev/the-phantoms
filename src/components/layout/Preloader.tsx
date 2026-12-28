"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { signalReady } from "@/lib/ready";
import { PhantomMark } from "@/components/ui/PhantomMark";

/** Sharp technical loader using the layered Phantom SVG mark. ~1.3s, first visit to / only. */
export function Preloader() {
  const pathname = usePathname();
  const [done, setDone] = useState(pathname !== "/");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem("ph-seen");
    if (pathname !== "/" || seen || prefersReducedMotion()) {
      sessionStorage.setItem("ph-seen", "1");
      signalReady();
      const id = window.requestAnimationFrame(() => setDone(true));
      return () => window.cancelAnimationFrame(id);
    }
    sessionStorage.setItem("ph-seen", "1");
    const el = root.current;
    if (!el) {
      signalReady();
      return;
    }
    const q = gsap.utils.selector(el);
    const num = q("[data-num]")[0] as HTMLElement | undefined;
    const c = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.fromTo(
      q("[data-layer='hood'], [data-layer^='ribbon-']"),
      { opacity: 0, x: -24 },
      { opacity: 1, x: 0, duration: 0.55, stagger: 0.04, ease: "expo.out" },
      0,
    )
      .fromTo(
        q("[data-layer='mask'], [data-layer='eyes']"),
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.55, ease: "expo.out", transformOrigin: "50% 50%" },
        0.16,
      )
      .fromTo(
        q("[data-ch]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.6, ease: "expo.out", stagger: 0.03 },
        0.2,
      )
      .fromTo(q("[data-sub]"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.45)
      .to(
        c,
        {
          v: 100,
          duration: 0.85,
          ease: "power2.inOut",
          onUpdate: () => {
            if (num) num.textContent = String(Math.round(c.v)).padStart(3, "0");
          },
        },
        0,
      )
      .add(() => signalReady(), 0.85)
      .to(q("[data-stage]"), { yPercent: -10, opacity: 0, duration: 0.35, ease: "power3.in" }, 0.85)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.5, ease: "expo.inOut" }, 0.9);
    return () => {
      tl.kill();
    };
  }, [pathname]);

  if (done) return null;
  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] overflow-hidden bg-[#050505] text-[#F4F4F6]"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden
    >
      <div data-stage className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center">
          <div className="relative grid h-36 w-36 place-items-center border border-white/15 bg-[#0a0a0c] p-5 sm:h-44 sm:w-44">
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <PhantomMark decorative className="h-full w-full" />
          </div>
          <div className="font-display mt-6 flex overflow-hidden text-[clamp(2.4rem,8vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
            <span className="slant flex">
              {"PHANTOMS".split("").map((ch, i) => (
                <span key={i} data-ch className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
          </div>
          <div data-sub className="ar mt-3 text-base text-[#8B8B93] opacity-0" dir="rtl">
            من خلف الشاشة إلى أرض الواقع
          </div>
        </div>
      </div>
      <div className="wrap mono absolute inset-x-0 bottom-6 flex items-end justify-between text-[0.64rem] uppercase tracking-[0.2em] text-[#8B8B93]">
        <span>Alexandria · Software &amp; Hardware</span>
        <span className="font-display text-3xl font-extrabold tracking-[-0.04em] text-[#F4F4F6]">
          <span data-num>000</span>
          <span className="text-[#E10D0D]">%</span>
        </span>
      </div>
    </div>
  );
}
