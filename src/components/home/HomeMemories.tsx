"use client";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Kanji } from "@/components/kit";

const CAPTIONS = ["Night shift", "First demo", "RAFIQ v0.1", "Hackathon", "Team photo", "Alexandria"];
const DATES = ["NOV 2025", "DEC 2025", "JAN 2026", "FEB 2026", "MAR 2026", "APR 2026"];
const ROT = [-6.5, 3.8, -2.2, 5.4, -3.6, 2.8];

export function HomeMemories({
  photos,
  index = "04",
  showCta = true,
  border = true,
}: {
  photos: string[];
  index?: string;
  showCta?: boolean;
  border?: boolean;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const frames = gsap.utils.toArray<HTMLElement>("[data-frame]", el);
      const mm = gsap.matchMedia();

      gsap.fromTo(
        el.querySelectorAll("[data-m]"),
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 78%", once: true },
        },
      );

      mm.add("(min-width: 1024px)", () => {
        const deck = el.querySelector<HTMLElement>("[data-deck]")!;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: deck, start: "top 86%", end: "center 46%", scrub: 0.75 },
        });
        frames.forEach((f, i) => {
          const center = (deck.clientWidth - f.clientWidth) / 2 - f.offsetLeft;
          tl.fromTo(
            f,
            {
              x: center,
              y: 52 + i * 6,
              scale: 0.86,
              rotate: ROT[i] * 2.4,
              rotateX: 12,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotate: ROT[i],
              rotateX: 0,
              ease: "power2.out",
            },
            0,
          );
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="memories"
      data-section="Memories"
      className={`relative scroll-mt-24 overflow-hidden sec-pad ${border ? "border-t border-line" : ""}`}
    >
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-m className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-muted">{index}</span>
              <span className="label">Memories</span>
            </div>
            <h2
              data-m
              className="font-display tight mt-6 text-[clamp(2.6rem,5.6vw,5.6rem)] font-extrabold"
            >
              The frames between <span className="slant text-red">releases.</span>
            </h2>
          </div>
          <div
            data-m
            className={`flex items-end gap-6 lg:col-span-5 ${showCta ? "justify-between" : "lg:justify-end"}`}
          >
            <p className="script text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">
              Same vision, bigger impact.
            </p>
            {showCta && (
              <TLink
                href="/about#memories"
                className="inline-flex shrink-0 items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.14em]"
              >
                <span className="roll" data-text="Open album">
                  <span>Open album</span>
                </span>
                <ArrowUpRight size={15} className="text-red" />
              </TLink>
            )}
          </div>
        </div>

        <div
          data-deck
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 [perspective:1200px] sm:mt-20 lg:justify-between lg:gap-0 lg:overflow-visible lg:pb-0"
        >
          {CAPTIONS.map((c, i) => (
            <figure
              key={c}
              data-frame
              className="relative w-[64vw] shrink-0 snap-center rounded-[var(--r)] border border-line bg-surface p-2.5 pb-0 transition-transform duration-500 hover:z-20 hover:-translate-y-2 sm:w-[16rem] lg:w-[15.4%]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--r)-8px)] bg-[#050505]">
                {photos[i] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photos[i]}
                    alt={c}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center text-[#F4F4F6]/20">
                    <Kanji className="text-3xl">記憶</Kanji>
                    <span className="mono absolute left-3 top-3 text-[0.56rem] tracking-[0.16em] text-[#F4F4F6]/45">
                      FR {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute bottom-3 right-3 h-2 w-2 rounded-full bg-red" />
                  </div>
                )}
              </div>
              <figcaption className="flex items-center justify-between px-1 py-3">
                <span className="text-[0.8rem] font-bold">{c}</span>
                <span className="mono text-[0.56rem] tracking-[0.14em] text-muted">{DATES[i]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
