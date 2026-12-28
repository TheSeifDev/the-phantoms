"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive dot-matrix & subtle Phantom Red ambient glow backdrop
 * (inspired by prof.theseif.com's clean dots + bloom aesthetic, adapted to PHANTOMS red/ink/bone).
 */
export function HeroField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let gap = 28;
    let raf = 0;
    let startTimer = 0;
    let visible = true;
    let last = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const isLight = () => document.documentElement.classList.contains("light");

    const resize = () => {
      const r = cv.getBoundingClientRect();
      w = r.width;
      h = r.height;
      gap = w < 640 ? 32 : 28;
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
      const time = t * 0.00045;

      // Soft breathing ambient crimson bloom (centered behind hero mark & title)
      const pulse = 1 + Math.sin(time * 2.2) * 0.06;
      const cx = w * 0.5;
      const cy = h * 0.36;
      const bloomR = Math.max(w, h) * 0.44 * pulse;
      const ambient = ctx.createRadialGradient(cx, cy, 0, cx, cy, bloomR);
      ambient.addColorStop(0, light ? "rgba(225,13,13,0.10)" : "rgba(225,13,13,0.19)");
      ambient.addColorStop(0.42, light ? "rgba(122,6,6,0.04)" : "rgba(122,6,6,0.09)");
      ambient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, w, h);

      // Interactive pointer crimson glow
      if (mouse.x > -2000 && mouse.y > -2000) {
        const ptrR = 230;
        const ptr = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, ptrR);
        ptr.addColorStop(0, light ? "rgba(225,13,13,0.14)" : "rgba(225,13,13,0.22)");
        ptr.addColorStop(0.5, light ? "rgba(225,13,13,0.04)" : "rgba(122,6,6,0.08)");
        ptr.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = ptr;
        ctx.fillRect(0, 0, w, h);
      }

      // Crisp circular dot matrix with radial falloff & pointer illumination
      const cols = Math.ceil(w / gap) + 1;
      const rows = Math.ceil(h / gap) + 1;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      const R = 195;
      const bands: Array<Array<[number, number]>> = [[], [], [], []];
      const bandAlphas = light ? [0.05, 0.1, 0.15, 0.2] : [0.045, 0.09, 0.14, 0.19];

      for (let j = 0; j < rows; j++) {
        const y = oy + j * gap;
        const vy = 1 - Math.abs(y / h - 0.46) * 1.35;
        for (let i = 0; i < cols; i++) {
          const x = ox + i * gap;
          const vx = 1 - Math.abs(x / w - 0.5) * 1.15;
          const v = Math.max(0, Math.min(vx, vy));
          if (v <= 0.02) continue;

          const wave = 0.5 + 0.5 * Math.sin(x * 0.011 + y * 0.009 + time * 4.2);
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const near = d < R ? 1 - d / R : 0;

          const baseAlpha = (light ? 0.11 : 0.1) + wave * (light ? 0.07 : 0.08);
          if (near > 0) {
            const alpha = Math.min(0.95, (baseAlpha + near * 0.72) * v);
            const r = 1.2 + near * 1.35;
            ctx.fillStyle = `rgba(${hot},${alpha})`;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const bucket = Math.min(3, Math.floor(v * (0.65 + wave * 0.35) * 4));
            bands[bucket].push([x, y]);
          }
        }
      }

      for (let b = 0; b < 4; b++) {
        const pts = bands[b];
        if (!pts.length) continue;
        ctx.fillStyle = `rgba(${base},${bandAlphas[b]})`;
        ctx.beginPath();
        for (let k = 0; k < pts.length; k++) {
          const [px, py] = pts[k];
          ctx.moveTo(px + 1.05, py);
          ctx.arc(px, py, 1.05, 0, Math.PI * 2);
        }
        ctx.fill();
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
      if (e.pointerType === "touch") return;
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

    if (!reduce && !coarse) {
      startTimer = window.setTimeout(() => {
        raf = requestAnimationFrame(loop);
      }, 150);
      window.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", leave);
    }

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-20 overflow-hidden ${className}`}
    >
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
