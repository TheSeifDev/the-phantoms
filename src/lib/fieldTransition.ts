import { gsap } from "@/lib/gsap";

type Opts = {
  onCovered: () => void;
  ready: () => Promise<void>;
};

/**
 * Page-transition veil that mirrors the hero backdrop: the same crimson ambient bloom,
 * pointer-free dot matrix and the Phantom mark blooming in the centre. The field fades in,
 * the route swaps underneath, then the dots dissolve and the veil lifts.
 */
export function fieldSweep({ onCovered, ready }: Opts) {
  const isLight = document.documentElement.classList.contains("light");
  const bg = getComputedStyle(document.body).backgroundColor || (isLight ? "#F4F4F6" : "#050505");

  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "200",
    background: bg,
    opacity: "0",
  });

  const cv = document.createElement("canvas");
  Object.assign(cv.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });
  overlay.appendChild(cv);

  const mark = document.createElement("img");
  mark.src = "/icon.svg";
  mark.alt = "";
  Object.assign(mark.style, {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: "clamp(3.5rem,7vw,5.5rem)",
    height: "auto",
    filter: "drop-shadow(0 0 28px rgba(225,13,13,0.45))",
  });
  gsap.set(mark, { xPercent: -50, yPercent: -50, scale: 0.82, opacity: 0 });
  overlay.appendChild(mark);
  document.body.appendChild(overlay);

  const ctx = cv.getContext("2d")!;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = window.innerWidth;
  const h = window.innerHeight;
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const state = { k: 0 };
  let raf = 0;
  const t0 = performance.now();

  const draw = (now: number) => {
    const k = state.k;
    const time = (now - t0) * 0.00045;
    ctx.clearRect(0, 0, w, h);

    const pulse = 1 + Math.sin(time * 2.2) * 0.06;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const bloomR = Math.max(w, h) * (0.3 + 0.34 * k) * pulse;
    const ambient = ctx.createRadialGradient(cx, cy, 0, cx, cy, bloomR);
    const ka = isLight ? 0.12 : 0.22;
    ambient.addColorStop(0, `rgba(225,13,13,${ka * k})`);
    ambient.addColorStop(0.42, `rgba(122,6,6,${(isLight ? 0.05 : 0.1) * k})`);
    ambient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = ambient;
    ctx.fillRect(0, 0, w, h);

    const gap = w < 640 ? 32 : 28;
    const cols = Math.ceil(w / gap) + 1;
    const rows = Math.ceil(h / gap) + 1;
    const ox = (w - (cols - 1) * gap) / 2;
    const oy = (h - (rows - 1) * gap) / 2;
    const base = isLight ? "5,5,5" : "244,244,246";
    const maxA = (isLight ? 0.34 : 0.3) * k;
    const rad = 0.4 + 0.85 * k;
    const R = 220 * k;
    ctx.fillStyle = `rgba(${base},${maxA})`;
    ctx.beginPath();
    for (let j = 0; j < rows; j++) {
      const y = oy + j * gap;
      const vy = 1 - Math.abs(y / h - 0.5) * 1.2;
      for (let i = 0; i < cols; i++) {
        const x = ox + i * gap;
        const vx = 1 - Math.abs(x / w - 0.5) * 1.1;
        const v = Math.min(vx, vy);
        if (v <= 0.05) continue;
        const dx = x - cx;
        const dy = y - cy;
        if (Math.sqrt(dx * dx + dy * dy) < R) continue;
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, Math.PI * 2);
      }
    }
    ctx.fill();

    if (R > 1) {
      ctx.fillStyle = `rgba(225,13,13,${Math.min(0.95, 0.75 * k)})`;
      ctx.beginPath();
      for (let j = 0; j < rows; j++) {
        const y = oy + j * gap;
        const vy = 1 - Math.abs(y / h - 0.5) * 1.2;
        for (let i = 0; i < cols; i++) {
          const x = ox + i * gap;
          const vx = 1 - Math.abs(x / w - 0.5) * 1.1;
          const v = Math.min(vx, vy);
          if (v <= 0.05) continue;
          const dx = x - cx;
          const dy = y - cy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d >= R) continue;
          const near = 1 - d / R;
          const r = rad + near * 1.1 * k;
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    }
    raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);

  const tl = gsap.timeline({
    onComplete: () => {
      cancelAnimationFrame(raf);
      overlay.remove();
    },
  });

  tl.to(overlay, { opacity: 1, duration: 0.35, ease: "power2.out" })
    .to(state, { k: 1, duration: 0.6, ease: "power2.inOut" }, 0)
    .to(mark, { opacity: 1, scale: 1, duration: 0.55, ease: "expo.out" }, 0.12)
    .call(onCovered);

  Promise.resolve(ready()).then(() => {
    const wait = Math.max(0, 900 - tl.time() * 1000);
    tl.to({}, { duration: wait / 1000 })
      .to(mark, { opacity: 0, scale: 1.08, duration: 0.4, ease: "power2.in" })
      .to(state, { k: 0, duration: 0.6, ease: "power2.in" }, "-=0.2")
      .to(overlay, { opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.3");
  });
}
