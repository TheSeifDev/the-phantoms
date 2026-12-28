"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Draggable } from "gsap/Draggable";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Fade, Label, Reveal } from "@/components/ui";
import { Logo } from "@/components/ui/Brand";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useLenis } from "@/lib/lenis";

if (typeof window !== "undefined") gsap.registerPlugin(Draggable);

const CAPTIONS = ["Night shift", "First demo", "RAFIQ v0.1", "Hackathon", "Team photo", "Alexandria"];
const ROTATIONS = [-5, 3.5, -2.5, 5, -3, 2];
const POSITIONS = [
  "sm:left-[4%] sm:top-[12%]",
  "sm:left-[31%] sm:top-[3%]",
  "sm:left-[58%] sm:top-[18%]",
  "sm:left-[17%] sm:top-[52%]",
  "sm:left-[42%] sm:top-[48%]",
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
  return (
    <article
      ref={frameRef}
      data-memory-frame
      className={`group relative w-full shrink-0 cursor-grab select-none rounded-[0.35rem] bg-[#F4F4F6] p-2 pb-9 text-[#050505] shadow-[0_22px_50px_-20px_rgba(0,0,0,.75)] transition-shadow duration-500 hover:z-30 active:cursor-grabbing sm:absolute ${POSITIONS[frame.index]} ${WIDTHS[frame.index]}`}
    >
      <div data-par className="relative">
        <span aria-hidden className="absolute -top-3 left-[16%] z-10 h-5 w-20 rotate-[-5deg] bg-red/80" />
        <button
          type="button"
          disabled={!frame.src}
          onClick={(event) => {
            const node = event.currentTarget.closest<HTMLElement>("[data-memory-frame]");
            if (frame.src && !node?.dataset.dragged) onOpen(frame.index);
          }}
          className="relative block aspect-[1.12] w-full overflow-hidden rounded-[0.18rem] bg-[#050505] text-left"
          aria-label={frame.src ? "Open memory photo" : "Memory placeholder"}
        >
          {frame.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={frame.src} alt="Phantoms memory" draggable={false} loading="lazy" className="h-full w-full object-cover grayscale-[0.08] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
          ) : (
            <Placeholder />
          )}
        </button>
        <div className="mt-2 flex items-center justify-between gap-2 px-1">
          <span className="serif-i whitespace-nowrap text-[1.15rem] leading-none">{CAPTIONS[frame.index]}</span>
          <span className="mono hidden text-[0.48rem] uppercase tracking-[0.15em] text-ink/45 sm:inline">PH / 0{frame.index + 1}</span>
        </div>
        {frame.index === 2 && <span className="absolute -right-4 top-[28%] rotate-12 rounded-full bg-red px-2.5 py-1 text-[0.53rem] font-bold uppercase tracking-[0.16em] text-white shadow-lg">keep this</span>}
      </div>
    </article>
  );
}

export function Memories({ photos = [], heading = true, index = "08" }: { photos?: string[]; full?: boolean; heading?: boolean; index?: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<HTMLElement[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const lenis = useLenis();
  const frames = useMemo<Frame[]>(() => Array.from({ length: 6 }, (_, i) => ({ src: photos[i], index: i })), [photos]);
  const realPhotos = photos.slice(0, 6);

  useEffect(() => {
    if (open === null) return;
    lenis.get()?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight" && realPhotos.length) setOpen((v) => (v === null ? null : (v + 1) % realPhotos.length));
      if (event.key === "ArrowLeft" && realPhotos.length) setOpen((v) => (v === null ? null : (v - 1 + realPhotos.length) % realPhotos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); lenis.get()?.start(); };
  }, [open, realPhotos.length, lenis]);

  /* Draggable only on desktop, where frames are free-floating */
  useEffect(() => {
    if (!stage.current || !window.matchMedia("(min-width: 640px)").matches) return;
    const instances = frameRefs.current.filter(Boolean).flatMap((frame) =>
      Draggable.create(frame, {
        type: "x,y",
        bounds: stage.current!,
        edgeResistance: 0.78,
        onDragStart: () => { frame.dataset.dragged = "true"; },
        onDragEnd: () => window.setTimeout(() => { delete frame.dataset.dragged; }, 60),
      }),
    );
    return () => instances.forEach((instance) => instance.kill());
  }, [frames]);

  useGSAP(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-memory-frame]", el);
    if (prefersReducedMotion()) { gsap.set(nodes, { opacity: 1 }); return; }

    /* Entrance: soft drop with a gentle settle — no bounce, once */
    nodes.forEach((node, i) => {
      const par = node.querySelector("[data-par]");
      gsap.set(node, { opacity: 0 });
      gsap.set(par, { y: -70, rotation: ROTATIONS[i] - 7 });
      gsap.to(node, { opacity: 1, duration: 0.5, ease: "power2.out", delay: i * 0.07,
        scrollTrigger: { trigger: st, start: "top 82%", once: true } });
      gsap.to(par, { y: 0, rotation: ROTATIONS[i], duration: 1.05, ease: "expo.out", delay: i * 0.07,
        scrollTrigger: { trigger: st, start: "top 82%", once: true } });
    });

    /* Depth parallax on the inner wrapper only, so it never fights the drag */
    const mm = gsap.matchMedia();
    mm.add("(min-width: 640px)", () => {
      nodes.forEach((node, i) => {
        gsap.to(node.querySelector("[data-par]"), {
          yPercent: [-6, -10, -14][i % 3],
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} id="memories" data-section="Memories" className="grain-s relative overflow-hidden sec-pad">
      {heading && (
        <div className="wrap mb-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <Label>{index} — Memories</Label>
              <Reveal as="h2" className="font-display tight mt-6 text-[clamp(2.8rem,6vw,6rem)] font-extrabold">Moments we <span className="serif-i text-red">made</span> together.</Reveal>
              <p className="ar mt-3 text-xl font-semibold">ذكريات الفريق.</p>
            </div>
            <Fade className="max-w-sm text-sm leading-relaxed text-muted">The people and nights that got Phantoms here. Drag a frame to rearrange, tap a real photo.</Fade>
          </div>
        </div>
      )}

      <div
        ref={stage}
        className="relative mx-auto grid max-w-6xl grid-cols-2 items-start gap-x-3 gap-y-8 px-4 pb-6 pt-10 sm:block sm:h-[42rem] sm:min-h-0 sm:px-10 sm:py-0"
      >
        {frames.map((frame) => (
          <MemoryFrame key={frame.index} frame={frame} onOpen={setOpen} frameRef={(node) => { if (node) frameRefs.current[frame.index] = node; }} />
        ))}
      </div>

      <Lightbox open={open} photos={realPhotos} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}
