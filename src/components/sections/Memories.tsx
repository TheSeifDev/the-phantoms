"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Draggable } from "gsap/Draggable";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Fade, Label, Reveal } from "@/components/ui";
import { Logo } from "@/components/ui/Brand";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useLenis } from "@/lib/lenis";

if (typeof window !== "undefined") gsap.registerPlugin(Draggable);

const CAPTIONS = ["Night shift", "First demo", "RAFIQ v0.1", "Hackathon", "Team photo", "Alexandria"];
const DATES = ["NOV 2025", "DEC 2025", "JAN 2026", "FEB 2026", "MAR 2026", "APR 2026"];
const ROTATIONS = [-5, 3.5, -2.5, 5, -3, 2];
const POSITIONS = [
  "sm:left-[4%] sm:top-[12%]",
  "sm:left-[31%] sm:top-[2%]",
  "sm:left-[58%] sm:top-[17%]",
  "sm:left-[17%] sm:top-[51%]",
  "sm:left-[42%] sm:top-[47%]",
  "sm:left-[73%] sm:top-[58%]",
];
const WIDTHS = ["sm:w-[17rem]", "sm:w-[16rem]", "sm:w-[18rem]", "sm:w-[15rem]", "sm:w-[17rem]", "sm:w-[15.5rem]"];

type Frame = { src?: string; index: number };

function Placeholder() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(145deg,#16161b,#050505)]">
      <div className="absolute inset-0 grid place-items-center"><Logo size={64} className="opacity-40 grayscale brightness-200" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
    </div>
  );
}

function Lightbox({ open, photos, onClose, onChange }: { open: number | null; photos: string[]; onClose: () => void; onChange: (index: number) => void }) {
  if (open === null || photos.length === 0) return null;
  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4" role="dialog" aria-modal="true" aria-label="Memory photo" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photos[open % photos.length]} alt="Phantoms memory" className="max-h-[86vh] max-w-[92vw] rounded-[1.5rem] object-contain" onClick={(event) => event.stopPropagation()} />
      <button type="button" aria-label="Close" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-red" onClick={onClose}><X size={18} /></button>
      {photos.length > 1 && <>
        <button type="button" aria-label="Previous" className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-red" onClick={() => onChange((open - 1 + photos.length) % photos.length)}><ChevronLeft size={20} /></button>
        <button type="button" aria-label="Next" className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-red" onClick={() => onChange((open + 1) % photos.length)}><ChevronRight size={20} /></button>
      </>}
    </div>
  );
}

function MemoryFrame({ frame, onOpen, frameRef }: { frame: Frame; onOpen: (index: number) => void; frameRef: (node: HTMLElement | null) => void }) {
  const rotation = ROTATIONS[frame.index];
  const style = { transform: `rotate(${rotation}deg)`, zIndex: frame.index + 1, ["--depth" as string]: `${(frame.index % 3) + 1}` } as CSSProperties;
  return (
    <article ref={frameRef} data-memory-frame data-memory-depth={frame.index % 3 + 1} style={style} className={`group relative w-[calc(50vw-1.35rem)] shrink-0 cursor-grab select-none rounded-[0.35rem] bg-[#F4F4F6] p-2 pb-9 text-[#050505] shadow-[0_22px_50px_-20px_rgba(0,0,0,.75)] transition-shadow duration-500 hover:z-30 active:cursor-grabbing sm:absolute ${POSITIONS[frame.index]} ${WIDTHS[frame.index]}`}>
      <span aria-hidden className="absolute -top-2 left-[16%] h-5 w-20 rotate-[-5deg] bg-red/80" />
      <button type="button" disabled={!frame.src} onClick={(event) => { const node = event.currentTarget.closest<HTMLElement>("[data-memory-frame]"); if (frame.src && !node?.dataset.dragged) onOpen(frame.index); }} className="relative block aspect-[1.12] w-full overflow-hidden rounded-[0.18rem] bg-[#050505] text-left" aria-label={frame.src ? "Open memory photo" : "Memory placeholder"}>
        {frame.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={frame.src} alt="Phantoms memory" draggable={false} className="h-full w-full object-cover grayscale-[0.08] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <Placeholder />
        )}
      </button>
      <div className="mt-2 flex items-center justify-between gap-2 px-1"><span className="serif-i text-[1.15rem] leading-none">{CAPTIONS[frame.index]}</span><span className="mono text-[0.48rem] uppercase tracking-[0.15em] text-ink/45">PH / 0{frame.index + 1}</span></div>
      {frame.index === 2 && <span className="absolute -right-4 top-[28%] rotate-12 rounded-full bg-red px-2.5 py-1 text-[0.53rem] font-bold uppercase tracking-[0.16em] text-white shadow-lg">keep this</span>}
    </article>
  );
}

function FilmFrame({ frame, onOpen }: { frame: Frame; onOpen: (index: number) => void }) {
  return (
    <article data-film-frame className="group w-[min(78vw,38rem)] shrink-0 snap-start">
      <button type="button" disabled={!frame.src} onClick={() => frame.src && onOpen(frame.index)} className="relative block aspect-[1.28] w-full overflow-hidden rounded-[1.45rem] border border-line bg-card text-left transition duration-500 hover:-translate-y-0.5 hover:border-line-strong" aria-label={frame.src ? `Open ${CAPTIONS[frame.index]} memory` : "Memory placeholder"}>
        {frame.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={frame.src} alt={CAPTIONS[frame.index]} draggable={false} className="h-full w-full object-cover grayscale-[0.08] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <Placeholder />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white"><span className="font-display text-2xl font-extrabold tracking-[-0.06em] sm:text-3xl">{CAPTIONS[frame.index]}</span><span className="mono text-[0.6rem] tracking-[0.16em] text-white/60">{DATES[frame.index]}</span></span>
      </button>
      <div className="mt-4 flex items-start justify-between gap-4"><p className="max-w-[26ch] text-sm leading-relaxed text-muted">A frame from the people, prototypes and late nights behind the work.</p><span className="mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">0{frame.index + 1} / 06</span></div>
    </article>
  );
}

export function Memories({ photos = [], full = false, heading = true, index = "08" }: { photos?: string[]; full?: boolean; heading?: boolean; index?: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<HTMLElement[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const lenis = useLenis();
  const frames = useMemo<Frame[]>(() => Array.from({ length: 6 }, (_, index) => ({ src: photos[index], index })), [photos]);
  const realPhotos = photos.slice(0, 6);

  useEffect(() => {
    if (open === null) return;
    lenis.get()?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight" && realPhotos.length) setOpen((value) => value === null ? null : (value + 1) % realPhotos.length);
      if (event.key === "ArrowLeft" && realPhotos.length) setOpen((value) => value === null ? null : (value - 1 + realPhotos.length) % realPhotos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); lenis.get()?.start(); };
  }, [open, realPhotos.length, lenis]);

  useEffect(() => {
    if (full || !stage.current) return;
    const instances = frameRefs.current.filter(Boolean).flatMap((frame) => Draggable.create(frame, { type: "x,y", bounds: stage.current!, edgeResistance: 0.78, onDragStart: () => frame.dataset.dragged = "true", onDragEnd: () => window.setTimeout(() => delete frame.dataset.dragged, 60) }));
    return () => instances.forEach((instance) => instance.kill());
  }, [frames, full]);

  useGSAP(() => {
    const nodes = gsap.utils.toArray<HTMLElement>(full ? "[data-film-frame]" : "[data-memory-frame]");
    if (prefersReducedMotion()) { gsap.set(nodes, { opacity: 1 }); return; }
    if (full) {
      gsap.fromTo(nodes, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.9, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: stage.current, start: "top 84%", once: true } });
      return;
    }
    /* Entrance: short, soft drop with a gentle settle (no bounce, never outside the section) */
    nodes.forEach((node, index) => {
      gsap.fromTo(node, { opacity: 0, y: -36, rotation: ROTATIONS[index] - 5 }, {
        opacity: 1, y: 0, rotation: ROTATIONS[index], duration: 1.1, ease: "expo.out", delay: index * 0.07,
        scrollTrigger: { trigger: stage.current, start: "top 84%", once: true },
      });
    });
    /* Depth parallax on the wrapper only, so it never fights the mouse drag (which moves the frame) */
    const mm = gsap.matchMedia();
    mm.add("(min-width: 640px)", () => {
      nodes.forEach((node, index) => gsap.to(node.parentElement, { yPercent: [-6, -10, -14][index % 3], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }));
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="memories" data-section="Memories" className={`grain-s relative overflow-hidden ${full ? "pb-24 pt-4" : "sec-pad"}`}>
      {heading && <div className="wrap mb-12"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><Label>{index} — Memories</Label><Reveal as="h2" className="font-display tight mt-6 text-[clamp(2.8rem,6vw,6rem)] font-extrabold">Moments we <span className="serif-i text-red">made</span> together.</Reveal><p className="ar mt-3 text-xl font-semibold">ذكريات الفريق.</p></div><Fade className="max-w-sm text-sm leading-relaxed text-muted">The people and nights that got Phantoms here. Drag a frame, tap a real photo.</Fade></div></div>}
      {full ? (
        <>
          <div className="wrap mb-8 flex items-end justify-between gap-4"><div><Label>Contact sheets / 2025—26</Label><p className="mt-3 max-w-md text-sm leading-relaxed text-muted">A moving record of the rooms, releases and rough edges that made the team.</p></div><span className="mono hidden text-[0.6rem] uppercase tracking-[0.18em] text-muted sm:block">Swipe to explore</span></div>
          <div ref={stage} className="no-scrollbar flex snap-x gap-5 overflow-x-auto px-[clamp(1rem,6vw,6rem)] pb-8 pt-4 sm:gap-7">{frames.map((frame) => <FilmFrame key={frame.index} frame={frame} onOpen={setOpen} />)}</div>
        </>
      ) : (
        <div ref={stage} className="relative mx-auto grid min-h-[40rem] max-w-6xl grid-cols-2 items-start gap-x-3 gap-y-8 px-4 py-8 sm:block sm:h-[38rem] sm:min-h-0 sm:px-8 sm:py-0">
          {frames.map((frame) => <div key={frame.index} className={`w-[calc(50vw-1.35rem)] shrink-0 sm:w-auto relative sm:absolute ${POSITIONS[frame.index]} ${WIDTHS[frame.index]}`}><MemoryFrame frame={frame} onOpen={setOpen} frameRef={(node) => { if (node) frameRefs.current[frame.index] = node; }} /></div>)}
        </div>
      )}
      <Lightbox open={open} photos={realPhotos} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}
