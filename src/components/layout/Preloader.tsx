"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { signalReady } from "@/lib/ready";

/** Poster loader: orbit draws, mask lands, wordmark rises, sheet lifts. ~1.5s, first visit to / only. */
export function Preloader() {
  const pathname = usePathname();
  const [done, setDone] = useState(pathname !== "/");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem("ph-seen");
    if (pathname !== "/" || seen || prefersReducedMotion()) {
      sessionStorage.setItem("ph-seen", "1");
      setDone(true);
      signalReady();
      return;
    }
    sessionStorage.setItem("ph-seen", "1");
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const num = q("[data-num]")[0] as HTMLElement;
    const c = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.set(q("[data-ring]"), { strokeDasharray: 1, strokeDashoffset: 1 })
      .to(q("[data-ring]"), { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, 0)
      .fromTo(q("[data-logo]"), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "expo.out" }, 0.15)
      .fromTo(q("[data-ch]"), { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.out", stagger: 0.035 }, 0.25)
      .fromTo(q("[data-sub]"), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.55)
      .to(c, { v: 100, duration: 1, ease: "power2.inOut", onUpdate: () => void (num.textContent = String(Math.round(c.v)).padStart(3, "0")) }, 0)
      .add(() => signalReady(), 0.95)
      .to(q("[data-stage]"), { yPercent: -12, opacity: 0, duration: 0.45, ease: "power3.in" }, 0.95)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "expo.inOut" }, 1);
    return () => {
      tl.kill();
    };
  }, [pathname]);

  if (done) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden bg-bg text-fg" style={{ clipPath: "inset(0% 0% 0% 0%)" }} aria-hidden>
      <div data-stage className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center">
          <div className="relative h-36 w-36 sm:h-44 sm:w-44">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
              <circle data-ring cx="100" cy="100" r="96" stroke="currentColor" strokeOpacity=".5" pathLength={1} />
              <circle cx="100" cy="4" r="3.4" fill="var(--red)" />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-logo src="/brand/logo-192.webp" alt="" className="absolute inset-[18%] h-[64%] w-[64%] object-contain opacity-0" draggable={false} />
          </div>
          <div className="font-display mt-6 flex overflow-hidden text-[clamp(2.6rem,8vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
            <span className="slant flex">
              {"PHANTOMS".split("").map((ch, i) => (
                <span key={i} data-ch className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
          </div>
          <div data-sub className="spaced mt-3 text-muted opacity-0">
            Design from the shadow
          </div>
        </div>
      </div>
      <div className="wrap mono absolute inset-x-0 bottom-6 flex items-end justify-between text-[0.62rem] uppercase tracking-[0.2em] text-muted">
        <span>Alexandria · Est. 2025</span>
        <span className="font-display text-3xl font-extrabold tracking-[-0.04em] text-fg">
          <span data-num>000</span>
          <span className="text-red">%</span>
        </span>
      </div>
    </div>
  );
}
