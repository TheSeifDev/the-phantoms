"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { TLink } from "@/components/layout/PageTransition";
import { site } from "@/data/site";

/**
 * Client-first dock: after the first screen, a small glass pill keeps "Start a project" and WhatsApp
 * one tap away. It steps aside when a real CTA (or the footer) is on screen, and on /contact itself.
 */
export function QuickContact() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setBlocked(seen.size > 0);
      },
      { threshold: 0.12 },
    );
    const attach = () => document.querySelectorAll("#contact-cta, footer, #process").forEach((n) => io.observe(n));
    attach();
    const t = window.setTimeout(attach, 1200);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [pathname]);

  if (pathname?.startsWith("/contact")) return null;
  const show = past && !blocked;

  return (
    <div
      aria-hidden={!show}
      className={`fixed bottom-4 left-1/2 z-40 -translate-x-1/2 transition-[opacity,transform] duration-700 [transition-timing-function:var(--ease)] sm:bottom-6 sm:left-auto sm:right-6 sm:translate-x-0 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="glass-ice flex items-center gap-1.5 !rounded-full p-1.5">
        <span className="hidden items-center gap-2 pl-3 pr-2 text-[0.72rem] font-semibold md:flex">
          <span className="status-dot pulse-dot" /> Replies in 1 working day
        </span>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer"
          tabIndex={show ? 0 : -1}
          aria-label="Chat on WhatsApp"
          className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-ice hover:text-ice"
        >
          <MessageCircle size={16} />
        </a>
        <TLink
          href="/contact"
          tabIndex={show ? 0 : -1}
          className="group flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-red pl-4 pr-1.5 text-[0.74rem] font-bold text-white shadow-[0_0_28px_-6px_var(--glow-red)]"
        >
          Start a project
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-red transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={14} strokeWidth={2.6} />
          </span>
        </TLink>
      </div>
    </div>
  );
}
