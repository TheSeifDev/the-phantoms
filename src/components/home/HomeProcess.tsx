"use client";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Kanji } from "@/components/kit";
import { processSteps } from "@/data/site";
import { opt } from "@/lib/opt";

export function HomeProcess() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const last = useRef(0);

  useGSAP(
    () => {
      const el = root.current;
      const t = track.current;
      if (!el || !t) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
        gsap.set(t, { x: () => -dist() });
        const tween = gsap.to(t, {
          x: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => "+=" + dist() * 1.1,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (s) => {
              const i = Math.min(processSteps.length - 1, Math.floor(s.progress * processSteps.length * 0.999));
              if (i !== last.current) {
                last.current = i;
                setStep(i);
              }
              const bar = el.querySelector<HTMLElement>("[data-progress]");
              if (bar) bar.style.transform = `scaleX(${s.progress})`;
            },
          },
        });
        return () => tween.kill();
      });
      if (!prefersReducedMotion()) {
        gsap.fromTo(el.querySelectorAll("[data-head] > *"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 75%", once: true } });
      }
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" data-section="Process" className="ink relative overflow-hidden lg:flex lg:h-screen lg:flex-col lg:justify-center">
      <div className="wrap pt-[clamp(5rem,9vw,7rem)] lg:pt-0">
        <div data-head className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-red">05</span>
              <span className="label">How we work</span>
            </div>
            <h2 className="font-display tight mt-5 text-[clamp(2.6rem,5.4vw,5.4rem)] font-extrabold">
              Four moves. <span className="slant text-red">Every</span> time.
            </h2>
          </div>
          <div className="flex items-center gap-5">
            <Kanji className="hidden text-base text-white/35 sm:inline">道</Kanji>
            <TLink href="/process" className="btn btn-ghost">
              <span>The full process</span>
              <span className="btn-icon">
                <ArrowUpRight size={16} />
              </span>
            </TLink>
          </div>
        </div>
        {/* timeline on top, flowing right → left */}
        <div className="relative mt-10 hidden lg:block">
          <div className="tick-rule opacity-60" />
          <div className="mt-1 h-[2px] bg-white/10">
            <div data-progress className="h-full origin-right bg-red" style={{ transform: "scaleX(0)" }} />
          </div>
          <div className="mono mt-3 flex flex-row-reverse justify-between text-[0.62rem] uppercase tracking-[0.18em]">
            {processSteps.map((s, i) => (
              <span key={s.n} className={`flex items-center gap-2 transition-colors duration-500 ${i <= step ? "text-white" : "text-white/35"}`}>
                <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${i <= step ? "bg-red" : "bg-white/25"}`} />
                {s.n} · {s.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 pb-[clamp(5rem,9vw,7rem)] lg:mt-12 lg:pb-0">
        <div ref={track} className="mx-auto flex max-w-[1480px] flex-col gap-4 px-[clamp(1.1rem,3.4vw,3.2rem)] lg:mx-0 lg:w-max lg:max-w-none lg:flex-row-reverse lg:gap-5 lg:px-[6vw]">
          {processSteps.map((s, i) => (
            <article
              key={s.n}
              className={`group relative grid overflow-hidden rounded-[var(--r-lg)] border transition-colors duration-700 lg:h-[min(56vh,32rem)] lg:w-[min(44vw,40rem)] lg:grid-cols-[1fr_1.05fr] ${
                i === step ? "border-red/60 bg-[#151518]" : "border-white/10 bg-[#111114]"
              }`}
            >
              <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={opt(s.image)}
                  alt={`${s.title} — Phantoms process`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover grayscale transition-[filter,transform] duration-[1.2s] [transition-timing-function:var(--ease)] group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="num-xl absolute bottom-3 left-4 text-[5.5rem] text-white mix-blend-difference">{s.n}</span>
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">Step {s.n} / 04</div>
                  <h3 className="font-display mt-4 text-[clamp(2rem,3vw,2.8rem)] font-extrabold tracking-[-0.05em]">{s.title}</h3>
                  <p className="ar mt-1 text-lg font-semibold text-white/55">{s.ar}</p>
                  <p className="mt-5 text-sm leading-relaxed text-white/70">{s.line}</p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                  {s.out.map((o) => (
                    <li key={o} className="mono flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.12em] text-white/80">
                      <span className="text-red">→</span> {o}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
