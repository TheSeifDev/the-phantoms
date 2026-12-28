"use client";

import { useSyncExternalStore } from "react";

declare global {
  interface Window {
    __phantomsReady?: boolean;
  }
}

export const signalReady = () => {
  if (typeof window === "undefined") return;
  window.__phantomsReady = true;
  window.dispatchEvent(new Event("phantoms:ready"));
};

const subscribe = (cb: () => void) => {
  window.addEventListener("phantoms:ready", cb);
  return () => window.removeEventListener("phantoms:ready", cb);
};

const getSnapshot = () => Boolean(typeof window !== "undefined" && window.__phantomsReady);
const getServerSnapshot = () => false;

/** true once the preloader has finished (or was skipped) */
export function useReady() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
