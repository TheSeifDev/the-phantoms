"use client";

import { useRef } from "react";
import { ArrowUpRight, Cpu, Layers, ShieldCheck, Wrench } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Counter, Reveal, WordScrub } from "@/components/ui";
import { TLink } from "@/components/layout/PageTransition";

const facts = [
  { k: "Founded", v: 2025, s: "", note: "the first commit" },
  { k: "Based in", t: "Alexandria", note: "Egypt · 31.2001° N" },
  { k: "Members", v: 35, s: "", note: "engineers, designers & researchers" },
  { k: "Shipped", v: 12, s: "+", note: "platforms, apps, AI & tools" },
  { k: "Disciplines", t: "Full Stack+", note: "Software · AI · Hardware · Security" },
] as const;

const pillars = [
  {
    icon: Layers,
    title: "Software, Web & Apps",
    desc: "Production web platforms, mobile & desktop apps, and clean typed APIs built to scale.",
  },
  {
    icon: Cpu,
    title: "AI & Embedded Hardware",
    desc: "Local & cloud AI pipelines, RAG workflows, ESP32/MQTT sensors, and smart devices.",
  },
  {
    icon: ShieldCheck,
    title: "Systems & Security",
    desc: "Resilient data architecture, hardened auth, access control, and security by design.",
  },
  {
    icon: Wrench,
    title: "In-House Tools & Products",
    desc: "Custom dashboards, operational platforms, and developer tools built to solve real bottlenecks.",
  },
] as const;

export function HomeName({ groupPhoto }: { groupPhoto?: string | null }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      // Landscape group photo opens cleanly on scroll
      gsap.fromTo(
        q("[data-plate]"),
        { clipPath: "inset(8% 4% 8% 4% round 32px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 32px)",
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-plate]")[0],
            start: "top 92%",
            end: "center 58%",
            scrub: 0.6,
          },
        },
      );

      // 4 capability cards reveal smoothly
      gsap.fromTo(
        q("[data-pillar]"),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: q("[data-pillars]")[0], start: "top 86%", once: true },
        },
      );

      // Facts strip reveal
      gsap.fromTo(
        q("[data-fact]"),
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: q("[data-facts]")[0], start: "top 88%", once: true },
        },
      );
    },
    { scope: root },
  );

  const photoSrc = groupPhoto ?? "/team/group.jpg";

  return (
    <section ref={root} id="the-name" data-section="The name" className="relative">
      {/* 01 — THE NAME (Balanced editorial row + wide 16:9 team group photo) */}
      <div className="wrap sec-pad">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Heading & Narrative */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-red" />
              <span className="mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                01 — The name
              </span>
            </div>

            <Reveal
              as="h2"
              className="font-display tight mt-6 text-[clamp(2.9rem,6.8vw,6.2rem)] font-extrabold"
            >
              Built in the <span className="slant text-red">shadows.</span>
            </Reveal>

            <WordScrub className="mt-7 max-w-[38rem] text-[clamp(1.08rem,1.65vw,1.35rem)] font-medium leading-[1.5] tracking-[-0.01em] text-fg/90">
              Phantoms is a 35-person engineering team from Alexandria working quietly close to the
              problem — owning every layer across software, hardware, AI, web &amp; mobile apps,
              systems, security, and custom tools so the product feels inevitable.
            </WordScrub>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <span className="script text-[clamp(2rem,3.4vw,2.9rem)] leading-none text-fg">
                Felt everywhere
              </span>
              <TLink href="/about" className="btn btn-light">
                <span>More about us</span>
                <span className="btn-icon">
                  <ArrowUpRight size={15} />
                </span>
              </TLink>
            </div>
          </div>

          {/* Right: Wide Landscape 16:9 Team Group Photo */}
          <div className="lg:col-span-6">
            <div
              data-plate
              className="frame relative aspect-[16/9] w-full overflow-hidden border border-line bg-surface"
              style={{ borderRadius: "var(--r-lg)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoSrc}
                alt="Phantoms engineering team group photo in Alexandria"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505]/80 via-[#050505]/25 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 sm:inset-x-5 sm:bottom-5">
                <span className="mono rounded-full border border-white/15 bg-[#050505]/80 px-3.5 py-1.5 text-[0.58rem] uppercase tracking-[0.18em] text-[#F4F4F6] backdrop-blur-md">
                  Phantoms Team · Alexandria
                </span>
                <span className="mono rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.16em] text-[#F4F4F6]/80 backdrop-blur-md">
                  Est. 2025
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Capability Cards across full container width */}
        <div data-pillars className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                data-pillar
                className="card group flex flex-col gap-3 p-5 transition-colors hover:border-red/60"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-bg text-red transition-colors group-hover:border-red group-hover:bg-red group-hover:text-white">
                    <Icon size={16} />
                  </span>
                  <h3 className="font-display text-base font-bold tracking-[-0.02em] text-fg">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
              </article>
            );
          })}
        </div>

        {/* Clean Facts Strip — subtle border divider only (no ruler ticks, no red line) */}
        <div data-facts className="mt-14 border-t border-line pt-10 sm:mt-20">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {facts.map((f, i) => (
              <div key={f.k} data-fact className={i === 4 ? "col-span-2 sm:col-span-1" : ""}>
                <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                  <span className="text-fg">0{i + 1}</span> · {f.k}
                </div>
                <div className="font-display mt-3 text-[clamp(1.8rem,3.2vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
                  {"v" in f ? (
                    <Counter to={f.v} from={f.v > 1000 ? f.v - 25 : 0} suffix={f.s} />
                  ) : (
                    f.t
                  )}
                </div>
                <div className="mt-2 text-sm text-muted">{f.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
