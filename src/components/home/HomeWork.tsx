"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Cover, Hud, Scramble, SectionHead } from "@/components/kit";
import { projects } from "@/data/projects";

const list = projects.filter((p) => !p.flagship);

export function HomeWork() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const prev = useRef(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const rows = gsap.utils.toArray<HTMLElement>("[data-row]", el);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        rows.forEach((row, i) =>
          ScrollTrigger.create({ trigger: row, start: "top 58%", end: "bottom 58%", onToggle: (s) => s.isActive && setActive(i) }),
        );
      });
      if (!prefersReducedMotion()) {
        gsap.fromTo(rows, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el.querySelector("[data-rows]"), start: "top 85%", once: true } });
        gsap.fromTo(el.querySelectorAll("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: "expo.inOut", stagger: 0.08, scrollTrigger: { trigger: el.querySelector("[data-rows]"), start: "top 85%", once: true } });
      }
      return () => mm.revert();
    },
    { scope: root },
  );

  // swap preview with a vertical shutter
  useEffect(() => {
    const el = root.current;
    if (!el || prev.current === active) return;
    const plates = el.querySelectorAll<HTMLElement>("[data-plate]");
    const from = plates[prev.current];
    const to = plates[active];
    const down = active > prev.current;
    prev.current = active;
    if (!to) return;
    gsap.set(plates, { zIndex: 0 });
    gsap.set(from, { zIndex: 1 });
    gsap.set(to, { zIndex: 2 });
    if (prefersReducedMotion()) {
      gsap.set(to, { clipPath: "inset(0% 0% 0% 0%)" });
      return;
    }
    gsap.fromTo(to, { clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut", overwrite: true });
    gsap.fromTo(to.querySelector("[data-plate-img]"), { scale: 1.25, yPercent: down ? 8 : -8 }, { scale: 1, yPercent: 0, duration: 1.3, ease: "expo.out" });
    gsap.fromTo(el.querySelectorAll("[data-meta] > *"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "expo.out", stagger: 0.05 });
  }, [active]);

  const p = list[active];

  return (
    <section ref={root} id="work" data-section="Work" className="relative sec-pad">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Selected work"
          title={
            <>
              Things we <span className="slant text-red">shipped.</span>
            </>
          }
          aside={
            <TLink href="/work" className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-fg">
              <span className="roll" data-text="Full archive">
                <span>Full archive</span>
              </span>
              <ArrowUpRight size={15} className="text-red" />
            </TLink>
          }
        />
        <div className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-12">
          <div data-rows className="lg:col-span-7">
            <div className="mono hidden grid-cols-[3rem_1fr_7rem_4rem] gap-4 pb-3 text-[0.6rem] uppercase tracking-[0.18em] text-muted sm:grid">
              <span>No.</span>
              <span>Project</span>
              <span>Type</span>
              <span className="text-right">Year</span>
            </div>
            {list.map((w, i) => {
              const on = i === active;
              return (
                <div key={w.slug} data-row className="relative">
                  <span data-rule className="block h-px origin-left bg-line" />
                  <TLink
                    href={`/work/${w.slug}`}
                    data-cursor="VIEW"
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative grid grid-cols-[2.4rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[3rem_1fr_7rem_4rem] sm:py-8"
                  >
                    <span className={`mono text-[0.7rem] transition-colors duration-500 ${on ? "text-fg" : "text-muted"}`}>0{i + 1}</span>
                    <span className="min-w-0">
                      <span
                        className={`font-display block truncate text-[clamp(2rem,4.4vw,4.4rem)] font-extrabold leading-[0.95] tracking-[-0.05em] transition-all duration-700 [transition-timing-function:var(--ease)] ${
                          on ? "translate-x-0 text-fg lg:translate-x-4" : "text-fg lg:text-fg/30"
                        }`}
                      >
                        <Scramble text={w.title} />
                      </span>
                      <span className="mt-2 block truncate text-sm text-muted">{w.tagline}</span>
                    </span>
                    <span className="mono hidden text-[0.62rem] uppercase tracking-[0.14em] text-muted sm:block">{w.types.join(" / ")}</span>
                    <span className="mono flex items-center justify-end gap-2 text-[0.7rem] text-muted">
                      <span className="hidden sm:inline">{w.year}</span>
                      <ArrowUpRight size={18} className={`transition-all duration-500 ${on ? "rotate-45 text-red" : ""}`} />
                    </span>
                    <span aria-hidden className={`absolute -left-3 top-1/2 hidden h-[60%] w-[3px] -translate-y-1/2 origin-center bg-red transition-transform duration-500 lg:block ${on ? "scale-y-100" : "scale-y-0"}`} />
                  </TLink>
                  <div className="frame mb-6 aspect-[3/2] lg:hidden">
                    <Cover p={w} />
                  </div>
                </div>
              );
            })}
            <span className="block h-px bg-line" />
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="frame aspect-[4/3.3]">
                {list.map((w, i) => (
                  <div
                    key={w.slug}
                    data-plate
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", zIndex: i === 0 ? 2 : 0 }}
                  >
                    <div data-plate-img className="absolute inset-0">
                      <Cover p={w} />
                    </div>
                  </div>
                ))}
                <Hud className="z-10" />
                <div className="mono absolute right-5 top-5 z-10 rounded-[var(--r-sm)] border border-white/15 bg-[#050505]/90 px-3 py-1.5 text-[0.6rem] tracking-[0.18em] text-white">
                  {String(active + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                </div>
              </div>
              <div data-meta className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <div className="font-display text-2xl font-bold tracking-[-0.04em]">{p.title}</div>
                  <div className="mono mt-1 text-[0.62rem] uppercase tracking-[0.16em] text-muted">{p.status}</div>
                </div>
                <div className="flex max-w-[60%] flex-wrap justify-end gap-1.5">
                  {p.stack.slice(0, 4).map((t) => (
                    <span key={t} className="chip !h-7 !px-3 !text-[0.56rem]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
