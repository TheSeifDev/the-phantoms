"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, Flip, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Cover, Hud, Scramble } from "@/components/kit";
import { projects, type Project, type WorkType } from "@/data/projects";

const FILTERS: ("All" | WorkType)[] = ["All", "Web", "App", "SaaS"];
const href = (p: Project) => (p.flagship ? `/flagship/${p.slug}` : `/work/${p.slug}`);
const SPAN = ["md:col-span-7", "md:col-span-5", "md:col-span-12"];
const ASPECT = ["aspect-[4/3] md:aspect-auto md:h-[clamp(20rem,36vw,33rem)]", "aspect-[4/3] md:aspect-auto md:h-[clamp(20rem,36vw,33rem)]", "aspect-[4/3] md:aspect-auto md:h-[clamp(20rem,34vw,31rem)]"];

function Card({ p, i }: { p: Project; i: number }) {
  const k = i % 3;
  return (
    <TLink href={href(p)} data-wcard data-flip-id={p.slug} data-cursor="VIEW" data-scramble className={`group relative block ${SPAN[k]}`}>
      <div className={`frame relative ${ASPECT[k]}`}>
        <div data-wimg className="absolute inset-[-8%_0] will-change-transform">
          <Cover p={p} eager={i < 2} className="transition-transform duration-[1.2s] [transition-timing-function:var(--ease)] group-hover:scale-[1.05]" />
        </div>
        <span aria-hidden className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/15" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {p.flagship && <span className="mono rounded-full bg-red px-3 py-1 text-[0.56rem] uppercase tracking-[0.16em] text-white">Flagship</span>}
          <span className="mono rounded-full bg-black/45 px-3 py-1 text-[0.56rem] uppercase tracking-[0.16em] text-white/85 backdrop-blur">{p.types.join(" / ")}</span>
        </div>
        <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-[#e8ebf0] text-[#080a0e] opacity-0 transition duration-500 [transition-timing-function:var(--ease)] group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
        <Hud className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="mt-4 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-1 px-1">
        <span className="mono text-[0.66rem] text-red">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
        <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.5rem)] font-extrabold leading-none tracking-[-0.05em]">
          <Scramble text={p.title} />
        </h3>
        <span className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">{p.year}</span>
        <span />
        <p className="col-span-2 text-[0.95rem] leading-relaxed text-muted">{p.tagline}</p>
      </div>
      <div className="grid grid-rows-[0fr] px-1 transition-[grid-template-rows] duration-700 [transition-timing-function:var(--ease)] group-hover:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <div className="flex flex-wrap gap-1.5 pl-9 pt-3">
            {p.stack.slice(0, 5).map((t) => (
              <span key={t} className="mono rounded-full border border-line px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.12em] text-muted">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </TLink>
  );
}

export function WorkPage() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [type, setType] = useState<"All" | WorkType>("All");
  const flipState = useRef<Flip.FlipState | null>(null);
  const shown = useMemo(() => (type === "All" ? projects : projects.filter((p) => p.types.includes(type))), [type]);
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((f) => [f, f === "All" ? projects.length : projects.filter((p) => p.types.includes(f as WorkType)).length])), []);
  const tech = useMemo(() => new Set(projects.flatMap((p) => p.stack)).size, []);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (!t || !(FILTERS as string[]).includes(t)) return;
    const id = requestAnimationFrame(() => setType(t as WorkType));
    return () => cancelAnimationFrame(id);
  }, []);

  const pick = (f: "All" | WorkType) => {
    if (f === type) return;
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.querySelectorAll("[data-wcard]"));
    setType(f);
    const u = new URL(window.location.href);
    if (f === "All") u.searchParams.delete("type");
    else u.searchParams.set("type", f);
    window.history.replaceState(null, "", u);
  };

  // parallax inside covers (re-built when the list changes)
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      el.querySelectorAll<HTMLElement>("[data-wcard]").forEach((c) => {
        gsap.fromTo(c.querySelector("[data-wimg]"), { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
      });
      const st = flipState.current;
      if (st && grid.current) {
        flipState.current = null;
        Flip.from(st, {
          targets: grid.current.querySelectorAll("[data-wcard]"),
          duration: 0.9,
          ease: "expo.inOut",
          stagger: 0.03,
          absolute: true,
          nested: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.05 }),
          onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.4 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      }
    },
    { dependencies: [type], scope: root, revertOnUpdate: true },
  );

  // first reveal
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-wcard] .frame"), { clipPath: "inset(18% 0% 0% 0% round 32px)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1, duration: 1.3, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: grid.current, start: "top 85%", once: true } });
      gsap.fromTo(el.querySelectorAll("[data-stat]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el.querySelector("[data-stats]"), start: "top 85%", once: true } });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative pb-[clamp(4rem,8vw,7rem)]">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter work">
            {FILTERS.map((f) => (
              <button key={f} type="button" role="tab" aria-selected={type === f} data-active={type === f} onClick={() => pick(f)} className="chip glass gap-2">
                <span>{f}</span>
                <span className="mono text-[0.6rem] opacity-60">{counts[f]}</span>
              </button>
            ))}
          </div>
          <span className="mono hidden text-[0.62rem] uppercase tracking-[0.18em] text-muted sm:block">
            Showing <span className="text-fg">{String(shown.length).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div ref={grid} className="mt-8 grid gap-x-3 gap-y-12 md:grid-cols-12">
          {shown.map((p, i) => (
            <Card key={p.slug} p={p} i={i} />
          ))}
        </div>

        <div data-stats className="mt-[clamp(4rem,8vw,7rem)] grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            [String(projects.length).padStart(2, "0"), "Products in the archive"],
            [String(projects.filter((p) => p.flagship).length).padStart(2, "0"), "Flagship systems"],
            [String(projects.filter((p) => /live|production/i.test(p.status)).length).padStart(2, "0"), "Live or in production"],
            [String(tech), "Technologies shipped"],
          ].map(([v, l], i) => (
            <div key={l} data-stat className={`flex aspect-[5/4] flex-col justify-between rounded-[var(--r)] p-6 ${i === 0 ? "ink text-[#e8ebf0]" : "card"}`}>
              <span className="mono text-[0.6rem] uppercase tracking-[0.18em] opacity-60">{l}</span>
              <span className="num-xl slant text-[clamp(3.4rem,6vw,5.6rem)]">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
