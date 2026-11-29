"use client";
import { useRef, useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Button, Reveal } from "@/components/ui";
import { Caption, Clock, Hud } from "@/components/kit";
import { site } from "@/data/site";

export function CTA() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo("[data-sunrise]", { yPercent: 70 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center 55%", scrub: 0.6 } });
      gsap.fromTo("[data-cta-panel]", { clipPath: "inset(8% 6% 8% 6% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 } });
      gsap.fromTo("[data-cta-copy]", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 70%", once: true } });
    },
    { scope: root },
  );
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }
  return (
    <section ref={root} id="contact-cta" data-section="Contact" className="relative px-3 pb-6 pt-10 sm:px-4">
      <div data-cta-panel className="relative mx-auto w-full max-w-[60rem] overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
          <div className="translate-y-1/2">
            <div data-sunrise className="sun h-[16rem] w-[16rem] sm:h-[24rem] sm:w-[24rem]" />
          </div>
        </div>
        <Hud />
        <div className="relative flex min-h-[30rem] flex-col justify-between gap-12 p-7 sm:min-h-[34rem] sm:p-12">
          <div data-cta-copy className="flex items-start justify-between gap-4">
            <Caption lines={["Start a", "conversation"]} />
            <div className="mono text-right text-[0.6rem] uppercase tracking-[0.18em] text-muted">
              <div className="flex items-center justify-end gap-2">
                <span className="status-dot pulse-dot" /> Replies within 24h
              </div>
              <div className="mt-1">
                Alexandria <Clock seconds={false} className="text-fg" />
              </div>
            </div>
          </div>
          <div className="text-center">
            <Reveal as="h2" className="font-display tight mx-auto max-w-[12ch] text-[clamp(2.9rem,7vw,6.4rem)] font-extrabold">
              Have an idea? Let&apos;s <span className="slant text-red">build</span> it.
            </Reveal>
            <p data-cta-copy className="ar mt-5 text-[clamp(1.15rem,2.2vw,1.7rem)] font-semibold">عندك فكرة؟ خلينا نبنيها.</p>
          </div>
          <div data-cta-copy className="relative flex flex-wrap items-center justify-center gap-2.5 pb-2">
            <Button href="/contact" variant="light" cursor="START">
              Start a project
            </Button>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[3.15rem] items-center gap-2 rounded-full border border-line bg-surface px-5 text-[0.7rem] font-bold uppercase tracking-[0.14em] transition hover:border-[#25d366] hover:bg-[#25d366] hover:text-[#04210f]"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-[3.15rem] items-center gap-2 rounded-full border border-line bg-surface px-5 text-xs font-medium transition hover:border-fg"
            >
              {copied ? <Check size={15} className="text-[#22c55e]" /> : <Copy size={15} />}
              <span className="hidden sm:inline">{copied ? "Copied" : site.email}</span>
              <span className="sm:hidden">{copied ? "Copied" : "Email"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
