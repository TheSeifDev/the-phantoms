"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Reveal } from "@/components/ui";
import type { Project } from "@/data/projects";
import { opt } from "@/lib/opt";

/* Poster caption: red vertical rule + stacked spaced words */
export function Caption({ lines, className = "", top }: { lines: string[]; className?: string; top?: boolean }) {
  return (
    <div className={`caption ${top ? "caption-top" : ""} ${className}`}>
      {lines.map((l) => (
        <div key={l}>{l}</div>
      ))}
    </div>
  );
}

/* Vertical kanji, very quiet */
export function Kanji({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden className={`jp vertical select-none ${className}`}>
      {children}
    </span>
  );
}

/* Thin orbit ring with crosshair ticks and a travelling red satellite */
export function Orbit({ className = "", children, spin = true, inset = "16%" }: { className?: string; children?: ReactNode; spin?: boolean; inset?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="orbit absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden>
        <circle data-orbit-ring cx="100" cy="100" r="96" stroke="currentColor" strokeOpacity=".38" strokeWidth="1" pathLength={1} />
        <circle data-orbit-inner cx="100" cy="100" r="86" stroke="currentColor" strokeOpacity=".14" strokeDasharray="1 5" />
        <g data-orbit-ticks stroke="currentColor" strokeOpacity=".5">
          <line x1="100" y1="-6" x2="100" y2="6" />
          <line x1="100" y1="194" x2="100" y2="206" />
          <line x1="-6" y1="100" x2="6" y2="100" />
          <line x1="194" y1="100" x2="206" y2="100" />
        </g>
        <g className={spin ? "spin-slow" : ""} style={{ transformOrigin: "100px 100px" }}>
          <circle cx="100" cy="4" r="3.4" fill="var(--red)" />
        </g>
      </svg>
      <div className="absolute" style={{ inset }}>
        {children}
      </div>
    </div>
  );
}

/* Section heading: index + label, big masked title, optional aside */
export function SectionHead({
  index,
  label,
  title,
  aside,
  className = "",
  titleClass = "max-w-[14ch]",
}: {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
  titleClass?: string;
}) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-8">
        <div className="flex items-center gap-4">
          <span className="mono text-[0.7rem] text-muted">{index}</span>
          <span className="label">{label}</span>
        </div>
        <Reveal as="h2" className={`font-display tight mt-6 text-[clamp(2.7rem,6.6vw,6.6rem)] font-extrabold ${titleClass}`}>
          {title}
        </Reveal>
      </div>
      {aside && <div className="text-sm leading-relaxed text-muted lg:col-span-4 lg:justify-self-end lg:pb-3">{aside}</div>}
    </div>
  );
}

/* Hover text scramble (hooks onto closest link/button) */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_+";
export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const host = (el.closest("a,button,[data-scramble]") as HTMLElement) ?? el;
    let id = 0;
    const run = () => {
      window.clearInterval(id);
      let f = 0;
      id = window.setInterval(() => {
        el.textContent = text
          .split("")
          .map((c, i) => (i < f / 2 || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("");
        f++;
        if (f / 2 > text.length) {
          window.clearInterval(id);
          el.textContent = text;
        }
      }, 26);
    };
    host.addEventListener("pointerenter", run);
    return () => {
      host.removeEventListener("pointerenter", run);
      window.clearInterval(id);
    };
  }, [text]);
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text}
    </span>
  );
}

/* Live Alexandria clock */
export function Clock({ className = "", seconds = true }: { className?: string; seconds?: boolean }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      second: seconds ? "2-digit" : undefined,
      hour12: false,
    });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [seconds]);
  return <span className={`mono tabular-nums ${className}`}>{t || (seconds ? "--:--:--" : "--:--")}</span>;
}

/* Project visual: optimised screenshot, or a flat ink plate with the title */
export function Cover({ p, className = "", eager }: { p: Project; className?: string; eager?: boolean }) {
  if (p.cover) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={opt(p.cover)}
        alt={`${p.title} preview`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`ink relative grid h-full w-full place-items-center overflow-hidden ${className}`}>
      <svg aria-hidden viewBox="0 0 200 200" className="absolute h-[78%] w-auto text-white/10" fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="96" />
        <circle cx="100" cy="100" r="70" strokeDasharray="1 5" />
        <line x1="100" y1="0" x2="100" y2="200" />
        <line x1="0" y1="100" x2="200" y2="100" />
      </svg>
      <span className="sun absolute right-[14%] top-[16%] h-[12%] w-auto aspect-square" />
      <span className="font-display relative px-6 text-center text-[clamp(1.8rem,3.6vw,3.4rem)] font-extrabold tracking-[-0.05em]">
        <span className="slant">{p.title}</span>
      </span>
      <span className="mono absolute bottom-4 left-5 text-[0.6rem] uppercase tracking-[0.2em] text-white/45">{p.status}</span>
    </div>
  );
}

/* HUD frame corners */
export function Hud({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-3 ${className}`}>
      <span className="hud-corner tl" />
      <span className="hud-corner tr" />
      <span className="hud-corner bl" />
      <span className="hud-corner br" />
    </span>
  );
}
