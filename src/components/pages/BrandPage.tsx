"use client";

import { useState } from "react";
import { Download, Eye, EyeOff, Layers, RotateCcw, Sparkles } from "lucide-react";
import { PHANTOM_LAYERS, PhantomMark, type PhantomLayer } from "@/components/ui/PhantomMark";
import { ThemeToggle } from "@/components/ui/Brand";

const PALETTE = [
  {
    name: "Phantom Red",
    token: "--phantom / --red",
    hex: "#E10D0D",
    fg: "#FFFFFF",
    usage: "Mark, primary CTAs (white text on red), display accents, rules & active indicators. Never small text on black.",
  },
  {
    name: "Deep Red",
    token: "--deep / --red-deep",
    hex: "#7A0606",
    fg: "#F4F4F6",
    usage: "Mark folds, pressed/hover states, high-contrast red accents on light bone surfaces (9.3:1).",
  },
  {
    name: "Ink",
    token: "--ink",
    hex: "#050505",
    fg: "#F4F4F6",
    usage: "Default dark theme canvas, primary typography on light surfaces, hood silhouette & eye apertures.",
  },
  {
    name: "Bone",
    token: "--bone",
    hex: "#F4F4F6",
    fg: "#050505",
    usage: "Primary typography on dark surfaces (18.9:1), default light theme canvas, porcelain mask face.",
  },
  {
    name: "Ash",
    token: "--ash",
    hex: "#8B8B93",
    fg: "#050505",
    usage: "Secondary copy, indices, metadata, and technical captions on dark surfaces (6.1:1 AA).",
  },
];

export function BrandPage() {
  const [hidden, setHidden] = useState<PhantomLayer[]>([]);
  const [highlight, setHighlight] = useState<PhantomLayer | null>(null);
  const [exploded, setExploded] = useState(false);
  const [surface, setSurface] = useState<"dark" | "light">("dark");

  const toggleLayer = (id: PhantomLayer) => {
    setHidden((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const reset = () => {
    setHidden([]);
    setHighlight(null);
    setExploded(false);
  };

  return (
    <div className="pb-24 pt-28 sm:pt-36">
      {/* Header */}
      <section className="wrap border-b border-line pb-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-muted">00</span>
              <span className="label">Brand Identity · Stage 1</span>
            </div>
            <h1 className="font-display tight mt-5 max-w-[14ch] text-[clamp(2.8rem,7vw,6.4rem)] font-extrabold">
              Identity <span className="slant text-red">&amp;</span> Layered Mark.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Rebuilt from <code className="mono text-fg">public/brand/logo.png</code> as an 8-layer vector system calibrated to Phantom Red, Deep Red, Ink, Bone, and Ash — zero blue, zero glass blur, sharp architectural geometry, dark default with a full light theme.
            </p>
            <p className="ar mt-4 text-lg font-semibold text-fg" dir="rtl">
              من خلف الشاشة إلى أرض الواقع
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <ThemeToggle />
            <a href="/brand/phantom.svg" download="phantom.svg" className="btn btn-red">
              <span>Download SVG</span>
              <span className="btn-icon">
                <Download size={15} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Side-by-side comparison */}
      <section className="wrap border-b border-line py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label">01 · Side-by-side comparison</span>
            <h2 className="font-display tight mt-4 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold">
              Original PNG <span className="slant text-red">vs</span> Layered SVG
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSurface("dark")}
              data-active={surface === "dark"}
              className="chip"
            >
              Ink #050505
            </button>
            <button
              type="button"
              onClick={() => setSurface("light")}
              data-active={surface === "light"}
              className="chip"
            >
              Bone #F4F4F6
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <figure className="border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="mono text-[0.68rem] uppercase tracking-[0.18em] text-fg">Original Raster</span>
              <span className="mono text-[0.64rem] uppercase tracking-[0.16em] text-muted">public/brand/logo.png · 1024×1024</span>
            </div>
            <div className="grid aspect-square place-items-center bg-[#050505] p-8 sm:p-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo.png"
                alt="Original Phantoms PNG logo"
                className="h-full max-h-[380px] w-full max-w-[380px] object-contain"
              />
            </div>
            <figcaption className="mono border-t border-line px-5 py-3 text-[0.66rem] text-muted">
              Baked black background · single raster layer · cannot animate ribbons or eyes independently.
            </figcaption>
          </figure>

          <figure className="border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="mono text-[0.68rem] uppercase tracking-[0.18em] text-fg">Rebuilt Layered SVG</span>
              <span className="mono text-[0.64rem] uppercase tracking-[0.16em] text-muted">public/brand/phantom.svg · 8 layers</span>
            </div>
            <div
              className="relative grid aspect-square place-items-center p-8 transition-colors duration-300 sm:p-12"
              style={{ background: surface === "dark" ? "#050505" : "#F4F4F6" }}
            >
              <PhantomMark className="h-full max-h-[380px] w-full max-w-[380px]" />
            </div>
            <figcaption className="mono border-t border-line px-5 py-3 text-[0.66rem] text-muted">
              Transparent vector · exact brand palette · independent hood, 5 ribbons, porcelain mask &amp; eyes.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Interactive Layer Inspector */}
      <section className="wrap border-b border-line py-14 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label">02 · Vector anatomy</span>
            <h2 className="font-display tight mt-4 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold">
              Inspect <span className="slant text-red">every</span> layer
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              data-active={exploded}
              className="chip"
            >
              <Layers size={13} /> {exploded ? "Collapse layers" : "Explode layers"}
            </button>
            <button type="button" onClick={reset} className="chip">
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="relative grid min-h-[360px] place-items-center border border-line bg-[#050505] p-8 sm:min-h-[460px] sm:p-12 lg:col-span-7">
            <span className="hud-corner tl" />
            <span className="hud-corner tr" />
            <span className="hud-corner bl" />
            <span className="hud-corner br" />
            <PhantomMark
              hiddenLayers={hidden}
              highlightLayer={highlight}
              exploded={exploded}
              className="h-full max-h-[360px] w-full max-w-[360px]"
            />
            <span className="mono absolute bottom-4 left-5 text-[0.64rem] uppercase tracking-[0.18em] text-[#8B8B93]">
              Hover a layer to isolate · Click eye to toggle
            </span>
          </div>

          <div className="flex flex-col divide-y divide-line border border-line bg-surface lg:col-span-5">
            {PHANTOM_LAYERS.map((layer, idx) => {
              const isHidden = hidden.includes(layer.id);
              const isFocused = highlight === layer.id;
              return (
                <div
                  key={layer.id}
                  onMouseEnter={() => setHighlight(layer.id)}
                  onMouseLeave={() => setHighlight(null)}
                  className={`flex items-center justify-between gap-4 px-5 py-3.5 transition-colors ${
                    isFocused ? "bg-surface2" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="mono text-[0.64rem] text-muted">0{idx + 1}</span>
                      <span className={`text-sm font-bold ${isHidden ? "text-muted line-through" : "text-fg"}`}>
                        {layer.label}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-7 text-xs text-muted">{layer.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleLayer(layer.id)}
                    aria-label={isHidden ? `Show ${layer.label}` : `Hide ${layer.label}`}
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-[var(--r-sm)] border transition-colors ${
                      isHidden
                        ? "border-line text-muted hover:border-fg hover:text-fg"
                        : "border-fg/30 bg-bg text-fg hover:border-red hover:bg-red hover:text-white"
                    }`}
                  >
                    {isHidden ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Palette & Contrast Discipline */}
      <section className="wrap border-b border-line py-14 sm:py-20">
        <span className="label">03 · Color &amp; contrast system</span>
        <h2 className="font-display tight mt-4 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold">
          Five <span className="slant text-red">tokens.</span> Zero blue.
        </h2>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PALETTE.map((c) => (
            <div key={c.hex} className="flex flex-col border border-line bg-surface">
              <div
                className="flex h-32 items-end justify-between border-b border-line p-4"
                style={{ backgroundColor: c.hex, color: c.fg }}
              >
                <span className="font-display text-lg font-extrabold tracking-[-0.03em]">{c.name}</span>
                <span className="mono text-xs font-bold">{c.hex}</span>
              </div>
              <div className="flex-1 p-4">
                <div className="mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">{c.token}</div>
                <p className="mt-2 text-xs leading-relaxed text-muted">{c.usage}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="border border-line bg-[#050505] p-6 text-[#F4F4F6]">
            <div className="mono text-[0.66rem] uppercase tracking-[0.2em] text-[#8B8B93]">
              Dark Default · Contrast Rule
            </div>
            <p className="font-display mt-3 text-2xl font-extrabold">
              Large display accent in <span className="text-[#E10D0D]">Phantom Red</span>.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#8B8B93]">
              Small body text, captions, indices, and metadata on black always stay in Bone (#F4F4F6 · 18.9:1) or Ash (#8B8B93 · 6.1:1) — never small red text on black.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-[#E10D0D] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
                <Sparkles size={13} /> Primary CTA (4.8:1)
              </span>
              <span className="mono border border-white/15 px-3 py-2 text-[0.66rem] uppercase tracking-[0.16em] text-[#F4F4F6]">
                Sharp 2px–6px edges
              </span>
            </div>
          </div>

          <div className="border border-line bg-[#F4F4F6] p-6 text-[#050505]">
            <div className="mono text-[0.66rem] uppercase tracking-[0.2em] text-[#57575F]">
              Light Theme · Fully Designed
            </div>
            <p className="font-display mt-3 text-2xl font-extrabold">
              Crisp Bone surface with <span className="text-[#7A0606]">Deep Red</span> signal.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#57575F]">
              Light mode uses Bone (#F4F4F6) paper, pure white elevated cards, Ink (#050505) text, hairline borders, and Deep Red (#7A0606 · 9.3:1) for high-contrast small accents.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-[#E10D0D] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
                Start a project
              </span>
              <span className="mono border border-black/20 px-3 py-2 text-[0.66rem] uppercase tracking-[0.16em] text-[#050505]">
                No glass · No soft blobs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Favicon & OG Asset Previews */}
      <section className="wrap pt-14 sm:pt-20">
        <span className="label">04 · Wired across shell, favicon &amp; OG</span>
        <h2 className="font-display tight mt-4 text-[clamp(2rem,4.5vw,3.8rem)] font-extrabold">
          Favicon <span className="slant text-red">&amp;</span> Open Graph
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between border border-line bg-surface p-6 lg:col-span-4">
            <div>
              <div className="mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">Favicon Sizes</div>
              <div className="mt-6 flex items-end gap-5">
                {[64, 40, 24, 16].map((sz) => (
                  <div key={sz} className="flex flex-col items-center gap-2">
                    <div
                      className="grid place-items-center border border-line bg-[#050505]"
                      style={{ width: sz + 8, height: sz + 8 }}
                    >
                      <PhantomMark size={sz} decorative />
                    </div>
                    <span className="mono text-[0.6rem] text-muted">{sz}px</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mono mt-6 border-t border-line pt-4 text-[0.64rem] text-muted">
              Files: src/app/icon.svg · src/app/icon.png · src/app/apple-icon.png
            </p>
          </div>

          <div className="border border-line bg-surface p-4 lg:col-span-8">
            <div className="flex items-center justify-between pb-3">
              <span className="mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">Open Graph Preview</span>
              <span className="mono text-[0.64rem] text-muted">public/og.jpg · 1200×630</span>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/og.jpg"
              alt="Phantoms Open Graph social preview card"
              className="w-full border border-line object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
