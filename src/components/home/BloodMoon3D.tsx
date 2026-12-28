"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import type { MoonState } from "@/lib/visuals/phantom-moon-config";
import type { PhantomMoonHandle } from "@/lib/visuals/phantom-moon-scene";

type Props = {
  moonStateRef: MutableRefObject<MoonState>;
  handleRef: MutableRefObject<PhantomMoonHandle | null>;
  className?: string;
};

/**
 * Mounts the exact `theseif.com` (`TheSeifDev/seif`) Three.js 3D Moon engine
 * adapted to PHANTOMS's crimson palette (#E10D0D / #7A0606, zero blue).
 *
 * The GSAP timeline drives `rise` and `exit` directly via `handleRef`; subtle
 * pointer parallax adds tactile depth without adding an idle animation loop.
 */
export function BloodMoon3D({ moonStateRef, handleRef, className }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let instance: PhantomMoonHandle | null = null;

    const ro = new ResizeObserver(() => {
      instance?.resize();
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0]?.isIntersecting ?? true;
        instance?.setVisible(isVisible);
      },
      { threshold: 0.01 },
    );
    io.observe(host);

    const onVisibility = () => {
      instance?.setVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onPointerMove = (event: PointerEvent) => {
      if (reduceMotion || !instance) return;
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      instance.setPointer(nx, ny);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    void (async () => {
      const { createPhantomMoon } = await import("@/lib/visuals/phantom-moon-scene");
      if (cancelled) return;

      const handle = await createPhantomMoon(host, {
        onReady: () => {
          if (!cancelled) setStatus("ready");
        },
        onFailure: () => {
          if (!cancelled) setStatus("fallback");
        },
      });

      if (cancelled) {
        handle?.dispose();
        return;
      }

      if (!handle) {
        setStatus("fallback");
        return;
      }

      instance = handle;
      handleRef.current = handle;
      handle.setState(moonStateRef.current);
      handle.resize();
    })();

    return () => {
      cancelled = true;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      if (handleRef.current === instance) {
        handleRef.current = null;
      }
      instance?.dispose();
      instance = null;
    };
  }, [handleRef, moonStateRef]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-moon-status={status}
      className={`relative ${className ?? ""}`}
    >
      {/* Fallback disc shown only while WebGL initializes or if WebGL is unavailable */}
      <div
        data-moon-fallback
        className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500 ${
          status === "ready" ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(circle at 36% 34%, #f4f4f6 0%, #c8c6cc 34%, #443c40 68%, #0c0a0c 100%)",
          boxShadow:
            "0 0 42px rgba(225,13,13,0.42), 0 0 110px rgba(122,6,6,0.28), inset -18px -12px 34px rgba(5,5,5,0.7)",
        }}
      />
    </div>
  );
}
