"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, MapPin, MessageCircle } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { site } from "@/data/site";
import { Clock } from "@/components/kit";

export function CTA() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      // Masked headline lines + staggered info reveal scrubbed smoothly to scroll
      gsap
        .timeline({
          scrollTrigger: {
            id: "connect-reveal",
            trigger: el,
            start: "top 84%",
            end: "top 30%",
            scrub: 0.5,
          },
        })
        .fromTo(
          q("[data-connect-line]"),
          { yPercent: 112 },
          { yPercent: 0, stagger: 0.12, ease: "power2.out" },
          0,
        )
        .fromTo(
          q("[data-connect]"),
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, ease: "power2.out" },
          0.1,
        )
        .fromTo(
          q("[data-connect-card]"),
          { y: 48, rotateY: -8, opacity: 0 },
          { y: 0, rotateY: 0, opacity: 1, ease: "power2.out" },
          0.16,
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

  return (
    <section
      ref={root}
      id="connect"
      data-section="Connect"
      className="relative py-[clamp(3.5rem,7vw,6.5rem)]"
    >
      <div className="wrap">
        <div className="ink relative overflow-hidden rounded-[var(--r-lg)] border border-white/12 bg-[#0a0a0d] px-6 py-[clamp(4rem,8vw,6.5rem)] sm:px-12 lg:px-16">
          <div className="relative z-10 grid gap-12 [perspective:1100px] lg:grid-cols-12 lg:items-end">
            {/* Left: Clean cinematic masked heading & CTAs */}
            <div className="min-w-0 lg:col-span-7">
              <div data-connect className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-red" />
                <span className="mono text-[0.68rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                  05 — Let&apos;s connect
                </span>
              </div>

              <h2 className="font-display tight mt-6 text-[clamp(2.8rem,6.4vw,5.6rem)] font-extrabold text-[#F4F4F6]">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-connect-line className="block will-change-transform">
                    Let&apos;s build something
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.06em]">
                  <span data-connect-line className="block will-change-transform">
                    that <span className="slant text-red">matters.</span>
                  </span>
                </span>
              </h2>

              <p
                data-connect
                className="mt-6 max-w-xl text-base leading-relaxed text-[#a8a8b2] sm:text-[1.06rem]"
              >
                Have a software platform, AI system, web or mobile app, hardware prototype, security
                audit, or custom tool in mind? Send a message — it goes straight to the team
                building it.
              </p>

              <p
                data-connect
                className="ar mt-4 text-lg font-semibold text-[#F4F4F6]/90"
                dir="rtl"
              >
                من خلف الشاشة إلى أرض الواقع
              </p>

              <div data-connect className="mt-8 flex flex-wrap items-center gap-3">
                <TLink
                  href="/contact"
                  data-cursor="TALK"
                  className="btn btn-red shadow-[0_10px_34px_rgba(225,13,13,0.36)] hover:shadow-[0_14px_42px_rgba(225,13,13,0.5)]"
                >
                  <span>Start a conversation</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </TLink>
                <TLink
                  href="/work"
                  className="btn !border-white/18 !bg-white/[0.04] !text-[#F4F4F6] hover:!border-white/40"
                >
                  <span>Explore our work</span>
                  <span className="btn-icon !bg-white !text-[#050505]">
                    <ArrowUpRight size={15} />
                  </span>
                </TLink>
              </div>
            </div>

            {/* Right: Direct contact panel */}
            <div data-connect-card className="min-w-0 will-change-transform lg:col-span-5">
              <div className="overflow-hidden rounded-[var(--r-lg)] border border-white/10 bg-[#0d0d10] p-2">
                <div className="rounded-[calc(var(--r)-6px)] bg-white/[0.035] p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="mono text-[0.58rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                      Direct line · Email
                    </span>
                    <span className="mono inline-flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.16em] text-[#F4F4F6]/75">
                      <span className="status-dot pulse-dot" />
                      Open for new builds
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="group mt-6 flex w-full flex-wrap items-center justify-between gap-3 text-left"
                    aria-label={`Copy ${site.email}`}
                  >
                    <span className="min-w-0 whitespace-nowrap font-display text-[0.95rem] font-extrabold tracking-[-0.045em] text-[#F4F4F6] sm:text-[clamp(1.2rem,1.7vw,1.6rem)]">
                      {copied ? "Copied to clipboard" : site.email}
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-red text-white transition duration-500 group-hover:rotate-[18deg]">
                      {copied ? <Check size={17} /> : <Copy size={17} />}
                    </span>
                  </button>
                </div>

                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative flex min-h-[9.5rem] flex-col justify-between rounded-[calc(var(--r)-6px)] bg-white/[0.025] p-6 transition-colors duration-500 hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-2.5 text-[#8B8B93]">
                      <MessageCircle size={15} />
                      <span className="mono text-[0.58rem] uppercase tracking-[0.2em]">WhatsApp</span>
                    </span>
                    <span>
                      <span className="block text-[0.68rem] font-medium text-[#8B8B93]">Chat directly</span>
                      <span className="mt-1 block text-[1.02rem] font-bold tracking-[-0.02em] text-[#F4F4F6]">
                        {site.phone}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="absolute right-6 top-6 text-[#8B8B93] transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F6]"
                    />
                  </a>

                  <div className="flex min-h-[9.5rem] flex-col justify-between rounded-[calc(var(--r)-6px)] bg-white/[0.025] p-6">
                    <span className="flex items-center gap-2.5 text-[#8B8B93]">
                      <MapPin size={15} />
                      <span className="mono text-[0.58rem] uppercase tracking-[0.2em]">Studio</span>
                    </span>
                    <span>
                      <span className="block text-[0.68rem] font-medium text-[#8B8B93]">Local time</span>
                      <Clock seconds={false} className="mt-1 block text-[1.02rem] font-bold tracking-[0.04em] text-[#F4F4F6]" />
                      <span className="mt-0.5 block text-[0.72rem] text-[#8B8B93]">{site.location}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
