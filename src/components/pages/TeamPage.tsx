"use client";
import { useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, Flip, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Logo } from "@/components/ui/Brand";
import { Caption, Hud, Kanji, Orbit, Scramble, SectionHead } from "@/components/kit";
import { members, squads, type Member } from "@/data/projects";

const founder = members.find((m) => m.lead)!;
const crew = members.filter((m) => !m.lead);
const SQUAD_JP: Record<string, string> = { Web: "網", Apps: "器", "AI & Data": "知", Hardware: "鉄", Design: "形", Platform: "基" };

/* ───────── Founder spotlight ───────── */
function Founder({ photo }: { photo?: string }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const panel = el.querySelector("[data-panel]");
      gsap.fromTo(panel, { clipPath: "inset(14% 10% 14% 10% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 30%", scrub: 0.6 } });
      gsap.fromTo(el.querySelectorAll("[data-fi]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 60%", once: true } });
      gsap.to(el.querySelector("[data-fo]"), { rotate: 30, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="relative pb-[clamp(4rem,8vw,7rem)]">
      <div className="wrap">
        <div data-panel className="ink relative overflow-hidden rounded-[var(--r-lg)] text-[#e8ebf0]">
          <div className="grid lg:grid-cols-12">
            <div className="relative grid min-h-[22rem] place-items-center overflow-hidden p-10 lg:col-span-5 lg:min-h-[36rem]">
              <span aria-hidden className="sun absolute right-[16%] top-[14%] h-14 w-14" />
              <div data-fo className="aspect-square w-[min(72%,22rem)] text-white">
                <Orbit className="h-full w-full" inset="17%">
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt={founder.name} className="h-full w-full rounded-full object-cover" />
                  ) : (
                    <Logo size={220} className="!h-full !w-full" />
                  )}
                </Orbit>
              </div>
              <Kanji className="absolute bottom-8 left-8 text-[1.4rem] text-white/20">創設</Kanji>
              <Hud />
            </div>
            <div className="flex flex-col justify-between gap-10 border-t border-white/10 p-7 sm:p-10 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-14">
              <div data-fi className="flex items-start justify-between gap-6">
                <Caption lines={["Founder", "Technical lead"]} />
                <span className="mono text-[0.62rem] uppercase tracking-[0.18em] text-white/50">{founder.id} · {founder.squad}</span>
              </div>
              <div>
                <p data-fi className="script text-[clamp(1.8rem,3vw,2.6rem)] text-white/80">Design from the shadow</p>
                <h2 data-fi className="num-xl slant mt-4 text-[clamp(3.4rem,7.4vw,7.6rem)]">{founder.name}</h2>
                <p data-fi className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-white/65">{founder.bio}</p>
              </div>
              <div data-fi className="flex flex-wrap items-center gap-4">
                <TLink href={`/team/${founder.slug}`} className="btn btn-red" data-cursor="MEET">
                  <span>Full profile</span>
                  <span className="btn-icon"><ArrowUpRight size={16} /></span>
                </TLink>
                {founder.link && (
                  <a href={founder.link} target="_blank" rel="noreferrer" className="link-u mono text-[0.7rem] uppercase tracking-[0.14em] text-white/80">
                    {founder.linkLabel} ↗
                  </a>
                )}
                <span className="mono ml-auto text-[0.62rem] uppercase tracking-[0.18em] text-white/40">{founder.handle}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Roster with Flip filter ───────── */
function Card({ m, photo }: { m: Member; photo?: string }) {
  return (
    <TLink
      href={`/team/${m.slug}`}
      data-card
      data-flip-id={m.id}
      data-scramble
      className="group relative flex flex-col overflow-hidden rounded-[var(--r)] border border-line bg-surface p-2 transition-colors duration-500 hover:border-transparent"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--r)-6px)] bg-[#0e1219]">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt={m.name} loading="lazy" className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <>
            <span className="num-xl absolute -bottom-[0.12em] left-3 text-[clamp(4rem,7vw,6rem)] text-white/[0.09] transition-colors duration-500 group-hover:text-white/20">{m.id.slice(3)}</span>
            <span className="jp absolute right-4 top-3 text-[1.3rem] text-white/25">{SQUAD_JP[m.squad] ?? "影"}</span>
          </>
        )}
        <span aria-hidden className="sun absolute bottom-[-30%] left-1/2 h-[60%] w-auto aspect-square -translate-x-1/2 translate-y-[40%] transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:translate-y-0" />
        <span className="mono absolute left-3 top-3 rounded-full bg-black/40 px-2 py-1 text-[0.56rem] uppercase tracking-[0.16em] text-white/70 backdrop-blur">{m.squad}</span>
      </div>
      <div className="flex items-end justify-between gap-3 px-2 pb-2 pt-4">
        <div className="min-w-0">
          <Scramble text={m.name} className="block truncate text-[0.98rem] font-bold tracking-[-0.01em]" />
          <span className="mono mt-1 block truncate text-[0.58rem] uppercase tracking-[0.14em] text-muted">{m.role}</span>
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-white">
          <ArrowUpRight size={14} />
        </span>
      </div>
    </TLink>
  );
}

function Roster({ photos }: { photos: Record<string, string> }) {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [squad, setSquad] = useState("All");
  const flipState = useRef<Flip.FlipState | null>(null);
  const counts = useMemo(() => Object.fromEntries(squads.map((s) => [s.name, crew.filter((m) => m.squad === s.name).length])), []);
  const shown = squad === "All" ? crew : crew.filter((m) => m.squad === squad);

  const pick = (s: string) => {
    if (s === squad) return;
    if (grid.current && !prefersReducedMotion()) flipState.current = Flip.getState(grid.current.querySelectorAll("[data-card]"));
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
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "expo.out", stagger: 0.02 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.35 }),
      });
    },
    { dependencies: [squad], scope: root },
  );

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-card]"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: { each: 0.03, grid: "auto", from: "start" }, scrollTrigger: { trigger: grid.current, start: "top 85%", once: true } });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative sec-pad pt-0">
      <div className="wrap">
        <SectionHead
          index="02"
          label="The roster"
          title={<>Thirty-four <span className="slant text-red">phantoms.</span></>}
          aside={<p>Filter by track. Every card opens a profile — the people you talk to are the people who build.</p>}
        />
        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter by squad">
          {["All", ...squads.map((s) => s.name)].map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={squad === s}
              data-active={squad === s}
              onClick={() => pick(s)}
              className="chip glass gap-2"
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
    </section>
  );
}

/* ───────── Squads: pinned horizontal track ───────── */
function Squads() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = el.querySelector<HTMLElement>("[data-strack]")!;
        const dist = () => track.scrollWidth - window.innerWidth;
        const tw = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true } });
        gsap.to(el.querySelector("[data-sbar]"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, scrub: true } });
        el.querySelectorAll<HTMLElement>("[data-sq]").forEach((card) => {
          gsap.fromTo(card.querySelector("[data-sqn]"), { yPercent: 40 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tw, start: "left right", end: "right left", scrub: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} className="ink relative overflow-hidden text-[#e8ebf0]">
      <div className="flex min-h-[100svh] flex-col justify-center py-20">
        <div className="wrap flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-red">03</span>
              <span className="label">Six squads</span>
            </div>
            <h2 className="font-display tight mt-5 text-[clamp(2.6rem,5.6vw,5.6rem)] font-extrabold">
              One room, <span className="slant text-red">six</span> tracks.
            </h2>
          </div>
          <div className="hidden w-48 lg:block">
            <div className="mono mb-2 text-[0.6rem] uppercase tracking-[0.18em] text-white/45">Scroll →</div>
            <div className="h-px bg-white/15"><div data-sbar className="h-full origin-left scale-x-0 bg-red" /></div>
          </div>
        </div>
        <div data-strack className="mt-12 flex flex-col gap-3 px-[clamp(1.1rem,3.4vw,3.2rem)] lg:w-max lg:flex-row lg:gap-4 lg:pl-[max(3.2rem,calc((100vw-1480px)/2+3.2rem))] lg:pr-[6vw]">
          {squads.map((s, i) => {
            const ms = crew.filter((m) => m.squad === s.name);
            return (
              <article key={s.name} data-sq className="glass relative flex flex-col justify-between overflow-hidden rounded-[var(--r-lg)] border border-white/10 p-7 lg:h-[min(62vh,30rem)] lg:w-[min(34vw,27rem)]" style={{ background: "rgba(255,255,255,.035)" }}>
                <div className="flex items-start justify-between">
                  <span className="mono text-[0.66rem] text-red">0{i + 1}</span>
                  <span className="jp text-[2.6rem] leading-none text-white/15">{SQUAD_JP[s.name]}</span>
                </div>
                <div className="relative mt-16 lg:mt-0">
                  <span data-sqn className="num-xl pointer-events-none absolute -top-[0.9em] right-0 text-[clamp(5rem,9vw,8rem)] text-white/[0.06]">{String(ms.length).padStart(2, "0")}</span>
                  <h3 className="font-display slant text-[clamp(2.2rem,3.6vw,3.4rem)] font-extrabold tracking-[-0.05em]">{s.name}</h3>
                  <p className="mono mt-2 text-[0.66rem] uppercase tracking-[0.16em] text-white/50">{s.note}</p>
                  <div className="mt-6 flex items-center">
                    {ms.slice(0, 6).map((m, k) => (
                      <span key={m.id} className="mono -ml-2 grid h-9 w-9 place-items-center rounded-full border-2 border-[#080a0e] bg-[#232327] text-[0.56rem] text-white/70 first:ml-0" style={{ zIndex: 10 - k }}>
                        {m.id.slice(3)}
                      </span>
                    ))}
                    <span className="mono ml-3 text-[0.62rem] uppercase tracking-[0.14em] text-white/50">{ms.length} members</span>
                  </div>
                </div>
              </article>
            );
          })}
          <article className="relative flex flex-col justify-end overflow-hidden rounded-[var(--r-lg)] bg-red p-7 text-white lg:h-[min(62vh,30rem)] lg:w-[min(30vw,22rem)]">
            <p className="script text-[2.2rem] leading-none">Same vision,</p>
            <p className="font-display slant mt-2 text-[2.6rem] font-extrabold leading-none tracking-[-0.05em]">bigger impact.</p>
            <TLink href="/contact" className="mono mt-8 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em]">
              Work with us <ArrowUpRight size={14} />
            </TLink>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ───────── Memories band ───────── */
function MemoriesBand({ photos }: { photos: string[] }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-mf]"), { y: 80, rotate: (i) => (i % 2 ? 10 : -10), opacity: 0 }, { y: 0, rotate: (i) => [-6, 4, -2, 5, -4, 3][i] ?? 0, opacity: 1, duration: 1.2, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: el, start: "top 75%", once: true } });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="sec-pad">
      <div className="wrap">
        <TLink href="/memories" className="group card relative flex flex-col gap-10 overflow-hidden p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between" data-cursor="OPEN">
          <div>
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-red">04</span>
              <span className="label">Memories</span>
            </div>
            <h2 className="font-display tight mt-5 max-w-[11ch] text-[clamp(2.4rem,4.8vw,4.6rem)] font-extrabold">
              The frames between <span className="slant text-red">releases.</span>
            </h2>
            <span className="mono mt-6 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] transition group-hover:text-red">
              Open the album <ArrowUpRight size={14} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
          <div className="flex shrink-0 items-center justify-center pr-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} data-mf className="-ml-8 aspect-[3/4] w-[clamp(4.6rem,8vw,7rem)] rounded-[14px] border-[5px] border-surface bg-[#0e1219] first:ml-0 transition-transform duration-500 group-hover:-translate-y-2" style={{ transitionDelay: `${i * 30}ms` }}>
                {photos[i] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={photos[i]} alt="" loading="lazy" className="h-full w-full rounded-[9px] object-cover" />
                ) : (
                  <span className="jp grid h-full place-items-center text-[0.9rem] text-white/20">憶</span>
                )}
              </div>
            ))}
          </div>
        </TLink>
      </div>
    </section>
  );
}

export function TeamPage({ photos, memories }: { photos: Record<string, string>; memories: string[] }) {
  return (
    <>
      <Founder photo={photos[founder.slug]} />
      <Roster photos={photos} />
      <Squads />
      <MemoriesBand photos={memories} />
    </>
  );
}
