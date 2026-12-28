"use client";

import { useState } from "react";
import { ArrowUpRight, Lock, Monitor, RefreshCw, Smartphone, Unlock } from "lucide-react";

type ViewportMode = "desktop" | "mobile";

export function LiveEmbedFrame({
  url,
  title,
  badge = "LIVE PRODUCT",
  heightClass = "h-[540px] sm:h-[620px] lg:h-[680px]",
}: {
  url: string;
  title: string;
  badge?: string;
  heightClass?: string;
}) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [interactive, setInteractive] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const displayHost = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const handleReload = () => {
    setLoaded(false);
    setReloadKey((k) => k + 1);
  };

  return (
    <div className="overflow-hidden rounded-[var(--r-lg)] border border-line-strong bg-surface shadow-[0_24px_80px_-32px_rgba(0,0,0,0.45)]">
      {/* Studio browser chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg2 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-red" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1">
            <span className="status-dot pulse-dot" />
            <span className="mono text-[0.62rem] font-semibold tracking-[0.06em] text-fg">
              {displayHost}
            </span>
          </div>
          <span className="mono hidden text-[0.58rem] uppercase tracking-[0.22em] text-muted md:inline">
            {badge}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Viewport switcher */}
          <div className="hidden items-center rounded-full border border-line bg-surface p-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-label="Desktop preview"
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] transition ${
                viewport === "desktop" ? "bg-fg text-bg" : "text-muted hover:text-fg"
              }`}
            >
              <Monitor size={12} />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-label="Mobile preview"
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] transition ${
                viewport === "mobile" ? "bg-fg text-bg" : "text-muted hover:text-fg"
              }`}
            >
              <Smartphone size={12} />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>

          {/* Scroll lock / interact toggle */}
          <button
            type="button"
            onClick={() => setInteractive((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] transition ${
              interactive
                ? "border-red bg-red text-white"
                : "border-line bg-surface text-muted hover:border-fg hover:text-fg"
            }`}
            title={interactive ? "Lock preview to scroll page" : "Unlock preview to interact inside"}
          >
            {interactive ? <Unlock size={12} /> : <Lock size={12} />}
            <span className="hidden sm:inline">{interactive ? "Interactive" : "Scroll Safe"}</span>
          </button>

          {/* Reload */}
          <button
            type="button"
            onClick={handleReload}
            aria-label="Reload live preview"
            className="inline-grid h-7 w-7 place-items-center rounded-full border border-line bg-surface text-muted transition hover:border-fg hover:text-fg"
          >
            <RefreshCw size={12} className={loaded ? "" : "animate-spin"} />
          </button>

          {/* Open external */}
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-bg transition hover:bg-red hover:text-white"
          >
            <span>Open Live</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      {/* Embedded stage */}
      <div
        className={`relative w-full overflow-hidden bg-[#0a0a0d] transition-colors ${heightClass} ${
          viewport === "mobile" ? "flex items-center justify-center p-4 sm:p-6" : ""
        }`}
      >
        {/* Loading shimmer */}
        {!loaded && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-surface/90 backdrop-blur-sm">
            <span className="h-7 w-7 animate-spin rounded-full border-2 border-line-strong border-t-red" />
            <span className="mono text-[0.64rem] uppercase tracking-[0.22em] text-muted">
              Loading live view · {displayHost}
            </span>
          </div>
        )}

        <div
          className={
            viewport === "mobile"
              ? "relative h-full w-full max-w-[392px] overflow-hidden rounded-[2rem] border-[6px] border-[#1f1f26] bg-white shadow-2xl"
              : "relative h-full w-full bg-white"
          }
        >
          <iframe
            key={`${reloadKey}-${viewport}`}
            src={url}
            title={title}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            allow="clipboard-read; clipboard-write"
            className={`h-full w-full border-0 bg-white ${interactive ? "pointer-events-auto" : "pointer-events-none"}`}
          />

          {/* Non-intrusive unlock overlay so page scrolling stays silky */}
          {!interactive && loaded && (
            <button
              type="button"
              onClick={() => setInteractive(true)}
              className="group absolute inset-0 z-20 flex items-end justify-center bg-transparent pb-5"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#050505]/90 px-5 py-2.5 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-md transition group-hover:border-red group-hover:bg-red">
                <Unlock size={13} />
                Click to interact with live {displayHost}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Subtle footer bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-bg2 px-4 py-2.5 text-[0.62rem] text-muted sm:px-5">
        <span className="mono uppercase tracking-[0.18em]">
          Imported Live View · No mockups, real production build
        </span>
        <span className="ar text-[0.76rem] text-fg/80">
          معاينة حية مباشرة من الموقع الفعلي
        </span>
      </div>
    </div>
  );
}
