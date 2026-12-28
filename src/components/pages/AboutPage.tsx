"use client";
import { useRef } from "react";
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

/* ───────── 03. Milestones: pinned horizontal timeline ───────── */
function Milestones() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = el.querySelector<HTMLElement>("[data-mtrack]")!;
        const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${dist() + window.innerHeight * 0.6}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        tl.to("[data-mline]", { scaleX: 1, ease: "none", duration: 1 }, 0).to(
          track.firstElementChild,
          { x: () => -dist(), ease: "none", duration: 1 },
          0,
        );
        el.querySelectorAll<HTMLElement>("[data-ms]").forEach((m, i, all) => {
          tl.fromTo(
            m.querySelector("[data-mdot]"),
            { scale: 0.4, backgroundColor: "var(--line-strong)" },
            { scale: 1, backgroundColor: "var(--red)", duration: 0.05 },
            (i / all.length) * 0.95,
          );
          tl.fromTo(
            m.querySelector("[data-mbody]"),
            { opacity: 0.65, y: 20 },
            { opacity: 1, y: 0, duration: 0.12 },
            (i / all.length) * 0.95,
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden">
      <div className="flex min-h-[100svh] flex-col justify-center py-20">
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
        </div>
        <div data-mtrack className="relative mt-14 overflow-hidden">
          <div className="relative flex flex-col gap-10 px-[clamp(1.1rem,3.4vw,3.2rem)] lg:w-max lg:flex-row lg:gap-0 lg:pl-[max(3.2rem,calc((100vw-1480px)/2+3.2rem))]">
            <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-line lg:block">
              <div data-mline className="h-full origin-left scale-x-0 bg-red" />
            </div>
            {milestones.map(([y, t, d], i) => (
              <article key={t} data-ms className="relative max-w-[26rem] lg:w-[min(34vw,30rem)] lg:pr-16">
                <span
                  data-mdot
                  className="relative z-10 block h-[15px] w-[15px] rounded-full border-4 border-bg bg-red"
                />
                <div data-mbody className="mt-8">
                  <span className="mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                    {String(i + 1).padStart(2, "0")} · {y}
                  </span>
                  <h3 className="font-display mt-4 text-[clamp(1.8rem,2.8vw,2.7rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
                    {t}
                  </h3>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{d}</p>
                </div>
              </article>
            ))}
            <div className="hidden w-[20vw] lg:block" />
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
