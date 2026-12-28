"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { site } from "@/data/site";

export function CTA() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      // Scrubbed ambient glow parallax (`theseif.com` connect feel)
      gsap.fromTo(
        q("[data-connect-glow]"),
        { yPercent: -14, scale: 0.94 },
        {
          yPercent: 14,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            id: "connect-glow",
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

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
        <div className="ink relative overflow-hidden rounded-[var(--r-lg)] border border-white/12 px-6 py-[clamp(4rem,8vw,6.5rem)] sm:px-12 lg:px-16">
          {/* Subtle crimson ambient glow only (dots stay exclusive to Hero) */}
          <div
            data-connect-glow
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12 will-change-transform"
            style={{
              background:
                "radial-gradient(52% 60% at 78% 45%, rgba(225,13,13,0.22) 0%, transparent 72%)",
            }}
          />

          <div className="relative z-10 grid gap-12 [perspective:1100px] lg:grid-cols-12 lg:items-end">
            {/* Left: Clean cinematic masked heading & CTAs */}
            <div className="lg:col-span-7">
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

            {/* Right: Sleek 3-row floating info card */}
            <div data-connect-card className="will-change-transform lg:col-span-5">
              <div className="divide-y divide-white/10 overflow-hidden rounded-[var(--r)] border border-white/12 bg-[#0b0b0f]/85 backdrop-blur-md">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex w-full items-center gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-[#F4F4F6] transition-colors group-hover:border-red group-hover:bg-red">
                    {copied ? <Check size={16} /> : <Mail size={16} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                      Email
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-[#F4F4F6] sm:text-base">
                      {copied ? "Copied to clipboard" : site.email}
                    </div>
                  </div>
                  <Copy size={14} className="shrink-0 text-[#8B8B93] group-hover:text-[#F4F4F6]" />
                </button>

                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.04]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-[#F4F4F6] transition-colors group-hover:border-red group-hover:bg-red">
                    <MessageCircle size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                      WhatsApp Direct
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#F4F4F6] sm:text-base">
                      {site.phone}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-[#8B8B93] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F6]"
                  />
                </a>

                <div className="flex items-center gap-4 px-6 py-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-[#F4F4F6]">
                    <MapPin size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                      Location &amp; Availability
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-sm font-semibold text-[#F4F4F6] sm:text-base">
                      <span className="status-dot pulse-dot" />
                      <span>{site.location} · Open for new builds</span>
                    </div>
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
