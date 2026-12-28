import { ArrowUpRight } from "lucide-react";
import { Lock } from "lucide-react";
import { TLink } from "@/components/layout/PageTransition";
import { Logo } from "@/components/ui/Brand";
import { nav, site } from "@/data/site";
import { BackToTop } from "@/components/layout/BackToTop";
import { FooterClock, FooterForm } from "@/components/layout/FooterBits";

const cols = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      ...nav,
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Studio",
    links: [
      { href: "/brand", label: "Brand & Mark" },
      { href: "/services#process", label: "How we work" },
      { href: "/about#team", label: "Team" },
      { href: "/graduation/rafiq", label: "RAFIQ" },
      { href: "", label: "OMNI", locked: true },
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
    <footer className="ink relative mt-8 overflow-hidden rounded-t-[var(--r-lg)] border-t border-white/15">
      <div className="wrap relative pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <Logo size={46} decorative />
              <div>
                <div className="font-display slant text-xl font-extrabold tracking-[-0.04em] text-[#F4F4F6]">
                  PHANTOMS
                </div>
                <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-[#8B8B93]">
                  Software · Hardware · AI · Systems · Security · Tools
                </div>
              </div>
            </div>
            <h3 className="font-display tight mt-8 max-w-[14ch] text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold text-[#F4F4F6]">
              Let&apos;s build something <span className="slant text-red">worth</span> shipping.
            </h3>
            <div className="relative mt-3 inline-block">
              <div className="script text-[clamp(1.7rem,3vw,2.45rem)] leading-[1.2] text-[#F4F4F6]/90">
                Design from the shadow
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-[2%] h-2.5 w-[94%] overflow-visible"
              >
                <path
                  d="M2 9 C 70 3, 150 2, 298 7"
                  fill="none"
                  stroke="var(--red)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <FooterForm />
            <p className="ar mt-4 text-base font-medium text-[#8B8B93]" dir="rtl">
              من خلف الشاشة إلى أرض الواقع
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="caption caption-top !text-[#8B8B93]">{c.title}</div>
                <ul className="mt-5 space-y-1.5">
                  {c.links.map((l: { href: string; label: string; locked?: boolean }) => (
                    <li key={l.label}>
                      {l.locked ? (
                        <span
                          aria-disabled="true"
                          className="inline-flex cursor-not-allowed items-center gap-2 py-1 text-[1rem] font-semibold tracking-[-0.01em] text-[#8B8B93]/75"
                        >
                          <span>{l.label}</span>
                          <span className="mono inline-flex items-center gap-1 rounded-full border border-white/12 px-2 py-0.5 text-[0.52rem] uppercase tracking-[0.14em] text-[#8B8B93]">
                            <Lock size={9} className="text-red" /> Soon
                          </span>
                        </span>
                      ) : (
                        <TLink
                          href={l.href}
                          className="group inline-flex items-center gap-2 py-1 text-[1rem] font-semibold tracking-[-0.01em] text-[#F4F4F6]/85 transition-colors hover:text-[#F4F4F6]"
                        >
                          <span className="roll" data-text={l.label}>
                            <span>{l.label}</span>
                          </span>
                          <ArrowUpRight
                            size={14}
                            className="-translate-x-1 text-[#8B8B93] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                          />
                        </TLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 space-y-4 border-t border-white/12 pt-6 sm:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="mono flex items-center gap-2 text-[0.64rem] uppercase tracking-[0.18em] text-[#F4F4F6]/75">
                  <span className="status-dot pulse-dot" /> Open for new projects
                </span>
                <FooterClock />
              </div>
              <div className="mono flex flex-wrap justify-between gap-3 text-[0.64rem] uppercase tracking-[0.16em] text-[#8B8B93]">
                <a
                  href={`mailto:${site.email}`}
                  className="link-u normal-case tracking-[0.04em] text-[#F4F4F6]"
                >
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
          <svg
            aria-hidden="true"
            role="presentation"
            viewBox="0 0 1200 185"
            className="relative z-[1] block h-auto w-full overflow-visible fill-[#16161b]"
          >
            <text
              x="600"
              y="162"
              textAnchor="middle"
              className="font-display font-extrabold"
              style={{ fontSize: "212px", letterSpacing: "-0.06em", fontStyle: "italic" }}
            >
              PHANTOMS
            </text>
          </svg>
        </div>
        <div className="mono flex flex-col items-center justify-between gap-3 border-t border-white/12 py-5 text-[0.64rem] uppercase tracking-[0.16em] text-[#8B8B93] sm:flex-row">
          <span>© {new Date().getFullYear()} Phantoms · All rights reserved</span>
          <span className="normal-case tracking-[0.04em]">
            Design from the shadow · Built in Alexandria
          </span>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
