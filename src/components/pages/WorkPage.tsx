"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ArrowDownRight, Lock } from "lucide-react";
import { gsap, Flip, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui";
import { Cover, Scramble } from "@/components/kit";
import { projects, type Project, type WorkType } from "@/data/projects";

const BASE_FILTERS: ("All" | WorkType)[] = ["All", "Web", "App", "SaaS"];
const HAS_PRODUCTS = projects.some((p) => p.types.includes("Product"));
const FILTERS: ("All" | WorkType)[] = HAS_PRODUCTS ? [...BASE_FILTERS, "Product"] : BASE_FILTERS;

const FILTER_LABELS: Record<"All" | WorkType, string> = {
  All: "All",
  Web: "Web",
  App: "Apps",
  SaaS: "SaaS",
  Product: "Products",
};

const href = (p: Project) => (p.flagship ? `/graduation/${p.slug}` : `/work/${p.slug}`);

function spanClass(p: Project, index: number, all: boolean) {
  if (all && p.slug === "rafiq") return "md:col-span-7";
  if (all && p.slug === "omni") return "md:col-span-5";
  return index % 3 === 0 ? "md:col-span-7" : index % 3 === 1 ? "md:col-span-5" : "md:col-span-6";
}

function WorkCard({ p, index, all }: { p: Project; index: number; all: boolean }) {
  const n = String(projects.indexOf(p) + 1).padStart(2, "0");
  const isLead = all && (p.slug === "rafiq" || p.slug === "omni");
  const cardContent = (
    <article className={`h-full rounded-[var(--r-lg)] border border-line bg-card p-2.5 transition-colors duration-500 sm:p-3 ${p.locked ? "opacity-90" : "group-hover:border-line-strong"}`}>
        <div
          className={`frame relative overflow-hidden ${isLead ? "aspect-[1.38/1] sm:aspect-[1.48/1]" : "aspect-[1.32/1] sm:aspect-[1.48/1]"}`}
        >
          <div data-wimg className="absolute inset-[-7%_0] will-change-transform">
            <Cover
              p={p}
              eager={index < 2}
              className={p.locked ? "brightness-75 grayscale-[20%]" : "transition-transform duration-[1.2s] [transition-timing-function:var(--ease)] group-hover:scale-[1.045]"}
            />
          </div>
          <div
            aria-hidden
            className={`absolute inset-0 transition-colors duration-500 ${p.locked ? "bg-black/35" : "bg-black/10 group-hover:bg-black/20"}`}
          />
          <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:inset-x-5 sm:top-5">
            <div className="flex flex-wrap gap-1.5">
              {p.flagship && (
                <span className="mono rounded-full bg-red px-3 py-1.5 text-[0.56rem] font-bold uppercase tracking-[0.15em] text-[var(--on-red)]">
                  Graduation project
                </span>
              )}
              <span className="mono inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-[0.56rem] uppercase tracking-[0.15em] text-white/90 backdrop-blur-md">
                {p.locked && <Lock size={10} className="text-red" />}
                {p.locked ? (
                  <>
                    <span>Under Construction</span>
                    <span className="opacity-45">·</span>
                    <span className="ar text-[0.65rem] font-semibold tracking-normal">تحت الإنشاء</span>
                  </>
                ) : (
                  p.status
                )}
              </span>
            </div>
            <span className="mono hidden rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[0.56rem] uppercase tracking-[0.15em] text-white/80 backdrop-blur-md sm:inline-flex">
              File / {n}
            </span>
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
            <div className="flex flex-wrap gap-1.5">
              {p.types.map((type) => (
                <span
                  key={type}
                  className="mono rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[0.54rem] uppercase tracking-[0.14em] text-white/85 backdrop-blur-md"
                >
                  {type}
                </span>
              ))}
            </div>
            {p.locked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-2 text-[0.56rem] font-bold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
                <Lock size={12} className="text-red" />
                Soon
              </span>
            ) : (
              <span className="grid size-10 shrink-0 translate-y-2 place-items-center rounded-full bg-[var(--red)] text-[var(--on-red)] opacity-0 transition duration-500 [transition-timing-function:var(--ease)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <ArrowUpRight size={17} />
              </span>
            )}
          </div>
        </div>

        <div className="flex h-full flex-col px-3 pb-3 pt-5 sm:px-4 sm:pb-4 sm:pt-6">
          <div className="flex items-center justify-between gap-3">
            <span className="mono text-[0.62rem] uppercase tracking-[0.17em] text-muted">
              {p.flagship ? "Graduation build" : "Selected build"}
            </span>
            <span className="mono text-[0.62rem] uppercase tracking-[0.15em] text-muted">
              {p.year}
            </span>
          </div>
          <div className="mt-3 flex items-start justify-between gap-3">
            <h2 className="font-display text-[clamp(1.75rem,3vw,3rem)] font-extrabold leading-[0.94] tracking-[-0.055em]">
              <Scramble text={p.title} />
            </h2>
            {p.locked ? (
              <Lock aria-hidden size={18} className="mt-1 shrink-0 text-red/80" />
            ) : (
              <ArrowUpRight
                aria-hidden
                size={19}
                className="mt-1 shrink-0 text-muted transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-red"
              />
            )}
          </div>
          <p className="mt-3 max-w-[48ch] text-[0.94rem] leading-relaxed text-muted">{p.tagline}</p>
          <div className="mt-5 border-t border-line pt-4">
            <div className="mono text-[0.55rem] uppercase tracking-[0.17em] text-muted">
              Built into the product
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-fg/85">{p.highlights[0]}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.stack.slice(0, 4).map((t) => (
              <span
                key={t}
                className="mono rounded-full border border-line px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.1em] text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
  );

  if (p.locked) {
    return (
      <div
        data-wcard
        data-flip-id={p.slug}
        aria-disabled="true"
        className={`relative block h-full cursor-not-allowed select-none ${spanClass(p, index, all)}`}
      >
        {cardContent}
      </div>
    );
  }

  return (
    <TLink
      href={href(p)}
      data-wcard
      data-flip-id={p.slug}
      data-cursor="VIEW"
      className={`group relative block h-full ${spanClass(p, index, all)}`}
      aria-label={`Open ${p.title} project case`}
    >
      {cardContent}
    </TLink>
  );
}

export function WorkPage() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [type, setType] = useState<"All" | WorkType>("All");
  const flipState = useRef<Flip.FlipState | null>(null);
  const shown = useMemo(
    () => (type === "All" ? projects : projects.filter((p) => p.types.includes(type))),
    [type],
  );
  const counts = useMemo(
    () =>
      Object.fromEntries(
        FILTERS.map((f) => [
          f,
          f === "All"
            ? projects.length
            : projects.filter((p) => p.types.includes(f as WorkType)).length,
        ]),
      ),
    [],
  );
  const tech = useMemo(() => new Set(projects.flatMap((p) => p.stack)).size, []);
  const all = type === "All";

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (!t || !(FILTERS as string[]).includes(t)) return;
    const id = requestAnimationFrame(() => setType(t as WorkType));
    return () => cancelAnimationFrame(id);
  }, []);

  const pick = (f: "All" | WorkType) => {
    if (f === type) return;
    if (grid.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(grid.current.querySelectorAll("[data-wcard]"));
    }
    setType(f);
    const u = new URL(window.location.href);
    if (f === "All") u.searchParams.delete("type");
    else u.searchParams.set("type", f);
    window.history.replaceState(null, "", u);
  };

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      el.querySelectorAll<HTMLElement>("[data-wcard]").forEach((c) => {
        const image = c.querySelector<HTMLElement>("[data-wimg]");
        if (image) {
          gsap.fromTo(
            image,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
      const st = flipState.current;
      if (st && grid.current) {
        flipState.current = null;
        Flip.from(st, {
          targets: grid.current.querySelectorAll("[data-wcard]"),
          duration: 0.82,
          ease: "expo.inOut",
          stagger: 0.025,
          absolute: true,
          nested: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { opacity: 0, y: 42 },
              { opacity: 1, y: 0, duration: 0.68, ease: "expo.out", stagger: 0.045 },
            ),
          onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.3 }),
          onComplete: () => ScrollTrigger.refresh(),
        });
      }
    },
    { dependencies: [type], scope: root, revertOnUpdate: true },
  );

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el.querySelectorAll("[data-wcard] article"),
        { clipPath: "inset(9% 0 0 round 28px)", opacity: 0 },
        {
          clipPath: "inset(0% 0 0 round 28px)",
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: grid.current, start: "top 85%", once: true },
        },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-stat]"),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: el.querySelector("[data-stats]"), start: "top 88%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative pb-[clamp(4rem,8vw,7rem)]">
      <div className="wrap">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-6 border-b border-line py-5 sm:mb-9 sm:py-6">
          <div>
            <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
              Browse the archive
            </span>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              Start with the kind of product closest to your brief. Each project opens into its challenge, approach and shipped details.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:items-end">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by type">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={type === f}
                  data-active={type === f}
                  onClick={() => pick(f)}
                  className="chip gap-2"
                >
                  <span>{FILTER_LABELS[f]}</span>
                  <span className="mono text-[0.58rem] opacity-85">
                    {String(counts[f]).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
            <span
              className="mono text-[0.58rem] uppercase tracking-[0.16em] text-muted"
              aria-live="polite"
            >
              Showing <span className="text-fg">{String(shown.length).padStart(2, "0")}</span> /{" "}
              {String(projects.length).padStart(2, "0")} projects
            </span>
          </div>
        </div>

        <div ref={grid} id="archive-grid" className="grid items-stretch gap-4 md:grid-cols-12 md:gap-5">
          {shown.map((p, i) => (
            <WorkCard key={p.slug} p={p} index={i} all={all} />
          ))}
        </div>

        <div
          data-stats
          className="mt-[clamp(4rem,8vw,7rem)] overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface/70"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 py-5 sm:px-7">
            <div>
              <span className="mono text-[0.59rem] uppercase tracking-[0.2em] text-muted">
                The range
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-[-0.045em] sm:text-3xl">
                One team, several kinds of hard.
              </h2>
            </div>
            <Button href="/contact" variant="red">
              Start a project
            </Button>
          </div>
          <div className="grid grid-cols-2 divide-x divide-y divide-line md:grid-cols-4 md:divide-y-0">
            {[
              [String(projects.length).padStart(2, "0"), "Projects in the archive"],
              [String(projects.filter((p) => p.flagship).length).padStart(2, "0"), "Graduation builds"],
              [
                String(projects.filter((p) => /live|production/i.test(p.status)).length).padStart(2, "0"),
                "Live or in production",
              ],
              [String(tech).padStart(2, "0"), "Technologies in use"],
            ].map(([v, l], i) => (
              <div
                key={l}
                data-stat
                className={`flex min-h-32 flex-col justify-between p-5 sm:min-h-36 sm:p-7 ${i === 0 ? "ink" : ""}`}
              >
                <span className="mono text-[0.56rem] uppercase tracking-[0.16em] opacity-60">{l}</span>
                <span className="flex items-end justify-between gap-3">
                  <span className="num-xl text-[clamp(2.9rem,5vw,4.8rem)]">{v}</span>
                  <ArrowDownRight size={17} className="mb-1 text-red" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
