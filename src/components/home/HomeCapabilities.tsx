"use client";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Marquee } from "@/components/ui";
import { SectionHead } from "@/components/kit";
import { services } from "@/data/projects";
import { marqueeTech } from "@/data/site";

const glyph = [
  // tiny line drawings per lane
  <svg key="w" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-full w-full">
    <rect x="4" y="6" width="112" height="68" rx="10" />
    <line x1="4" y1="20" x2="116" y2="20" />
    <circle cx="14" cy="13" r="2" fill="currentColor" />
    <rect x="14" y="30" width="44" height="8" rx="4" />
    <rect x="14" y="44" width="30" height="5" rx="2.5" />
    <rect x="66" y="30" width="40" height="34" rx="8" />
  </svg>,
  <svg key="a" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-full w-full">
    <rect x="22" y="4" width="36" height="72" rx="9" />
    <rect x="66" y="14" width="32" height="56" rx="8" />
    <line x1="34" y1="10" x2="46" y2="10" />
    <rect x="28" y="22" width="24" height="16" rx="4" />
    <rect x="72" y="24" width="20" height="5" rx="2.5" />
  </svg>,
  <svg key="s" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-full w-full">
    <circle cx="60" cy="40" r="12" />
    <circle cx="18" cy="16" r="7" />
    <circle cx="102" cy="16" r="7" />
    <circle cx="18" cy="64" r="7" />
    <circle cx="102" cy="64" r="7" />
    <path d="M24 20 50 33M96 20 70 33M24 60 50 47M96 60 70 47" />
  </svg>,
];

export function HomeCapabilities() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-panel]",
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: "[data-panels]", start: "top 85%", once: true } },
      );
    },
    { scope: root },
  );

  const open = contextSafe((i: number) => {
    if (i === active) return;
    setActive(i);
    if (prefersReducedMotion()) return;
    const panels = gsap.utils.toArray<HTMLElement>("[data-panel]");
    const panel = panels[i];
    if (!panel) return;
    gsap.fromTo(panel.querySelectorAll("[data-li]"), { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.05, delay: 0.18 });
    gsap.fromTo(panel.querySelector("[data-glyph]"), { rotate: -8, scale: 0.85 }, { rotate: 0, scale: 1, duration: 1.1, ease: "expo.out" });
  });

  return (
    <section ref={root} id="capabilities" data-section="Capabilities" className="relative sec-pad">
      <div className="wrap">
        <SectionHead
          index="03"
          label="What we build"
          title={
            <>
              Three lanes. <span className="slant text-red">One</span> team.
            </>
          }
          aside="Pick a lane — or all three. The same people carry strategy, interface, engineering and launch."
        />
        <div data-panels className="mt-14 flex flex-col gap-3 sm:mt-20 lg:h-[34rem] lg:flex-row">
          {services.map((s, i) => {
            const on = active === i;
            return (
              <div
                key={s.key}
                data-panel
                onPointerEnter={() => open(i)}
                onClick={() => open(i)}
                className={`group relative overflow-hidden rounded-[var(--r-lg)] border transition-[flex-grow,background-color,color,border-color] duration-[900ms] [transition-timing-function:var(--ease)] lg:min-w-0 ${
                  on ? "ink border-transparent lg:grow-[3.2]" : "border-line bg-surface lg:grow cursor-pointer"
                }`}
                style={{ flexBasis: 0 }}
              >
                <div className="flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="mono text-[0.7rem] text-muted">{s.n}</span>
                    <span className={`grid h-10 w-10 place-items-center rounded-[var(--r-sm)] border transition-all duration-500 ${on ? "rotate-45 border-red bg-red text-white" : "border-line"}`}>
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <div className={`mt-6 flex items-end justify-between gap-4 lg:mt-auto ${on ? "" : "lg:flex-col lg:items-start"}`}>
                    <div>
                      <h3 className="num-xl slant text-[clamp(3.4rem,6vw,6rem)]">{s.title}</h3>
                      <p className="ar mt-3 text-lg font-semibold text-muted">{s.ar}</p>
                    </div>
                    <div data-glyph className={`h-16 w-24 shrink-0 transition-colors duration-700 ${on ? "text-red" : "text-fg/25"}`}>
                      {glyph[i]}
                    </div>
                  </div>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-700 [transition-timing-function:var(--ease)] lg:grid-rows-[1fr] ${on ? "opacity-100" : "lg:opacity-0"}`}>
                    <div className="overflow-hidden">
                      <div className="mt-6 grid gap-6 border-t border-line pt-6 lg:min-w-[30rem] lg:grid-cols-2">
                        <p className="max-w-sm text-sm leading-relaxed text-muted">{s.line}</p>
                        <ul className="space-y-2">
                          {s.items.map((it) => (
                            <li key={it} data-li className="flex items-center gap-3 text-sm font-medium">
                              <span className="h-1.5 w-1.5 bg-red" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 lg:min-w-[30rem]">
                        <div className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">{s.stack.join(" · ")}</div>
                        <TLink href="/services" className="text-[0.7rem] font-bold uppercase tracking-[0.14em]">
                          <span className="roll" data-text="Explore lane">
                            <span>Explore lane</span>
                          </span>
                        </TLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-16 border-y border-line py-5 sm:mt-24">
        <Marquee
          items={marqueeTech}
          duration={46}
          itemClass="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold tracking-[-0.04em]"
          separator={<span className="mono text-xs text-muted">/</span>}
        />
      </div>
    </section>
  );
}
