"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Fade, Label, Reveal } from "@/components/ui";
import { Logo } from "@/components/ui/Brand";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useLenis } from "@/lib/lenis";

const CAPTIONS = ["Night shift", "First demo", "RAFIQ v0.1", "Hackathon", "Team photo", "Alexandria"];
const ROTATIONS = [-6, 3.5, -2.5, 6, -3, 2.5];

/** Desktop pinboard slots: left %, top %, width */
const SLOT_CLS = [
  "lg:left-[0%] lg:top-[9%] lg:w-[15.5rem]",
  "lg:left-[34%] lg:top-[0%] lg:w-[16.5rem]",
  "lg:left-[67%] lg:top-[7%] lg:w-[15rem]",
  "lg:left-[17%] lg:top-[53%] lg:w-[15rem]",
  "lg:left-[50%] lg:top-[48%] lg:w-[16rem]",
  "lg:left-[80%] lg:top-[56%] lg:w-[15rem]",
];

type Frame = { src?: string; index: number };

function Placeholder({ index }: { index: number }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(120%_100%_at_30%_10%,#1d0a0b,#050505_60%)]">
      <div className="absolute inset-0 grid place-items-center">
        <Logo size={64} decorative className="opacity-35 grayscale brightness-200" />
      </div>
      <span className="mono absolute left-3 top-3 text-[0.5rem] tracking-[0.16em] text-[#F4F4F6]/40">
        FR {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute bottom-3 right-3 h-2 w-2 rounded-full bg-red" />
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

function Polaroid({ frame, onOpen }: { frame: Frame; onOpen: (index: number) => void }) {
  return (
    <button
      type="button"
      disabled={!frame.src}
      onClick={() => frame.src && onOpen(frame.index)}
      aria-label={frame.src ? `Open ${CAPTIONS[frame.index]} memory` : `${CAPTIONS[frame.index]} memory placeholder`}
      className="group relative block w-full select-none rounded-[0.5rem] bg-[#F4F4F6] p-2 pb-9 text-left text-[#050505] shadow-[0_30px_60px_-24px_rgba(0,0,0,.85)] transition-shadow duration-500 enabled:hover:shadow-[0_40px_80px_-28px_rgba(225,13,13,.5)]"
    >
      <span aria-hidden className="absolute left-[16%] top-0 h-5 w-20 -translate-y-1/2 rotate-[-4deg] bg-red/80" />
      <div className="relative aspect-[1.12] overflow-hidden rounded-[0.25rem] bg-[#050505]">
        {frame.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={frame.src} alt={CAPTIONS[frame.index]} draggable={false} loading="lazy" className="h-full w-full object-cover grayscale-[0.1] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <Placeholder index={frame.index} />
        )}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 px-1">
        <span className="serif-i whitespace-nowrap text-[0.88rem] leading-none sm:text-[1.15rem]">{CAPTIONS[frame.index]}</span>
        <span className="mono text-[0.48rem] uppercase tracking-[0.15em] text-[#050505]/45">PH / 0{frame.index + 1}</span>
      </div>
      {frame.index === 2 && (
        <span className="absolute -right-3 top-[28%] rotate-12 rounded-full bg-red px-2.5 py-1 text-[0.53rem] font-bold uppercase tracking-[0.16em] text-white shadow-lg">keep this</span>
      )}
    </button>
  );
}

export function Memories({ photos = [], heading = true, index = "08" }: { photos?: string[]; full?: boolean; heading?: boolean; index?: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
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

  useGSAP(() => {
    const el = root.current;
    const st = stage.current;
    if (!el || !st) return;
    const nodes = gsap.utils.toArray<HTMLElement>("[data-memory-frame]", el);
    if (prefersReducedMotion()) { gsap.set(nodes, { opacity: 1 }); return; }
    const mm = gsap.matchMedia();

    /* Mobile / tablet: gentle rise on enter */
    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(nodes, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.08,
        scrollTrigger: { trigger: st, start: "top 85%", once: true },
      });
    });

    /* Desktop: frames fan out from a centre stack, then drift at different speeds */
    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: st, start: "top 95%", end: "bottom 40%", scrub: 0.8, invalidateOnRefresh: true },
      });
      nodes.forEach((f, i) => {
        const dx = st.clientWidth / 2 - (f.offsetLeft + f.clientWidth / 2);
        const dy = st.clientHeight / 2 - (f.offsetTop + f.clientHeight / 2);
        tl.fromTo(f, { x: dx, y: dy + 60, rotation: 0, scale: 0.78, opacity: 0.4 },
          { x: 0, y: 0, scale: 1, opacity: 1, ease: "power3.out", duration: 0.72 }, i * 0.05);
        tl.fromTo(f, { rotation: 0 }, { rotation: ROTATIONS[i], ease: "back.out(2)", duration: 0.28 }, 0.7 + i * 0.05);
      });
      nodes.forEach((f, i) => {
        gsap.to(f.querySelector("[data-par]"), {
          yPercent: [-6, -12, -20][i % 3],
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
            <Fade className="max-w-sm text-sm leading-relaxed text-muted">The people and nights that got Phantoms here.</Fade>
          </div>
        </div>
      )}

      <div ref={stage} className="wrap relative">
        <div className="relative grid grid-cols-2 gap-x-4 gap-y-10 pb-10 pt-6 sm:gap-x-6 lg:block lg:h-[44rem] lg:pb-0">
          {frames.map((frame) => (
            <div
              key={frame.index}
              data-memory-frame
              className={`relative ${SLOT_CLS[frame.index]} lg:absolute`}
              style={{ zIndex: frame.index + 1 }}
            >
              <div data-par className="[transform-style:preserve-3d]">
                <Polaroid frame={frame} onOpen={setOpen} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Lightbox open={open} photos={realPhotos} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}
