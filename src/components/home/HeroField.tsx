"use client";
import { useEffect, useRef } from "react";

/**
 * Technical architectural grid backdrop (temporary until Stage 2 R3F exploding device hero).
 * Pure ink/bone/ash + phantom red pointer reaction — zero blue, zero blurred glow.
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
    let gap = 28;
    let raf = 0;
    let visible = true;
    let last = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const isLight = () => document.documentElement.classList.contains("light");

    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      gap = w < 640 ? 24 : 28;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const light = isLight();
      const base = light ? "5,5,5" : "244,244,246";
      const hot = "225,13,13";
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.1;
      mouse.y += (mouse.ty - mouse.y) * 0.1;
      const time = t * 0.0003;
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const R = 160;
      for (let j = 0; j < rows; j++) {
        const y = oy + j * gap;
        const vy = 1 - Math.abs(y / h - 0.45) * 1.45;
        for (let i = 0; i < cols; i++) {
          const x = ox + i * gap;
          const vx = 1 - Math.abs(x / w - 0.5) * 1.2;
          const v = Math.max(0, Math.min(vx, vy));
          if (v <= 0.02) continue;
          const wave = 0.5 + 0.5 * Math.sin(x * 0.01 + y * 0.008 + time * 5);
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const near = d < R ? 1 - d / R : 0;
          const a = (light ? 0.08 : 0.06) + wave * (light ? 0.06 : 0.07);
          if (near > 0) {
            ctx.fillStyle = `rgba(${hot},${(a + near * 0.55) * v})`;
            ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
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
      if (t - last < 33) return;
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
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
