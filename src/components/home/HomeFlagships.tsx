"use client";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import RafiqSvgFace from "@/components/rafiq/RafiqSvgFace";
import { Hud, Orbit, Scramble } from "@/components/kit";
import { site } from "@/data/site";

const products = [
  {
    key: "rafiq",
    name: "RAFIQ",
    ar: "رفيق",
    kind: "AI companion",
    status: "Live prototype",
    pitch: "A calm, local-first Arabic companion that remembers so people can just live.",
    metrics: [
      ["Offline", "core loop"],
      ["ar-EG", "voice"],
      ["1", "care circle"],
    ],
    href: "/flagship/rafiq",
    live: site.rafiqUrl,
  },
  {
    key: "omni",
    name: "OMNI",
    ar: "أومني",
    kind: "Swarm robotics",
    status: "In development",
    pitch: "Microbots that think as one swarm — simulated in the browser, built for hardware.",
    metrics: [
      ["4,096", "units sim"],
      ["MQTT", "control bus"],
      ["60fps", "browser lab"],
    ],
    href: "/flagship/omni",
    live: undefined,
  },
] as const;

/** Flagships — v4 "Twin console": two panels share one frame; hover/focus widens one and reveals its brief. */
export function HomeFlagships() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-h]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 78%", once: true } });
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector("[data-console]"), start: "top 92%", end: "top 30%", scrub: 0.8 } });
        tl.fromTo("[data-panel='0']", { xPercent: 10, rotate: -2.5, clipPath: "inset(8% 0% 8% 30% round 32px)" }, { xPercent: 0, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "power2.out" }, 0)
          .fromTo("[data-panel='1']", { xPercent: -10, rotate: 2.5, clipPath: "inset(8% 30% 8% 0% round 32px)" }, { xPercent: 0, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "power2.out" }, 0)
          .fromTo("[data-seam]", { scaleY: 0, opacity: 1 }, { scaleY: 1, opacity: 0, ease: "power1.in" }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="flagships" data-section="Flagships" className="relative sec-pad">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-h className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-red">02</span>
              <span className="label">Flagship products</span>
            </div>
            <h2 data-h className="font-display tight mt-6 max-w-[13ch] text-[clamp(2.6rem,5.6vw,5.6rem)] font-extrabold">
              Our own bets, <span className="slant glow-ice-text">built</span> to the end.
            </h2>
          </div>
          <div data-h className="lg:col-span-5">
            <p className="max-w-md text-[0.95rem] leading-relaxed text-muted">
              Not client briefs — products we fund, design and ship ourselves. They are where we learn local AI, voice, embedded systems and real-time control first, so your project does not pay for it.
            </p>
            <TLink href="/flagship" className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.14em]">
              <span className="roll" data-text="Explore both products">
                <span>Explore both products</span>
              </span>
              <ArrowUpRight size={15} className="text-ice" />
            </TLink>
          </div>
        </div>

        <div data-console className="relative mt-14 flex flex-col gap-3 sm:mt-20 lg:h-[min(76vh,42rem)] lg:flex-row">
          <span data-seam aria-hidden className="pointer-events-none absolute left-1/2 top-0 z-20 hidden h-full w-px origin-center bg-ice shadow-[0_0_24px_var(--ice)] lg:block" style={{ opacity: 0 }} />
          {products.map((p, i) => {
            const on = active === i;
            const dark = p.key === "omni";
            return (
              <article
                key={p.key}
                data-panel={i}
                data-on={on}
                onMouseEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
                className={`edge-ice group relative flex flex-col overflow-hidden rounded-[var(--r-lg)] border transition-[flex-grow] duration-[900ms] [transition-timing-function:var(--ease)] lg:min-h-0 ${
                  on ? "lg:grow-[1.75]" : "lg:grow"
                } lg:basis-0 ${dark ? "ink border-white/10" : "border-line bg-[#dde6f2] dark:bg-[#121a26]"}`}
              >
                {/* visual */}
                <div className="relative h-72 overflow-hidden sm:h-80 lg:absolute lg:inset-0 lg:h-auto">
                  {p.key === "rafiq" ? (
                    <div className={`absolute inset-y-0 left-0 right-0 grid place-items-center transition-[left] duration-[900ms] [transition-timing-function:var(--ease)] ${on ? "lg:left-[min(36vw,30rem)]" : "lg:left-0"}`}>
                      <Orbit className="aspect-square h-auto w-[min(70%,22rem)] text-[#0d1a33] dark:text-white/80 lg:w-[min(80%,24rem)]" inset="14%">
                        <RafiqSvgFace className="h-full w-full" interactive label="RAFIQ face — click to change mood" />
                      </Orbit>
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src="/opt/work-omni-swarm.webp"
                      alt="OMNI swarm simulation"
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover transition-[transform,opacity] duration-[1.2s] [transition-timing-function:var(--ease)] ${on ? "scale-100 opacity-90" : "scale-110 opacity-45"}`}
                    />
                  )}
                </div>
                <Hud className="!inset-4 opacity-70 max-lg:hidden" />

                {/* collapsed spine (desktop only) */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-y-0 left-0 hidden w-24 flex-col items-center justify-between py-8 transition-opacity duration-500 lg:flex ${on ? "opacity-0" : "opacity-100 delay-200"}`}
                >
                  <span className="mono text-[0.6rem] tracking-[0.18em] text-muted">0{i + 1}</span>
                  <span className="font-display text-[2.6rem] font-extrabold tracking-[-0.05em] [writing-mode:vertical-rl] rotate-180">{p.name}</span>
                  <span className="ice-dot breathe" />
                </div>

                {/* brief */}
                <div
                  className={`relative z-10 flex w-full flex-col lg:h-full justify-between gap-10 p-6 transition-[opacity,transform] duration-700 [transition-timing-function:var(--ease)] sm:p-9 lg:w-[min(36vw,30rem)] ${
                    on ? "lg:translate-x-0 lg:opacity-100 lg:delay-150" : "lg:pointer-events-none lg:-translate-x-6 lg:opacity-0"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                      Flagship <span className="text-red">0{i + 1}</span> · {p.kind}
                    </span>
                    <span className="glass mono flex items-center gap-2 !rounded-full px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.16em]">
                      <span className={i === 0 ? "status-dot pulse-dot" : "ice-dot pulse-dot"} />
                      {p.status}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-end gap-4">
                      <h3 className="num-xl slant text-[clamp(4.2rem,8.5vw,8.5rem)]">{p.name}</h3>
                      <span className="ar mb-2 text-xl font-semibold text-muted">{p.ar}</span>
                    </div>
                    <p className="mt-5 max-w-sm text-[clamp(1.02rem,1.4vw,1.25rem)] leading-snug">{p.pitch}</p>
                    <dl className="mt-7 grid max-w-sm grid-cols-3 gap-2">
                      {p.metrics.map(([v, k]) => (
                        <div key={k} className="glass !rounded-[var(--r-sm)] px-3 py-3">
                          <dt className="mono text-[0.52rem] uppercase tracking-[0.16em] text-muted">{k}</dt>
                          <dd className="font-display mt-1 text-lg font-extrabold tracking-[-0.03em]">
                            <Scramble text={v} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <TLink href={p.href} data-cursor="OPEN" className={`btn ${dark ? "btn-red" : "btn-light"}`}>
                      <span>See the product</span>
                      <span className="btn-icon">
                        <ArrowUpRight size={16} strokeWidth={2.4} />
                      </span>
                    </TLink>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="link-u text-[0.7rem] font-bold uppercase tracking-[0.14em]">
                        Try it live ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* client bridge */}
        <div data-h className="glass mt-4 flex flex-col items-start justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-[0.92rem]">
            <span className="font-bold">Want something like this for your company?</span>{" "}
            <span className="text-muted">The same team builds client products with the same stack.</span>
          </p>
          <TLink href="/contact?type=saas" className="btn btn-red shrink-0 !h-11">
            <span>Start a product</span>
            <span className="btn-icon !h-8 !w-8">
              <ArrowUpRight size={15} />
            </span>
          </TLink>
        </div>
      </div>
    </section>
  );
}
