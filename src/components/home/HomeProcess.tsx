"use client";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "@/lib/lenis";
import { TLink } from "@/components/layout/PageTransition";
import { Hud } from "@/components/kit";
import { processSteps } from "@/data/site";
import { opt } from "@/lib/opt";

const N = processSteps.length;

/**
 * How we work — v4 "Signal path".
 * Reads left → right like a sentence: 01 sits in the centre first, and as you scroll down the
 * track slides left so the next step glides into the centre. The rail on top fills in the same direction.
 */
export function HomeProcess() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [step, setStep] = useState(0);
  const last = useRef(0);
  const lenis = useLenis();

  useGSAP(
    () => {
      const el = root.current;
      const t = track.current;
      if (!el || !t) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-step]", t);
        const dist = () => cards[N - 1].offsetLeft - cards[0].offsetLeft;
        gsap.set(cards.slice(1), { scale: 0.9, opacity: 0.38 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => "+=" + dist() * 1.15,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            snap: { snapTo: 1 / (N - 1), duration: { min: 0.25, max: 0.6 }, delay: 0.08, ease: "power2.inOut" },
            onUpdate: (s) => {
              const i = Math.round(s.progress * (N - 1));
              if (i !== last.current) {
                last.current = i;
                setStep(i);
              }
            },
          },
        });
        st.current = tl.scrollTrigger ?? null;
        tl.to(t, { x: () => -dist(), duration: N - 1 }, 0);
        tl.to(el.querySelector("[data-fill]"), { scaleX: 1, duration: N - 1 }, 0);
        cards.forEach((c, i) => {
          if (i > 0) tl.to(c, { scale: 1, opacity: 1, duration: 1 }, i - 1);
          if (i < N - 1) tl.to(c, { scale: 0.9, opacity: 0.38, duration: 1 }, i);
          const img = c.querySelector("[data-img]");
          if (img) tl.fromTo(img, { xPercent: -8 }, { xPercent: 8, duration: 2 }, Math.max(0, i - 1));
        });
        return () => {
          st.current = null;
        };
      });
      if (!prefersReducedMotion()) {
        gsap.fromTo(el.querySelectorAll("[data-head] > *"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 75%", once: true } });
        gsap.fromTo(el.querySelectorAll("[data-node]"), { scale: 0 }, { scale: 1, duration: 0.8, ease: "back.out(2)", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 70%", once: true } });
        // mobile: vertical rail fills as you read
        mm.add("(max-width: 1023px)", () => {
          gsap.fromTo(el.querySelector("[data-vfill]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: t, start: "top 70%", end: "bottom 70%", scrub: true } });
        });
      }
      return () => mm.revert();
    },
    { scope: root },
  );

  const go = (i: number) => {
    const s = st.current;
    if (!s) {
      root.current?.querySelectorAll<HTMLElement>("[data-step]")[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const y = s.start + (s.end - s.start) * (i / (N - 1));
    const l = lenis.get();
    if (l) l.scrollTo(y, { duration: 1.1 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={root} id="process" data-section="Process" className="ink relative overflow-hidden lg:flex lg:h-screen lg:flex-col lg:justify-center">
      <div className="wrap pt-[clamp(5rem,9vw,7rem)] lg:pt-0">
        <div data-head className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-red">05</span>
              <span className="label">How we work</span>
            </div>
            <h2 className="font-display tight mt-5 text-[clamp(2.4rem,4.8vw,4.8rem)] font-extrabold">
              Four moves. <span className="slant glow-ice-text">Every</span> time.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="hidden max-w-[17rem] text-[0.82rem] leading-relaxed text-white/55 xl:block">
              One rhythm for every client — you always know what happens this week and what you get at the end of it.
            </p>
            <TLink href="/process" className="btn btn-ghost">
              <span>The full process</span>
              <span className="btn-icon">
                <ArrowUpRight size={16} />
              </span>
            </TLink>
          </div>
        </div>

        {/* signal rail — fills left → right, nodes are clickable */}
        <div className="relative mt-9 hidden lg:block" role="tablist" aria-label="Process steps">
          <div className="absolute left-[12.5%] right-[12.5%] top-[0.6rem] h-px bg-white/12">
            <div data-fill className="h-full origin-left bg-ice shadow-[0_0_14px_var(--ice)]" style={{ transform: "scaleX(0)" }} />
          </div>
          <div className="relative grid grid-cols-4">
            {processSteps.map((s, i) => {
              const on = i <= step;
              return (
                <button
                  key={s.n}
                  type="button"
                  role="tab"
                  aria-selected={i === step}
                  onClick={() => go(i)}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <span
                    data-node
                    className={`grid h-5 w-5 place-items-center rounded-full border transition-all duration-500 ${
                      i === step ? "border-ice bg-ice/15 shadow-[0_0_18px_var(--ice)]" : on ? "border-ice/70 bg-[#080a0e]" : "border-white/25 bg-[#080a0e] group-hover:border-white/60"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${on ? "bg-ice" : "bg-white/30"}`} />
                  </span>
                  <span className={`mono text-[0.62rem] uppercase tracking-[0.18em] transition-colors duration-500 ${i === step ? "text-white" : "text-white/40 group-hover:text-white/70"}`}>
                    {s.n} · {s.title}
                  </span>
                  <span className={`mono -mt-2 text-[0.56rem] uppercase tracking-[0.16em] transition-colors duration-500 ${i === step ? "text-ice" : "text-white/25"}`}>{s.time}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative mt-10 pb-[clamp(5rem,9vw,7rem)] lg:mt-9 lg:pb-0">
        {/* mobile vertical rail */}
        <div aria-hidden className="absolute bottom-[clamp(5rem,9vw,7rem)] left-[clamp(1.1rem,3.4vw,3.2rem)] top-0 w-px bg-white/10 lg:hidden">
          <div data-vfill className="h-full w-full origin-top bg-ice shadow-[0_0_10px_var(--ice)]" />
        </div>
        <div
          ref={track}
          className="flex flex-col gap-4 pl-[calc(clamp(1.1rem,3.4vw,3.2rem)+1.2rem)] pr-[clamp(1.1rem,3.4vw,3.2rem)] lg:w-max lg:flex-row lg:gap-6 lg:px-[calc((100vw-min(62vw,58rem))/2)]"
        >
          {processSteps.map((s, i) => (
            <article
              key={s.n}
              data-step
              data-on={i === step}
              className="edge-ice group relative grid origin-center overflow-hidden rounded-[var(--r-lg)] border border-white/10 bg-white/[0.035] backdrop-blur-xl lg:h-[min(54vh,31rem)] lg:w-[min(62vw,58rem)] lg:grid-cols-[1.05fr_1fr]"
            >
              <div className="relative flex flex-col justify-between gap-8 p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">
                      Step <span className="text-ice">{s.n}</span> / 0{N}
                    </span>
                    <span className="mono rounded-full border border-white/12 px-3 py-1 text-[0.56rem] uppercase tracking-[0.16em] text-white/60">{s.time}</span>
                  </div>
                  <h3 className="font-display mt-6 text-[clamp(2.4rem,3.6vw,3.6rem)] font-extrabold leading-none tracking-[-0.05em]">{s.title}</h3>
                  <p className="ar mt-2 text-lg font-semibold text-white/50">{s.ar}</p>
                  <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/72">{s.line}</p>
                </div>
                <div>
                  <div className="mono mb-3 text-[0.56rem] uppercase tracking-[0.2em] text-white/40">You get</div>
                  <ul className="flex flex-wrap gap-2">
                    {s.out.map((o) => (
                      <li key={o} className="mono flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.12em] text-white/85">
                        <span className="ice-dot !h-1.5 !w-1.5" /> {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  data-img
                  src={opt(s.image)}
                  alt={`${s.title} — Phantoms process`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-[116%] max-w-none -translate-x-[7%] object-cover"
                />
                <Hud className="!inset-4" />
                <span className="num-xl absolute bottom-4 right-5 text-[clamp(4.5rem,7vw,7rem)] text-white/90 [text-shadow:0_0_40px_var(--glow)]">{s.n}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="wrap mt-6 hidden items-center justify-between lg:flex">
          <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-white/40">
            <span className="text-white">0{step + 1}</span> / 0{N}
          </span>
          <span className="mono flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.18em] text-white/40">
            Scroll <ArrowRight size={12} className="text-ice" />
          </span>
        </div>
      </div>
    </section>
  );
}
