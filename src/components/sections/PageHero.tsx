"use client";
import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Caption, Clock, Kanji, Orbit } from "@/components/kit";
import { site } from "@/data/site";

/**
 * v3 poster hero for inner pages.
 * Old signature (label, title, ar, children) still works for legacy routes.
 */
export function PageHero({
  label,
  title,
  ar,
  children,
  index = "P/00",
  kanji = "幽霊",
  caption = ["Phantoms", "Alexandria"],
  art = "mountains",
  meta,
  mark,
}: {
  label: string;
  title: ReactNode;
  ar?: string;
  children?: ReactNode;
  index?: string;
  kanji?: string;
  caption?: string[];
  art?: "mountains" | "maple" | "none";
  meta?: [string, string][];
  mark?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const h1 = el.querySelector<HTMLElement>("[data-ph-title]")!;
      const ins = el.querySelectorAll("[data-ph-in]");
      if (prefersReducedMotion()) {
        gsap.set([h1, ins], { opacity: 1 });
        return;
      }
      let split: SplitText | undefined;
      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo("[data-ph-ring]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: "expo.inOut" }, 0)
        .fromTo("[data-ph-sun]", { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, ease: "expo.out" }, 0.25)
        .fromTo("[data-ph-art]", { scale: 1.08 }, { scale: 1, duration: 2.2, ease: "power3.out" }, 0)
        .fromTo(ins, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.07 }, 0.45)
        .fromTo("[data-ph-rule]", { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut" }, 0.3);
      document.fonts.ready.then(() => {
        if (!root.current) return;
        split = SplitText.create(h1, { type: "words,chars", charsClass: "ph-char", wordsClass: "ph-word" });
        gsap.set(h1, { opacity: 1 });
        gsap.set(h1.querySelectorAll(".ph-word"), { display: "inline-block", clipPath: "inset(-0.6em -0.5em -0.12em -0.5em)" });
        tl.fromTo(split.chars, { yPercent: 118, rotate: 8 }, { yPercent: 0, rotate: 0, duration: 1.15, ease: "expo.out", stagger: 0.018 }, 0.1);
      });
      // scroll: title drifts, orbit turns, art sinks
      gsap.to(h1, { yPercent: -18, opacity: 0.25, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-ph-orbit]", { rotate: 50, yPercent: 18, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-ph-art]", { yPercent: 10, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      return () => split?.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden pb-[clamp(3rem,6vw,5rem)] pt-[clamp(7.5rem,17vh,11rem)]">
      {/* backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {art === "mountains" && <div data-ph-art className="art art-hero mask-top absolute inset-x-0 bottom-0 h-[62%] opacity-50 dark:opacity-70" />}
        {art === "maple" && <div data-ph-art className="art art-maple mask-left absolute inset-y-0 right-0 w-full opacity-70 sm:w-[58%] dark:opacity-25" />}
        <div data-ph-orbit className="absolute right-[-14vw] top-[6%] hidden aspect-square w-[min(46vw,40rem)] text-fg md:block lg:right-[-6vw] lg:w-[min(38vw,34rem)]">
          <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" fill="none">
            <circle data-ph-ring cx="100" cy="100" r="96" stroke="currentColor" strokeOpacity=".28" pathLength={1} strokeDasharray="1" />
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeOpacity=".12" strokeDasharray="1 5" />
            <g stroke="currentColor" strokeOpacity=".4">
              <line x1="100" y1="-8" x2="100" y2="8" />
              <line x1="100" y1="192" x2="100" y2="208" />
              <line x1="-8" y1="100" x2="8" y2="100" />
              <line x1="192" y1="100" x2="208" y2="100" />
            </g>
            <g className="spin-slow" style={{ transformOrigin: "100px 100px" }}>
              <circle cx="100" cy="4" r="3" fill="var(--red)" />
            </g>
          </svg>
        </div>
        <span data-ph-sun className="sun absolute right-[5vw] top-[30%] hidden h-[clamp(3rem,5vw,4.8rem)] w-[clamp(3rem,5vw,4.8rem)] md:block" />
      </div>

      <div className="wrap relative">
        <div data-ph-in className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="mono text-[0.7rem] text-red">{index}</span>
            <span className="label">{label}</span>
          </div>
          <div className="mono hidden items-center gap-3 text-[0.64rem] uppercase tracking-[0.18em] text-muted sm:flex">
            <span className="status-dot" />
            <span>Alexandria</span>
            <Clock seconds={false} className="text-fg" />
          </div>
        </div>

        <div className="relative mt-[clamp(2rem,5vh,3.5rem)]">
          <h1 data-ph-title className="font-display tight max-w-[12.5ch] text-[clamp(3.3rem,10.4vw,10.6rem)] font-extrabold opacity-0">
            {title}
          </h1>
          {mark && <div data-ph-in className="absolute right-0 top-0 hidden lg:block">{mark}</div>}
        </div>

        <div data-ph-rule className="mt-[clamp(2rem,5vh,3.5rem)] h-px origin-left bg-line-strong" style={{ background: "var(--line-strong)" }} />

        <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="glass max-w-xl rounded-[var(--r)] p-5 sm:p-6 lg:col-span-6">
            {ar && (
              <p data-ph-in className="ar text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold">
                {ar}
              </p>
            )}
            {children && (
              <div data-ph-in className={`max-w-xl text-[1.02rem] leading-relaxed text-muted ${ar ? "mt-3" : ""}`}>
                {children}
              </div>
            )}
          </div>
          {meta && (
            <dl data-ph-in className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:col-span-4 lg:col-start-8 lg:grid-cols-2">
              {meta.map(([k, v]) => (
                <div key={k} className="glass rounded-[var(--r-sm)] px-4 py-3">
                  <dt className="mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">{k}</dt>
                  <dd className="font-display mt-1 text-lg font-bold tracking-[-0.02em]">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          <div data-ph-in className={`hidden items-start justify-end gap-6 lg:flex ${meta ? "lg:col-span-2" : "lg:col-span-6"}`}>
            <Caption lines={caption} top />
            <Kanji className="text-[1.5rem] text-fg/25">{kanji}</Kanji>
          </div>
        </div>
        <span className="sr-only">{site.name}</span>
      </div>
    </section>
  );
}

/** keep Orbit import used for consumers that want a mark */
export { Orbit as HeroOrbit };
