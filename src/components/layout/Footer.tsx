import { ArrowUpRight } from "lucide-react";
import { TLink } from "@/components/layout/PageTransition";
import { Logo } from "@/components/ui/Brand";
import { nav, site } from "@/data/site";
import { BackToTop } from "@/components/layout/BackToTop";
import { FooterClock, FooterForm } from "@/components/layout/FooterBits";

const cols = [
  { title: "Explore", links: [{ href: "/", label: "Home" }, ...nav] },
  {
    title: "Studio",
    links: [
      { href: "/process", label: "How we work" },
      { href: "/memories", label: "Memories" },
      { href: "/flagship/rafiq", label: "RAFIQ" },
      { href: "/flagship/omni", label: "OMNI" },
    ],
  },
  {
    title: "Reach",
    links: [
      { href: `mailto:${site.email}`, label: "Email" },
      { href: site.whatsapp, label: "WhatsApp" },
      { href: `tel:${site.phone.replace(/\s/g, "")}`, label: "Call" },
      { href: site.github, label: "GitHub" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="ink relative mt-6 overflow-hidden rounded-t-[var(--r-lg)]">
      <div className="wrap relative pt-16 sm:pt-20">
        <div aria-hidden className="sun absolute bottom-[12%] right-[14%] z-0 h-20 w-20 sm:h-36 sm:w-36" />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Logo size={44} />
              <div>
                <div className="font-display slant text-xl font-extrabold tracking-[-0.04em]">PHANTOMS</div>
                <div className="mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">Product team · Alexandria</div>
              </div>
            </div>
            <p className="script mt-10 text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-white">Design from the shadow</p>
            <h3 className="font-display tight mt-5 max-w-[14ch] text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold">
              Let&apos;s build something <span className="slant text-red">worth</span> shipping.
            </h3>
            <FooterForm />
            <p className="ar mt-4 text-base text-white/55">فريق شغله بيتكلم عنه.</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="caption caption-top !text-white/45">{c.title}</div>
                <ul className="mt-5 space-y-1.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <TLink href={l.href} className="group inline-flex items-center gap-2 py-1 text-[1.05rem] font-semibold tracking-[-0.01em] text-white/85 hover:text-white">
                        <span className="roll" data-text={l.label}>
                          <span>{l.label}</span>
                        </span>
                        <ArrowUpRight size={14} className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </TLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 space-y-4 border-t border-white/10 pt-6 sm:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="mono flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em] text-white/60">
                  <span className="status-dot pulse-dot" /> Open for new projects
                </span>
                <FooterClock />
              </div>
              <div className="mono flex flex-wrap justify-between gap-3 text-[0.62rem] uppercase tracking-[0.16em] text-white/45">
                <a href={`mailto:${site.email}`} className="link-u normal-case tracking-[0.04em] text-white/75">
                  {site.email}
                </a>
                <span>
                  {site.location} · {site.coords}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div aria-hidden className="relative mt-16 select-none sm:mt-24">
          <div className="font-display slant w-full relative z-[1] text-center font-extrabold leading-[0.78] tracking-[-0.07em] text-[#141922]" style={{ fontSize: "clamp(4rem,17.6vw,22rem)" }}>
            PHANTOMS
          </div>
          <span className="jp vertical absolute right-0 top-2 text-sm text-white/30">幽霊</span>
        </div>
        <div className="mono flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 text-[0.6rem] uppercase tracking-[0.16em] text-white/45 sm:flex-row">
          <span>© {new Date().getFullYear()} Phantoms · All rights reserved</span>
          <span className="normal-case tracking-[0.04em]">Built in the shadows. Felt everywhere.</span>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
