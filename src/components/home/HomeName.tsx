"use client";

import { useRef } from "react";
import { ArrowUpRight, Cpu, Layers, ShieldCheck, Wrench } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion, SplitText } from "@/lib/gsap";
import { Counter, Reveal, WordScrub } from "@/components/ui";
import { PhantomMark } from "@/components/ui/PhantomMark";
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

const capabilities = [
  "Software",
  "Hardware",
  "AI Systems",
  "Web Platforms",
  "Mobile & Desktop Apps",
  "Systems Architecture",
  "Security",
  "Custom Tools",
];

export function HomeName({ groupPhoto }: { groupPhoto?: string | null }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      // Group photo frame opens cleanly on scroll
      gsap.fromTo(
        q("[data-plate]"),
        { clipPath: "inset(10% 6% 10% 6% round 32px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 32px)",
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-plate]")[0],
            start: "top 92%",
            end: "center 55%",
            scrub: 0.6,
          },
        },
      );

      // 4 About capability cards reveal smoothly (theseif.com rhythm)
      gsap.fromTo(
        q("[data-pillar]"),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: q("[data-pillars]")[0], start: "top 84%", once: true },
        },
      );

      // Facts strip reveal
      gsap.fromTo(
        q("[data-fact]"),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: q("[data-facts]")[0], start: "top 86%", once: true },
        },
      );
      gsap.fromTo(
        q("[data-sweep]"),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: q("[data-facts]")[0], start: "top 86%", once: true },
        },
      );

      // Redesigned "The point" dark identity panel
      gsap.fromTo(
        q("[data-identity]"),
        { y: 40, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: q("[data-identity]")[0], start: "top 92%", end: "top 35%", scrub: 0.5 },
        },
      );

      const split = SplitText.create(q("[data-point]"), { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: { trigger: q("[data-point]")[0], start: "top 82%", end: "bottom 48%", scrub: 0.5 },
        },
      );

      gsap.fromTo(
        q("[data-dual]"),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: q("[data-dual-wrap]")[0], start: "top 82%", once: true },
        },
      );

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="the-name" data-section="The name" className="relative">
      {/* 01 — THE NAME (Improved layout inspired by theseif.com About) */}
      <div className="wrap sec-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-red" />
              <span className="mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                01 — The name
              </span>
            </div>

            <Reveal
              as="h2"
              className="font-display tight mt-6 text-[clamp(2.9rem,7.2vw,6.8rem)] font-extrabold"
            >
              Built in the <span className="slant text-red">shadows.</span>
            </Reveal>

            <WordScrub className="mt-7 max-w-[40rem] text-[clamp(1.1rem,1.75vw,1.42rem)] font-medium leading-[1.48] tracking-[-0.01em] text-fg/90">
              Phantoms is a 35-person engineering team from Alexandria working quietly close to the
              problem — owning every layer across software, hardware, AI, web &amp; mobile apps,
              systems, security, and custom tools so the product feels inevitable.
            </WordScrub>

            {/* 4 structured pillars (clean 2x2 grid like theseif.com) */}
            <div data-pillars className="mt-9 grid gap-3 sm:grid-cols-2">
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

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <span className="script text-[clamp(2rem,3.6vw,3rem)] leading-none text-fg">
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

          {/* Right column: Team Group Photo Frame */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div
              data-plate
              className="frame relative aspect-[4/5] w-full overflow-hidden border border-line"
              style={{ borderRadius: "var(--r-lg)" }}
            >
              {groupPhoto ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={groupPhoto}
                    alt="Phantoms engineering team group photo in Alexandria"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#050505]/85 via-[#050505]/30 to-transparent"
                  />
                </>
              ) : (
                /* Clean studio group-portrait frame until public/team/group.jpg is placed */
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0a0a0d] p-8 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(244,244,246,0.22) 1px, transparent 1px)",
                      backgroundSize: "22px 22px",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(60% 50% at 50% 44%, rgba(225,13,13,0.22) 0%, transparent 72%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="grid h-28 w-28 place-items-center rounded-full border border-white/15 bg-[#050505]/80 p-5 shadow-[0_0_40px_rgba(225,13,13,0.28)]">
                      <PhantomMark decorative className="h-full w-full" />
                    </div>
                    <div className="mono mt-6 text-[0.62rem] uppercase tracking-[0.22em] text-[#8B8B93]">
                      Phantoms Crew · Alexandria
                    </div>
                    <div className="font-display slant mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[#F4F4F6]">
                      35 Builders. One Room.
                    </div>
                    <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#8B8B93]">
                      Team group photo frame — ready for your real crew portrait at{" "}
                      <code className="text-[#F4F4F6]/85">public/team/group.jpg</code>.
                    </p>
                  </div>
                </div>
              )}

              {/* Subtle clean frame caption */}
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-2">
                <span className="mono rounded-full border border-white/15 bg-[#050505]/80 px-3.5 py-1.5 text-[0.58rem] uppercase tracking-[0.18em] text-[#F4F4F6] backdrop-blur-md">
                  Phantoms Team · Alexandria
                </span>
                <span className="mono rounded-full border border-white/15 bg-[#050505]/80 px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.16em] text-[#8B8B93] backdrop-blur-md">
                  Est. 2025
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Facts Strip */}
        <div data-facts className="relative mt-16 sm:mt-24">
          <div className="tick-rule" />
          <div data-sweep className="h-[2px] origin-left bg-red" />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-8 sm:grid-cols-3 lg:grid-cols-5">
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

      {/* 02 — REDESIGNED "THE POINT" (inspired by theseif.com Identity — clean dual architecture) */}
      <div className="wrap pb-10">
        <div
          data-identity
          className="ink relative overflow-hidden rounded-[var(--r-lg)] border border-white/12 px-6 py-[clamp(4rem,8vw,7rem)] sm:px-12 lg:px-16"
        >
          {/* Subtle dot grid + crimson atmospheric center glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: "radial-gradient(rgba(244,244,246,0.22) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(58% 52% at 50% 24%, rgba(225,13,13,0.18) 0%, transparent 72%)",
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-red" />
              <span className="mono text-[0.68rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                02 — The point
              </span>
            </div>

            <p
              data-point
              className="font-display tight mt-6 max-w-[18ch] text-[clamp(2.4rem,6vw,5.4rem)] font-extrabold text-[#F4F4F6]"
            >
              We engineer the whole stack so it feels effortless.
            </p>

            {/* Two crisp pillars inspired by theseif.com's Waza (The System) & Takumi (The Experience) */}
            <div data-dual-wrap className="mt-14 grid gap-5 lg:grid-cols-2">
              <article
                data-dual
                className="rounded-[var(--r)] border border-white/10 bg-[#0b0b0f]/80 p-7 backdrop-blur-sm sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="mono text-[0.64rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                    01 · Architecture &amp; Security
                  </span>
                  <span className="h-2 w-2 rounded-full bg-red" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-3xl">
                  The System
                </h3>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-[#a8a8b2]">
                  Software, APIs, databases, AI models, embedded firmware, and security boundaries
                  designed as one coherent system — typed end to end, audited for real traffic, and
                  built to stay maintainable long after launch.
                </p>
              </article>

              <article
                data-dual
                className="rounded-[var(--r)] border border-white/10 bg-[#0b0b0f]/80 p-7 backdrop-blur-sm sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="mono text-[0.64rem] uppercase tracking-[0.2em] text-[#8B8B93]">
                    02 · Craft &amp; Ownership
                  </span>
                  <span className="h-2 w-2 rounded-full bg-red" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-3xl">
                  The Experience
                </h3>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-[#a8a8b2]">
                  Clear hierarchy, purposeful motion, and direct communication with the people
                  building your product — zero sales layers, weekly working builds, and tools
                  crafted so complexity stays out of the user&apos;s way.
                </p>
              </article>
            </div>

            {/* Full capability discipline strip */}
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/10 pt-8">
              {capabilities.map((cap) => (
                <span
                  key={cap}
                  className="mono rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.14em] text-[#F4F4F6]/85"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
