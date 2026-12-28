"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Flip, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Scramble } from "@/components/kit";
import { members, squads, type Member } from "@/data/projects";

const crew = members.filter((m) => !m.lead);

/* The original /team card — same structure, new 5-token identity */
function Card({ m, photo }: { m: Member; photo?: string }) {
  return (
    <TLink
      href={`/team/${m.slug}`}
      data-card
      data-flip-id={m.id}
      className="group relative flex flex-col overflow-hidden rounded-[var(--r)] border border-line bg-surface p-2 transition-colors duration-500 hover:border-red/45"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--r)-6px)] bg-[#050505]">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt={m.name}
            loading="lazy"
            className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <span className="font-display num-xl absolute -bottom-[0.12em] left-3 text-[clamp(4rem,7vw,6rem)] font-extrabold tracking-[-0.08em] text-[#F4F4F6]/[0.09] transition-colors duration-500 group-hover:text-[#F4F4F6]/20">
            {m.id.slice(3)}
          </span>
        )}
        <span
          aria-hidden
          className="sun pointer-events-none absolute bottom-[-30%] left-1/2 aspect-square h-[60%] -translate-x-1/2 translate-y-[40%] transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:translate-y-0"
        />
        <span className="mono absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[0.56rem] uppercase tracking-[0.16em] text-[#F4F4F6] backdrop-blur-md">
          {m.squad}
        </span>
      </div>
      <div className="flex items-end justify-between gap-2 px-2 pb-2 pt-4 sm:gap-3">
        <div className="min-w-0">
          <Scramble text={m.name} className="block truncate text-[0.86rem] font-bold tracking-[-0.01em] sm:text-[0.98rem]" />
          <span className="mono mt-1 block truncate text-[0.58rem] uppercase tracking-[0.14em] text-muted">
            {m.role}
          </span>
        </div>
        <span className="hidden h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-white sm:grid">
          <ArrowUpRight size={13} />
        </span>
      </div>
    </TLink>
  );
}

export function LegacyRoster({ photos = {} }: { photos?: Record<string, string> }) {
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [squad, setSquad] = useState("All");
  const flipState = useRef<Flip.FlipState | null>(null);
  const counts = useMemo(
    () => Object.fromEntries(squads.map((s) => [s.name, crew.filter((m) => m.squad === s.name).length])),
    [],
  );
  const shown = squad === "All" ? crew : crew.filter((m) => m.squad === squad);

  const pick = (s: string) => {
    if (s === squad) return;
    if (grid.current && !prefersReducedMotion()) {
      flipState.current = Flip.getState(grid.current.querySelectorAll("[data-card]"));
    }
    setSquad(s);
  };

  useGSAP(
    () => {
      const st = flipState.current;
      if (!st || !grid.current) return;
      flipState.current = null;
      Flip.from(st, {
        targets: grid.current.querySelectorAll("[data-card]"),
        duration: 0.75,
        ease: "expo.inOut",
        stagger: 0.012,
        absolute: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, scale: 0.85, y: 30 },
            { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "expo.out", stagger: 0.02 },
          ),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.35 }),
      });
    },
    { dependencies: [squad], scope: root },
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        grid.current?.querySelectorAll("[data-card]") ?? [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "expo.out",
          stagger: { each: 0.03, grid: "auto", from: "start" },
          scrollTrigger: { trigger: grid.current, start: "top 85%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mt-12">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by squad">
        {["All", ...squads.map((s) => s.name)].map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={squad === s}
            data-active={squad === s}
            onClick={() => pick(s)}
            className="chip gap-2"
          >
            <span>{s}</span>
            <span className="mono text-[0.6rem] opacity-60">{s === "All" ? crew.length : counts[s]}</span>
          </button>
        ))}
      </div>
      <div ref={grid} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {shown.map((m) => (
          <Card key={m.id} m={m} photo={photos[m.slug]} />
        ))}
      </div>
    </div>
  );
}
