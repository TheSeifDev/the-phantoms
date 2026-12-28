import { gsap } from "@/lib/gsap";

let busy = false;
export const hexWaveBusy = () => busy;

type Opts = {
  /** screen point the wave spreads from */
  origin: { x: number; y: number };
  /** colour the wave settles on while covering the screen (the page colour of the destination) */
  cover: string;
  /** runs when the screen is fully covered (swap theme / push route) */
  onCovered: () => void;
  /** when the destination is ready, resolve this to start uncovering (route changes). default: immediate */
  ready?: () => Promise<void>;
  onDone?: () => void;
};

function parseRGB(color: string): [number, number, number] {
  const c = color.trim();
  const rgbMatch = c.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  const hex = c.replace(/^#/, "");
  if (hex.length === 3) {
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16),
    ];
  }
  if (hex.length >= 6) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  }
  return [5, 5, 5];
}

const easeOutCubic = (x: number) => 1 - (1 - x) ** 3;
const easeInCubic = (x: number) => x * x * x;

/**
 * Hero-style fine dot-matrix wave: tiny Phantom Red dots flood radially from `origin`,
 * pull the destination cover behind them, swap the route/theme, then dissolve back out.
 */
export function hexWave({ origin, cover, onCovered, ready, onDone }: Opts) {
  if (busy) return false;
  busy = true;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const [cr, cg, cb] = parseRGB(cover);
  const isLight = (cr * 299 + cg * 587 + cb * 114) / 1000 > 128;
  const baseRgb = isLight ? "5,5,5" : "244,244,246";
  const coverRgb = `${cr},${cg},${cb}`;

  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true");
  cv.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;z-index:130;pointer-events:all;display:block";
  cv.width = Math.round(vw * dpr);
  cv.height = Math.round(vh * dpr);
  const ctx = cv.getContext("2d");
  if (!ctx) {
    busy = false;
    onCovered();
    onDone?.();
    return false;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  document.body.appendChild(cv);

  // Regular centered dot grid matching HeroField.tsx (literal fine dots)
  const gap = vw < 640 ? 22 : 24;
  const cols = Math.ceil(vw / gap) + 1;
  const rows = Math.ceil(vh / gap) + 1;
  const ox = (vw - (cols - 1) * gap) / 2;
  const oy = (vh - (rows - 1) * gap) / 2;

  const count = rows * cols;
  const xs = new Float32Array(count);
  const ys = new Float32Array(count);
  const nds = new Float32Array(count);

  const maxD = Math.max(
    Math.hypot(origin.x, origin.y),
    Math.hypot(vw - origin.x, origin.y),
    Math.hypot(origin.x, vh - origin.y),
    Math.hypot(vw - origin.x, vh - origin.y),
    1,
  );

  let idx = 0;
  for (let j = 0; j < rows; j++) {
    const y = oy + j * gap;
    for (let i = 0; i < cols; i++) {
      const x = ox + i * gap;
      xs[idx] = x;
      ys[idx] = y;
      nds[idx] = Math.hypot(x - origin.x, y - origin.y) / maxD;
      idx++;
    }
  }

  const inSpread = 0.52;
  const inDotDur = 0.38;
  const inTotal = inSpread + inDotDur;

  const outSpread = 0.42;
  const outDotDur = 0.36;
  const outTotal = outSpread + outDotDur;

  const feather = Math.max(120, maxD * 0.14);

  // Pre-allocated bucket arrays for batched canvas drawing (4 red alpha bands + 1 base band)
  const redBuckets: number[][] = [[], [], [], []];
  const redAlphas = [0.28, 0.55, 0.82, 1.0];
  const baseBucket: number[] = [];

  const drawBuckets = (baseAlpha: number) => {
    if (baseBucket.length) {
      ctx.fillStyle = `rgba(${baseRgb},${baseAlpha})`;
      ctx.beginPath();
      for (let k = 0; k < baseBucket.length; k += 3) {
        const px = baseBucket[k];
        const py = baseBucket[k + 1];
        const pr = baseBucket[k + 2];
        ctx.moveTo(px + pr, py);
        ctx.arc(px, py, pr, 0, Math.PI * 2);
      }
      ctx.fill();
      baseBucket.length = 0;
    }

    for (let b = 0; b < 4; b++) {
      const arr = redBuckets[b];
      if (!arr.length) continue;
      ctx.fillStyle = `rgba(225,13,13,${redAlphas[b]})`;
      ctx.beginPath();
      for (let k = 0; k < arr.length; k += 3) {
        const px = arr[k];
        const py = arr[k + 1];
        const pr = arr[k + 2];
        ctx.moveTo(px + pr, py);
        ctx.arc(px, py, pr, 0, Math.PI * 2);
      }
      ctx.fill();
      arr.length = 0;
    }
  };

  const renderIn = (t: number) => {
    ctx.clearRect(0, 0, vw, vh);

    // 1. Destination cover sweeps right behind the leading red-dot wave front
    const coverP = Math.max(0, Math.min(1, (t - 0.06) / (inSpread + 0.24)));
    const outerR = coverP * (maxD + feather * 1.4);
    const innerR = Math.max(0, outerR - feather);

    if (innerR >= maxD + 4) {
      ctx.fillStyle = `rgb(${coverRgb})`;
      ctx.fillRect(0, 0, vw, vh);
    } else if (outerR > 0.5) {
      const grad = ctx.createRadialGradient(origin.x, origin.y, innerR, origin.x, origin.y, outerR);
      grad.addColorStop(0, `rgba(${coverRgb},1)`);
      grad.addColorStop(0.7, `rgba(${coverRgb},0.92)`);
      grad.addColorStop(1, `rgba(${coverRgb},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, vh);
    }

    // 2. Subtle crimson ribbon glow right under the active dot front (matching HeroField)
    const frontR = Math.min(1.15, t / inSpread) * maxD;
    if (frontR > 4 && t < inTotal - 0.04) {
      const glowFade = t > inSpread ? Math.max(0, 1 - (t - inSpread) / inDotDur) : 1;
      const gInner = Math.max(0, frontR - feather * 1.1);
      const gOuter = frontR + feather * 0.7;
      const ring = ctx.createRadialGradient(origin.x, origin.y, gInner, origin.x, origin.y, gOuter);
      const peak = (isLight ? 0.1 : 0.17) * glowFade;
      ring.addColorStop(0, "rgba(225,13,13,0)");
      ring.addColorStop(0.55, `rgba(225,13,13,${peak.toFixed(3)})`);
      ring.addColorStop(1, "rgba(225,13,13,0)");
      ctx.fillStyle = ring;
      ctx.fillRect(0, 0, vw, vh);
    }

    // 3. Literal fine hero dots flooding radially from origin
    for (let i = 0; i < count; i++) {
      const lt = t - nds[i] * inSpread;
      if (lt <= 0) continue;

      if (lt < inDotDur) {
        const u = lt / inDotDur;
        if (u < 0.35) {
          // Leading edge: tiny crisp Phantom Red dot pops in
          const p = easeOutCubic(u / 0.35);
          const r = 0.6 + p * 2.15; // up to 2.75px literal dot
          const bi = Math.min(3, Math.floor(p * 3.99));
          redBuckets[bi].push(xs[i], ys[i], r);
        } else {
          // Trail: bright red dot settles into subtle hero-matrix dot
          const p = (u - 0.35) / 0.65;
          const redAlpha = 1 - easeOutCubic(p);
          const rRed = 2.75 - p * 1.5;
          if (redAlpha > 0.08) {
            const bi = Math.min(3, Math.floor(redAlpha * 3.99));
            redBuckets[bi].push(xs[i], ys[i], rRed);
          }
          if (p > 0.25) {
            baseBucket.push(xs[i], ys[i], 1.15);
          }
        }
      } else {
        // Settled subtle hero dot on the covered surface
        baseBucket.push(xs[i], ys[i], 1.15);
      }
    }

    drawBuckets(isLight ? 0.14 : 0.15);
  };

  const renderOut = (t: number) => {
    ctx.clearRect(0, 0, vw, vh);

    // 1. Cover dissolves radially outward from origin
    const coverP = Math.max(0, Math.min(1, (t - 0.03) / (outSpread + 0.24)));
    const outerR = coverP * (maxD + feather * 1.4);
    const innerR = Math.max(0, outerR - feather);

    if (outerR <= 0.5) {
      ctx.fillStyle = `rgb(${coverRgb})`;
      ctx.fillRect(0, 0, vw, vh);
    } else if (innerR < maxD + 4) {
      const grad = ctx.createRadialGradient(origin.x, origin.y, innerR, origin.x, origin.y, outerR);
      grad.addColorStop(0, `rgba(${coverRgb},0)`);
      grad.addColorStop(0.3, `rgba(${coverRgb},0.08)`);
      grad.addColorStop(1, `rgba(${coverRgb},1)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, vh);
    }

    // 2. Literal fine hero dots spark red along the receding wave edge and shrink to 0
    for (let i = 0; i < count; i++) {
      const lt = t - nds[i] * outSpread;
      if (lt <= 0) {
        // Still covered: subtle hero dot
        baseBucket.push(xs[i], ys[i], 1.15);
        continue;
      }
      if (lt < outDotDur) {
        const u = lt / outDotDur;
        if (u < 0.35) {
          const p = easeOutCubic(u / 0.35);
          const r = 1.15 + p * 1.45; // flares to 2.6px red dot
          const bi = Math.min(3, Math.floor((0.35 + p * 0.65) * 3.99));
          redBuckets[bi].push(xs[i], ys[i], r);
        } else {
          const p = easeInCubic((u - 0.35) / 0.65);
          const rem = 1 - p;
          if (rem > 0.06) {
            const r = 2.6 * rem;
            const bi = Math.min(3, Math.floor(rem * 3.99));
            redBuckets[bi].push(xs[i], ys[i], r);
          }
        }
      }
    }

    drawBuckets(isLight ? 0.14 : 0.15);
  };

  const cleanup = () => {
    cv.remove();
    busy = false;
    onDone?.();
  };

  const out = () => {
    const state = { t: 0 };
    gsap.to(state, {
      t: outTotal,
      duration: outTotal,
      ease: "none",
      onUpdate: () => renderOut(state.t),
      onComplete: cleanup,
    });
  };

  const state = { t: 0 };
  gsap.to(state, {
    t: inTotal,
    duration: inTotal,
    ease: "none",
    onUpdate: () => renderIn(state.t),
    onComplete: () => {
      renderIn(inTotal);
      onCovered();
      const go = () => setTimeout(out, 100);
      if (ready) {
        let fired = false;
        const fire = () => !fired && ((fired = true), go());
        ready().then(fire, fire);
        setTimeout(fire, 4500);
      } else {
        go();
      }
    },
  });

  return true;
}
