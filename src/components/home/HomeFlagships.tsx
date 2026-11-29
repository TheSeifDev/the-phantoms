"use client";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import RafiqSvgFace from "@/components/rafiq/RafiqSvgFace";
import { Hud, Orbit, SectionHead } from "@/components/kit";
import { site } from "@/data/site";

const products = [
  {
    key: "rafiq",
    name: "RAFIQ",
    ar: "رفيق",
    status: "Live prototype",
    pitch: "A calm, local-first Arabic companion that remembers so people can just live.",
    metrics: ["Offline-first", "Arabic voice", "Caregiver loop"],
    readout: ["model · local", "lang · ar-EG", "net · optional"],
    href: "/flagship/rafiq",
    live: site.rafiqUrl,
    dark: false,
  },
  {
    key: "omni",
    name: "OMNI",
    ar: "أومني",
    status: "In development",
    pitch: "Microbots that think as one swarm — simulated in the browser, built for hardware.",
    metrics: ["ESP32", "MQTT control", "Formation engine"],
    readout: ["units · 4,096", "bus · mqtt", "mode · wave"],
    href: "/flagship/omni",
    dark: true,
  },
] as const;

export function HomeFlagships() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.93,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true },
          });
          gsap.to(card.querySelector("[data-dim]"), {
            opacity: 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true },
          });
        });
      });
      cards.forEach((card) => {
        gsap.fromTo(
          card.querySelectorAll("[data-c]"),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: card, start: "top 75%", once: true } },
        );
        gsap.fromTo(
          card.querySelector("[data-visual]"),
          { clipPath: "inset(12% 12% 12% 12% round 22px)" },
          { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: card, start: "top 75%", once: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="flagships" data-section="Flagships" className="relative">
      <div className="wrap pt-[clamp(5rem,10vw,9rem)]">
        <SectionHead
          index="02"
          label="Flagship products"
          title={
            <>
              Two products we put our <span className="slant text-red">name</span> on.
            </>
          }
          aside="Not client briefs — our own bets. They are where the team learns the hard parts first: local AI, voice, embedded systems and real-time control."
        />
        <div className="mt-14 space-y-5 pb-[clamp(5rem,10vw,9rem)] sm:mt-20 lg:space-y-[12vh]">
          {products.map((p, i) => (
            <article
              key={p.key}
              data-card
              className={`stack-card relative origin-top overflow-hidden rounded-[var(--r-lg)] border ${p.dark ? "ink border-white/10" : "border-line bg-surface"}`}
            >
              <div data-dim aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0" />
              <div className="grid min-h-[min(82vh,46rem)] gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:gap-8">
                <div className="flex flex-col justify-between gap-10 p-2 sm:p-4 lg:col-span-5">
                  <div data-c className="flex items-center justify-between">
                    <span className="mono text-[0.64rem] uppercase tracking-[0.18em] text-muted">
                      Flagship <span className="text-red">0{i + 1}</span> / 02
                    </span>
                    <span className="mono flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.16em]">
                      <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-[#22c55e]" : "bg-red"} pulse-dot`} />
                      {p.status}
                    </span>
                  </div>
                  <div>
                    <div data-c className="flex items-end gap-4">
                      <h3 className="num-xl slant text-[clamp(4.6rem,11vw,10rem)]">{p.name}</h3>
                      <span className="ar mb-3 text-xl font-semibold text-muted">{p.ar}</span>
                    </div>
                    <p data-c className="mt-6 max-w-md text-[clamp(1.1rem,1.6vw,1.35rem)] leading-snug">
                      {p.pitch}
                    </p>
                    <div data-c className="mt-7 flex flex-wrap gap-2">
                      {p.metrics.map((m, k) => (
                        <span key={m} className="chip">
                          <span className="text-red">0{k + 1}</span> {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div data-c className="flex flex-wrap items-center gap-3">
                    <TLink href={p.href} data-cursor="OPEN" className={`btn ${p.dark ? "btn-red" : "btn-light"}`}>
                      <span>Case study</span>
                      <span className="btn-icon">
                        <ArrowUpRight size={16} strokeWidth={2.4} />
                      </span>
                    </TLink>
                    {"live" in p && p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="link-u text-[0.72rem] font-bold uppercase tracking-[0.14em]">
                        Live prototype ↗
                      </a>
                    )}
                  </div>
                </div>
                <div
                  data-visual
                  className={`relative min-h-[22rem] overflow-hidden rounded-[var(--r)] lg:col-span-7 ${p.dark ? "bg-[#151518]" : "bg-[#e3e1dc]"}`}
                >
                  {p.key === "rafiq" ? (
                    <div className="absolute inset-0 grid place-items-center">
                      <Orbit className="h-[min(72%,26rem)] w-auto aspect-square text-[#0b0b0d]" inset="14%">
                        <RafiqSvgFace className="h-full w-full" interactive label="RAFIQ face — click to change mood" />
                      </Orbit>
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src="/opt/work-omni-swarm.webp" alt="OMNI swarm simulation" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                  )}
                  <Hud />
                  <div className={`mono absolute left-6 top-6 space-y-1 text-[0.6rem] uppercase tracking-[0.18em] ${p.dark ? "text-white/70" : "text-[#55545a]"}`}>
                    {p.readout.map((r) => (
                      <div key={r}>{r}</div>
                    ))}
                  </div>
                  <div className={`mono absolute bottom-6 right-6 text-[0.6rem] uppercase tracking-[0.18em] ${p.dark ? "text-white/70" : "text-[#55545a]"}`}>
                    {p.key === "rafiq" ? "click the face" : "sim · 60 fps"}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
