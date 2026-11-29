"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { hexWave } from "@/lib/hexwave";

export function Logo({ size = 40, className = "", priority }: { size?: number; className?: string; priority?: boolean }) {
  const src = size <= 48 ? "/brand/logo-96.webp" : size <= 110 ? "/brand/logo-192.webp" : "/brand/logo.webp";
  return (
    <span className={`relative inline-block shrink-0 ${className}`} style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Phantoms logo"
        width={size}
        height={size}
        fetchPriority={priority ? "high" : undefined}
        className="relative h-full w-full object-contain"
        draggable={false}
      />
    </span>
  );
}
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      data-cursor="theme"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const next = dark ? "light" : "dark";
        const ok = hexWave({
          origin: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
          cover: next === "light" ? "#efede9" : "#0b0b0d",
          onCovered: () => setTheme(next),
        });
        if (!ok) return;
      }}
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg transition-colors hover:border-red hover:text-red"
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

/** Dot + ring custom cursor. Grows over links; shows [data-cursor] text as a red label. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const d = dot.current!;
    const r = ring.current!;
    gsap.set([d, r], { opacity: 1 });
    const dx = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement)?.closest?.("[data-cursor], a, button") as HTMLElement | null;
      const txt = t?.getAttribute("data-cursor") ?? "";
      const big = !!txt && txt !== "theme";
      if (label.current) label.current.textContent = big ? txt : "";
      r.dataset.state = big ? "label" : t ? "link" : "";
      d.style.opacity = big ? "0" : "1";
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, []);
  return (
    <>
      <div ref={ring} className="cursor-ring grid place-items-center" style={{ width: 34, height: 34, marginLeft: -17, marginTop: -17, opacity: 0 }}>
        <span ref={label} className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white" />
      </div>
      <div ref={dot} className="cursor-dot bg-red" style={{ width: 6, height: 6, marginLeft: -3, marginTop: -3, opacity: 0, transition: "opacity .2s" }} />
    </>
  );
}
