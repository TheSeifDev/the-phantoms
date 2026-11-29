"use client";
import { useEffect, useRef } from "react";

/**
 * Calm hero backdrop: a quiet dot field that breathes in slow waves and
 * brightens softly around the pointer, under two blurred cool glows.
 * Pauses off-screen / in background tabs; static for reduced motion.
 */
export function HeroField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let gap = 26;
    let raf = 0;
    let visible = true;
    let last = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const isDark = () => document.documentElement.classList.contains("dark");

    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      gap = w < 640 ? 22 : 26;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const dark = isDark();
      const base = dark ? "200,215,235" : "20,34,60";
      const hot = dark ? "125,211,252" : "11,111,230";
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      const time = t * 0.00035;
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const R = 170;
      for (let j = 0; j < rows; j++) {
        const y = oy + j * gap;
        // fade the field toward the edges like a vignette
        const vy = 1 - Math.abs(y / h - 0.45) * 1.5;
        for (let i = 0; i < cols; i++) {
          const x = ox + i * gap;
          const vx = 1 - Math.abs(x / w - 0.5) * 1.25;
          const v = Math.max(0, Math.min(vx, vy));
          if (v <= 0.02) continue;
          const wave = 0.5 + 0.5 * Math.sin(x * 0.012 + y * 0.009 + time * 6) * Math.cos(y * 0.011 - time * 4);
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const near = d < R ? 1 - d / R : 0;
          const a = (dark ? 0.07 : 0.08) + wave * (dark ? 0.1 : 0.08);
          if (near > 0) {
            ctx.fillStyle = `rgba(${hot},${(a + near * 0.55) * v})`;
            ctx.beginPath();
            ctx.arc(x, y, 1 + near * 0.9, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${base},${a * v})`;
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (t - last < 33) return; // ~30fps is plenty for a calm field
      last = t;
      draw(t);
    };

    resize();
    draw(0);
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      if (mouse.x < -5000) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
    };
    const leave = () => {
      mouse.tx = mouse.ty = -9999;
    };
    const mo = new MutationObserver(() => draw(performance.now()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      if (window.matchMedia("(hover: hover)").matches) {
        window.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerleave", leave);
      }
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-20 overflow-hidden ${className}`}>
      <div className="hero-glow absolute inset-0" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      <div className="hero-shade absolute inset-0" />
    </div>
  );
}
