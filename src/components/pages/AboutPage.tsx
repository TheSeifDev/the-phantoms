"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { WordScrub } from "@/components/ui";
import { Caption, SectionHead } from "@/components/kit";
import { FounderSpotlight } from "@/components/sections/TeamWall";
import { LegacyRoster } from "@/components/sections/LegacyRoster";
import { HomeMemories } from "@/components/home/HomeMemories";

const milestones = [
  [
    "2025",
    "Founded in Alexandria",
    "A small product-minded engineering crew starts shipping together from the Mediterranean coast.",
  ],
  [
    "2025",
    "First production platforms",
    "Early software & web work proves the habit: sharp architecture, disciplined craft, visible weekly progress.",
  ],
  [
    "2025 — now",
    "RAFIQ live prototype",
    "Our local-first Arabic AI companion moves from graduation concept to a working offline product prototype.",
  ],
  [
    "2026",
    "OMNI in development",
    "A swarm robotics system takes shape across Three.js simulation, ESP32 embedded firmware and shared MQTT control.",
  ],
  [
    "Now",
    "35 engineers, one standard",
    "Six tracks spanning software, AI, hardware, security and design working under one promise: make the hard parts dependable.",
  ],
];

const reasons = [
  [
    "01",
    "You get the actual builders",
    "No sales layer between the brief and the engineers shaping the system. You talk directly to the people shipping the code.",
  ],
  [
    "02",
    "The first week has a shape",
    "We turn an open question into a real scope, architecture map and clickable prototype before a long build disappears over the horizon.",
  ],
  [
    "03",
    "Hardware to cloud in one room",
    "Software, AI models, mobile apps, embedded ESP32 firmware, security hardening and internal tools under one roof.",
  ],
  [
    "04",
    "Small enough to care",
    "35 engineers gives us serious range without turning your system into a queue number. The work stays close and accountable.",
  ],
];

/* ───────── 01. Manifesto ───────── */
function Manifesto({ groupPhoto }: { groupPhoto?: string | null }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const frame = el.querySelector("[data-ab-group]");
      if (frame) {
        gsap.fromTo(
          frame,
          { clipPath: "inset(14% 6% 14% 6% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top 88%", end: "top 34%", scrub: 0.6 },
          },
        );
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} className="sec-pad relative">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-4">
            <span className="mono text-[0.7rem] text-muted">01</span>
            <span className="label">Manifesto</span>
          </div>
          <Caption className="mt-10 hidden lg:flex" lines={["Make", "it", "obvious"]} />
        </div>
        <div className="lg:col-span-9">
          <WordScrub className="font-display tight text-[clamp(2.2rem,5.2vw,5rem)] font-extrabold">
            Make the complex feel obvious. We sit close to the problem, cut what does not matter and build the rest like it has to last — because it does.
          </WordScrub>
          <div className="mt-12 grid gap-6 border-t border-line pt-8 text-muted sm:grid-cols-2">
            <p className="leading-relaxed">
              Phantoms is a 35-person engineering studio from Alexandria. Architecture, interface, software, AI, hardware, security and launch stay with the same people from first question to final release.
            </p>
            <p className="ar text-lg leading-loose text-fg/80" dir="rtl">
              بنشتغل بهدوء، قريبين من المشكلة، ومهتمين بالنتيجة الحقيقية أكتر من الدوشة اللي حواليها.
            </p>
          </div>
          {groupPhoto && (
            <figure
              data-ab-group
              className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[var(--r-lg)] border border-line bg-[#050505]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={groupPhoto}
                alt="Phantoms engineering team in Alexandria"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <figcaption className="mono absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-[#F4F4F6] backdrop-blur-md">
                Alexandria · 35 engineers · Six tracks
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

/* ───────── 02. Milestones: sticky story timeline ───────── */
function Milestones() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const last = milestones.length - 1;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const entries = gsap.utils.toArray<HTMLElement>("[data-ms]", el);
      entries.forEach((entry, i) => {
        gsap.timeline({
          scrollTrigger: {
            trigger: entry,
            start: "top 55%",
            end: "bottom 45%",
            onToggle: (s) => s.isActive && setActive(i),
          },
        });
      });
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        "[data-rail]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-ms-list]", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        },
      );
      entries.forEach((entry) => {
        gsap.fromTo(
          entry,
          { opacity: 0, y: 70, rotateX: 10 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: entry, start: "top 88%", once: true },
          },
        );
        gsap.fromTo(
          entry.querySelector("[data-ms-card]"),
          { yPercent: 0 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: { trigger: entry, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      gsap.to("[data-year-glow]", {
        scale: 1.25,
        opacity: 0.75,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-year]",
        { yPercent: 60, opacity: 0, filter: "blur(8px)" },
        { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "expo.out", overwrite: true },
      );
      gsap.fromTo(
        "[data-year-bar]",
        { scaleX: 0 },
        { scaleX: (active + 1) / milestones.length, duration: 0.6, ease: "expo.inOut", overwrite: true },
      );
    },
    { dependencies: [active], scope: root },
  );

  const [year, title, body] = milestones[active];

  return (
    <section ref={root} className="relative sec-pad border-t border-line">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Milestones"
          title={
            <>
              A short <span className="slant text-red">story,</span> so far.
            </>
          }
          aside={<p>From one room in Alexandria to six engineering tracks and two graduation systems.</p>}
        />

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Sticky chapter counter */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[28vh]">
              <div className="flex items-center gap-4">
                <span className="mono text-[0.7rem] text-muted">
                  {String(active + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
                </span>
                <span className="h-px w-10 bg-line-strong" />
              </div>
              <span
                aria-hidden
                data-year-glow
                className="pointer-events-none absolute left-[10%] top-[52%] h-40 w-[min(22rem,60%)] rounded-full opacity-60 blur-3xl"
                style={{ background: "radial-gradient(closest-side, rgba(225,13,13,0.5), transparent)" }}
              />
              <div className="relative mt-8 overflow-hidden py-1">
                <div key={active} data-year className="relative font-display text-[clamp(5rem,10vw,10rem)] font-extrabold leading-[0.85] tracking-[-0.07em]">
                  {year.includes("—") ? (
                    <>
                      {year.split("—")[0].trim()} <span className="slant text-red">—</span> {year.split("—")[1].trim()}
                    </>
                  ) : (
                    <span className={active === last ? "text-red" : ""}>{year}</span>
                  )}
                </div>
              </div>
              <div key={`t-${active}`} className="mt-8 max-w-md">
                <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
                  {title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">{body}</p>
              </div>
              <div className="mt-10 h-[3px] w-full max-w-md overflow-hidden rounded-full bg-line">
                <div data-year-bar className="h-full origin-left rounded-full bg-red" />
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative lg:col-span-6 lg:col-start-7">
            <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-line lg:left-[11px]">
              <div data-rail className="h-full w-full origin-top bg-gradient-to-b from-red via-red to-[#7A0606]" />
            </div>
            <ol data-ms-list className="space-y-8 lg:space-y-12" style={{ perspective: 1000 }}>
              {milestones.map(([y, t, d], i) => {
                const isActive = i === active;
                return (
                  <li key={t} data-ms className="relative pl-9 lg:pl-14">
                    <span
                      aria-hidden
                      className={`absolute left-0 top-9 grid h-[15px] w-[15px] place-items-center rounded-full border-[3px] border-bg transition-all duration-500 lg:left-1 lg:h-[23px] lg:w-[23px] ${
                        isActive ? "scale-125 bg-red shadow-[0_0_0_6px_rgba(225,13,13,0.18),0_0_24px_rgba(225,13,13,0.55)]" : "bg-line-strong"
                      }`}
                    />
                    <article
                      data-ms-card
                      className={`card group relative overflow-hidden p-6 transition-[border-color,opacity,transform] duration-700 sm:p-8 ${
                        isActive ? "border-red/45 opacity-100" : "opacity-70"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${isActive ? "opacity-100" : "opacity-0"}`}
                        style={{ background: "radial-gradient(120% 90% at 0% 0%, rgba(225,13,13,0.14), transparent 60%)" }}
                      />
                      <span className="mono relative inline-flex rounded-full border border-line px-3 py-1 text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                        {String(i + 1).padStart(2, "0")} · {y}
                      </span>
                      <h3 className="relative mt-5 font-display text-[clamp(1.7rem,3vw,2.8rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
                        {t}
                      </h3>
                      <p className="relative mt-4 max-w-lg leading-relaxed text-muted">{d}</p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 05. Team (#team) — unified into About ───────── */
function TeamSection({ photos }: { photos: Record<string, string> }) {
  return (
    <section
      id="team"
      data-section="Team"
      className="sec-pad scroll-mt-24 border-t border-line"
    >
      <div className="wrap">
        <SectionHead
          index="03"
          label="The team"
          title={
            <>
              Thirty-five <span className="slant text-red">phantoms.</span>
            </>
          }
          aside={
            <p>
              Filter by track or click any card to inspect a Phantom ID and full profile. The people you talk to are the engineers who build.
            </p>
          }
        />
        <div className="mt-12">
          <FounderSpotlight photos={photos} />
        </div>
        <LegacyRoster photos={photos} />
      </div>
    </section>
  );
}

/* ───────── 07. Why clients: hover-fill rows ───────── */
function WhyClients() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el.querySelectorAll("[data-why]"),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="sec-pad pt-0">
      <div className="wrap">
        <SectionHead
          index="05"
          label="Why clients stay"
          title={
            <>
              Less hand-off. More <span className="slant text-red">ownership.</span>
            </>
          }
        />
        <div className="mt-14 border-b border-line">
          {reasons.map(([n, t, d]) => (
            <article
              key={n}
              data-why
              className="group relative grid gap-4 overflow-hidden border-t border-line px-2 py-8 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-10"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 rounded-[var(--r)] bg-fg transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-y-100"
              />
              <span className="mono relative text-[0.7rem] text-muted transition-colors duration-500 group-hover:text-bg/70 lg:col-span-1">
                {n}
              </span>
              <h3 className="font-display relative text-[clamp(1.7rem,3.2vw,3rem)] font-extrabold tracking-[-0.045em] transition-colors duration-500 group-hover:text-bg lg:col-span-6">
                {t}
              </h3>
              <p className="relative max-w-md leading-relaxed text-muted transition-colors duration-500 group-hover:text-bg/70 lg:col-span-5">
                {d}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPage({
  photos = {},
  groupPhoto = null,
  memories = [],
}: {
  photos?: Record<string, string>;
  groupPhoto?: string | null;
  memories?: string[];
}) {
  return (
    <>
      <Manifesto groupPhoto={groupPhoto} />
      <Milestones />
      <TeamSection photos={photos} />
      <HomeMemories photos={memories.slice(0, 6)} index="04" showCta={false} border={false} />
      <WhyClients />
    </>
  );
}
