import { gsap, prefersReducedMotion } from "@/lib/gsap";

export type GazeController = {
  enable: (next: boolean) => void;
  dispose: () => void;
};

/**
 * Makes the layered SVG PhantomMark subtly track the cursor as if looking at it:
 * eyes glide toward the pointer, the mask tilts and shifts gently, and the hood
 * & ribbons trail with organic secondary inertia.
 */
export function mountGaze(root: HTMLElement): GazeController {
  const mask = root.querySelector<HTMLElement>("[data-gaze-tilt]");
  if (!mask) {
    return { enable: () => {}, dispose: () => {} };
  }

  const eyes = mask.querySelectorAll<SVGGElement>("[data-eye]");
  const plume = mask.querySelector<SVGGElement>("[data-layer='ribbon-plume']");
  const mid = mask.querySelector<SVGGElement>("[data-layer='ribbon-mid']");
  const low = mask.querySelector<SVGGElement>("[data-layer='ribbon-low']");
  const hood = mask.querySelector<SVGGElement>("[data-layer='hood']");

  const speed = { x: 0, y: 0 };
  const aim = { x: 0, y: 0 };
  let active = true;
  let ticking = false;
  let prevX = 0;
  let prevY = 0;
  let prevTime = 0;
  let focusX = 0;
  let focusY = 0;

  if (hood) gsap.set(hood, { transformOrigin: "72% 84%" });
  if (plume) gsap.set(plume, { transformOrigin: "82% 16%" });
  if (mid) gsap.set(mid, { transformOrigin: "84% 72%" });
  if (low) gsap.set(low, { transformOrigin: "86% 86%" });

  const eyeSetters = Array.from(eyes).map((eye) => ({
    x: gsap.quickSetter(eye, "x", "px"),
    y: gsap.quickSetter(eye, "y", "px"),
  }));
  const tiltZ = gsap.quickSetter(mask, "rotation", "deg");
  const tiltX = gsap.quickSetter(mask, "rotateX", "deg");
  const tiltY = gsap.quickSetter(mask, "rotateY", "deg");
  const dragX = gsap.quickSetter(mask, "x", "px");
  const dragY = gsap.quickSetter(mask, "y", "px");
  const swayHood = hood ? gsap.quickSetter(hood, "rotation", "deg") : null;
  const curlPlume = plume ? gsap.quickSetter(plume, "rotation", "deg") : null;
  const swingMid = mid ? gsap.quickSetter(mid, "rotation", "deg") : null;
  const swingLow = low ? gsap.quickSetter(low, "rotation", "deg") : null;

  function update() {
    const dt = Math.min(gsap.ticker.deltaRatio(60), 3);
    const follow = 1 - 0.85 ** dt;
    focusX += (aim.x - focusX) * follow;
    focusY += (aim.y - focusY) * follow;
    speed.x *= 0.9 ** dt;
    speed.y *= 0.9 ** dt;

    // SVG viewBox is 1302x1208, so ~40px x ~30px in user units is crisp & unmistakable
    for (const setEye of eyeSetters) {
      setEye.x(focusX * 42);
      setEye.y(focusY * 32);
    }

    tiltZ(focusX * 2.6 + speed.x * 0.55);
    tiltY(focusX * 14);
    tiltX(-focusY * 11);
    dragX(focusX * 9);
    dragY(focusY * 7);

    swayHood?.(-speed.y * 1.1 + speed.x * 0.55 - focusX * 0.9);
    curlPlume?.(-speed.x * 2.8 + speed.y * 1.8 - focusX * 1.4);
    swingMid?.(-speed.y * 3.4 + speed.x * 1.7 + focusY * -0.9);
    swingLow?.(-speed.y * 4.1 + speed.x * 2.0 + focusY * -1.2);

    if (
      Math.abs(aim.x - focusX) +
        Math.abs(aim.y - focusY) +
        Math.abs(speed.x) +
        Math.abs(speed.y) <
      0.002
    ) {
      gsap.ticker.remove(update);
      ticking = false;
    }
  }

  function wake() {
    if (ticking) return;
    ticking = true;
    gsap.ticker.add(update);
  }

  function track(event: PointerEvent) {
    if (!active || event.pointerType === "touch") return;
    const rect = mask!.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const { clientX: x, clientY: y, timeStamp: now } = event;

    aim.x = Math.tanh(((x - cx) / Math.max(window.innerWidth * 0.36, 220)) * 2.2);
    aim.y = Math.tanh(((y - cy) / Math.max(window.innerHeight * 0.36, 200)) * 2.0);

    const dt = Math.max(8, now - prevTime);
    if (dt < 160) {
      speed.x = speed.x * 0.65 + 0.35 * Math.tanh((x - prevX) / dt);
      speed.y = speed.y * 0.65 + 0.35 * Math.tanh((y - prevY) / dt);
    }
    prevTime = now;
    prevX = x;
    prevY = y;
    wake();
  }

  function reset() {
    aim.x = 0;
    aim.y = 0;
    speed.x = 0;
    speed.y = 0;
    wake();
  }

  const enabled = typeof window !== "undefined" && !prefersReducedMotion();

  if (enabled) {
    window.addEventListener("pointermove", track, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
  }

  return {
    enable(next: boolean) {
      if (next === active) return;
      active = next;
      if (!next && enabled) reset();
    },
    dispose() {
      window.removeEventListener("pointermove", track);
      document.documentElement.removeEventListener("pointerleave", reset);
      gsap.ticker.remove(update);
    },
  };
}
