"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Terminal } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { PhantomMark } from "@/components/ui/PhantomMark";
import { Clock, Hud } from "@/components/kit";
import { site } from "@/data/site";

const SCOPES = [
  { id: "software", label: "Software & Web" },
  { id: "ai", label: "AI Systems" },
  { id: "hardware", label: "IoT & Hardware" },
  { id: "security", label: "Security" },
  { id: "3d", label: "3D & Interactive" },
] as const;

export function CTA() {
  const root = useRef<HTMLElement>(null);
  const [selectedScope, setSelectedScope] = useState<string>("software");
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-dispatch]",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 78%", once: true },
        },
      );
    },
    { scope: root },
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  const activeScopeObj = SCOPES.find((s) => s.id === selectedScope) ?? SCOPES[0];
  const briefHref = `/contact?scope=${encodeURIComponent(activeScopeObj.label)}`;

  return (
    <section
      ref={root}
      id="contact-cta"
      data-section="Contact"
      className="relative border-t border-line bg-bg py-[clamp(4.5rem,9vw,8rem)]"
    >
      <div className="wrap">
        {/* Top telemetry rail */}
        <div
          data-dispatch
          className="mono flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5 text-[0.64rem] uppercase tracking-[0.2em] text-muted"
        >
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-6 bg-red" />
            <span>Direct Engineering Dispatch</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <span className="flex items-center gap-2 text-fg">
              <span className="status-dot pulse-dot" />
              Accepting Q1–Q2 Projects · Replies &lt; 24h
            </span>
            <span className="hidden sm:inline">
              {site.coords} · <Clock seconds={false} className="text-fg" />
            </span>
          </div>
        </div>

        {/* Asymmetric 12-col technical dispatch grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Left: Headline + Interactive Scope Selector + Primary CTA */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pr-4">
            <div>
              <h2
                data-dispatch
                className="font-display tight text-[clamp(2.8rem,6.6vw,5.8rem)] font-extrabold text-fg"
              >
                Bring us the <span className="slant text-red">hard</span> build.
              </h2>

              <p
                data-dispatch
                className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]"
              >
                Software platforms, embedded hardware, AI pipelines, security audits, or interactive 3D — scoped
                directly with the engineers who will ship it.
              </p>

              <p
                data-dispatch
                className="ar mt-4 text-[clamp(1.1rem,2vw,1.45rem)] font-semibold text-fg"
                dir="rtl"
              >
                من خلف الشاشة إلى أرض الواقع
              </p>
            </div>

            {/* Scope selector + launch brief action */}
            <div data-dispatch className="mt-10 border-t border-line pt-6">
              <div className="mono flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                <Terminal size={13} className="text-fg" />
                <span>Select your build track</span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2" role="group" aria-label="Project track">
                {SCOPES.map((scope) => {
                  const active = scope.id === selectedScope;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setSelectedScope(scope.id)}
                      aria-pressed={active}
                      className={`mono h-9 rounded-full border px-3.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? "border-red bg-red text-white"
                          : "border-line bg-surface text-muted hover:border-fg hover:text-fg"
                      }`}
                    >
                      {scope.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <TLink href={briefHref} data-cursor="BRIEF" className="btn btn-red">
                  <span>Launch {activeScopeObj.label} Brief</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </TLink>
                <span className="mono text-[0.64rem] uppercase tracking-[0.16em] text-muted">
                  No middlemen · Direct technical scoping
                </span>
              </div>
            </div>
          </div>

          {/* Right: Structured Direct Channels & Mark Terminal */}
          <div
            data-dispatch
            className="relative flex flex-col justify-between overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface lg:col-span-5"
          >
            <Hud />

            {/* Header cell with layered SVG mark */}
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <div className="mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">
                  Phantoms // Channels
                </div>
                <div className="font-display mt-1 text-lg font-extrabold tracking-[-0.03em] text-fg">
                  Direct Access
                </div>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-full border border-line bg-bg p-2">
                <PhantomMark decorative className="h-full w-full" />
              </div>
            </div>

            {/* Stacked full-width channel rows */}
            <div className="divide-y divide-line">
              <TLink
                href={briefHref}
                data-cursor="OPEN"
                className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-bg"
              >
                <div>
                  <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-muted">
                    01 · Project Intake
                  </div>
                  <div className="mt-1 text-base font-bold text-fg">Start a project brief</div>
                  <div className="mt-0.5 text-xs text-muted">
                    Scope, timeline, and architecture review
                  </div>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-bg text-fg transition-colors group-hover:border-red group-hover:bg-red group-hover:text-white">
                  <ArrowUpRight size={16} />
                </span>
              </TLink>

              <button
                type="button"
                onClick={copyEmail}
                className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-bg"
              >
                <div className="min-w-0">
                  <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-muted">
                    02 · Email Desk
                  </div>
                  <div className="mt-1 truncate text-base font-bold text-fg">
                    {copied ? "Copied to clipboard" : site.email}
                  </div>
                  <div className="mt-0.5 text-xs text-muted">
                    Click to copy direct studio address
                  </div>
                </div>
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors ${
                    copied
                      ? "border-[#22c55e] bg-[#22c55e] text-black"
                      : "border-line bg-bg text-fg group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
                  }`}
                >
                  {copied ? <Check size={16} /> : <Copy size={15} />}
                </span>
              </button>

              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-bg"
              >
                <div>
                  <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-muted">
                    03 · Instant Line
                  </div>
                  <div className="mt-1 text-base font-bold text-fg">WhatsApp Direct</div>
                  <div className="mt-0.5 text-xs text-muted">
                    Fastest response for urgent scopes &amp; calls
                  </div>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-bg text-fg transition-colors group-hover:border-[#25d366] group-hover:bg-[#25d366] group-hover:text-[#04210f]">
                  <MessageCircle size={16} />
                </span>
              </a>
            </div>

            {/* Footer telemetry bar */}
            <div className="mono flex items-center justify-between border-t border-line bg-bg/60 px-6 py-3.5 text-[0.58rem] uppercase tracking-[0.18em] text-muted">
              <span className="flex items-center gap-2">
                <Mail size={12} /> Alexandria, Egypt
              </span>
              <span>Software &amp; Hardware</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
