/**
 * Geometry and state contract shared by the pinned `02 — The point` sequence
 * (`src/components/home/HomePoint.tsx`) and the Three.js 3D Moon engine
 * (`src/lib/visuals/phantom-moon-scene.ts`), adapted directly from `theseif.com`.
 */
export const PHANTOM_MOON = {
  /** Final moon diameter as a share of the host square. */
  screenFraction: 0.48,
  /** Vertical field of view of the moon camera, in degrees. */
  fov: 30,
} as const;

/** Scroll-driven moon state published by the GSAP master timeline. */
export type MoonState = {
  /** 0 -> 1 while the 3D Moon rises from below and dollies forward behind the mark. */
  rise: number;
  /** 0 -> 1 while the 3D Moon drifts upward and recedes into deep space on exit. */
  exit: number;
};
