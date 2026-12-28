"use client";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Logo } from "@/components/ui/Brand";
import { WordScrub } from "@/components/ui";
import { Caption, Kanji, Orbit, SectionHead } from "@/components/kit";
import { FounderSpotlight, TeamWall } from "@/components/sections/TeamWall";
import { Memories } from "@/components/sections/Memories";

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

const code = [
  [
    "01",
    "Quietly obsessive",
    "We do the deep work backstage so the product can feel effortless in public.",
    "静",
  ],
  [
    "02",
    "Own the whole stack",
    "One team carries the interface, the API, the model, the firmware and the security boundary.",
    "全",
  ],
  [
    "03",
    "Honest by default",
    "Scope stays visible. Trade-offs get named. Promises stay small and real.",
    "誠",
  ],
  [
    "04",
    "Alexandria-made, world-ready",
    "Rooted in Alexandria, built with the standards and ambition to travel anywhere.",
    "港",
  ],
];

const notes = [
  [
    "A",
    "A face, not a facade",
    "The layered mask keeps the team slightly out of frame. The product, the people using it and the result come first.",
  ],
  [
    "B",
    "A flash of red",
    "Phantom Red (#E10D0D) is the moment an idea stops being theoretical. Signal and action — never background noise.",
  ],
  [
    "C",
    "Eight engineered planes",
    "Every bevel in the mark is a clean geometric plane: dark obsidian depth, deep crimson structure, and a focused center.",
  ],
];

const colors = [
  ["#E10D0D", "Phantom Red", "Action, signal, and pulse."],
  ["#7A0606", "Deep Red", "Structural depth inside the mark."],
  ["#050505", "Ink", "Primary dark ground for focused work."],
  ["#F4F4F6", "Bone", "Primary light ground and crisp text."],
  ["#8B8B93", "Ash", "Secondary technical metadata."],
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

/* ───────── 02. Phantom Code: sticky stack that lights up ───────── */
function PhantomCode() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-code]", el);
      items.forEach((it, i) => {
        gsap.timeline({
          scrollTrigger: {
            trigger: it,
            start: "top 62%",
            end: "bottom 62%",
            onToggle: (s) => s.isActive && setActive(i),
          },
        });
      });
      if (prefersReducedMotion()) return;
      gsap.to("[data-code-glyph]", {
        rotate: 90,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="ink relative text-[#F4F4F6]">
      <div className="wrap grid gap-10 py-[clamp(5rem,10vw,9rem)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-[#F4F4F6]/55">02</span>
              <span className="label">The Phantom code</span>
            </div>
            <h2 className="font-display tight mt-6 text-[clamp(2.6rem,5.4vw,5.4rem)] font-extrabold">
              Four rules we <span className="slant text-red">don&apos;t</span> bend.
            </h2>
            <div className="relative mt-12 hidden aspect-square w-[min(80%,20rem)] lg:block">
              <div data-code-glyph className="absolute inset-0 text-[#F4F4F6]">
                <Orbit className="h-full w-full" />
              </div>
              <div className="absolute inset-0 grid place-items-center">
                {code.map(([n, , , jp], i) => (
                  <span
                    key={n}
                    className={`jp absolute text-[clamp(4rem,7vw,6rem)] transition-all duration-700 [transition-timing-function:var(--ease)] ${
                      active === i ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    }`}
                  >
                    {jp}
                  </span>
                ))}
              </div>
              <span className="mono absolute -bottom-8 left-0 text-[0.62rem] uppercase tracking-[0.18em] text-[#F4F4F6]/45">
                Rule {code[active][0]} / 04
              </span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {code.map(([n, t, d], i) => (
            <article
              key={n}
              data-code
              className={`border-t border-white/12 py-10 transition-opacity duration-500 lg:min-h-[52vh] lg:py-16 ${
                active === i ? "opacity-100" : "lg:opacity-30"
              }`}
            >
              <div className="flex items-baseline gap-5">
                <span className="mono text-[0.7rem] text-[#F4F4F6]/55">{n}</span>
                <h3 className="font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-extrabold tracking-[-0.045em]">
                  {t}
                </h3>
              </div>
              <p className="mt-5 max-w-md pl-10 text-[1.05rem] leading-relaxed text-[#F4F4F6]/65">
                {d}
              </p>
            </article>
          ))}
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
            { opacity: 0.25, y: 20 },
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
            index="03"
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

/* ───────── 04. Mark book (clean, zero Orbit ring on logo, 5-swatch grid) ───────── */
function MarkBook() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el.querySelectorAll("[data-note]"),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-sw]"),
        { clipPath: "inset(100% 0 0 0 round 22px)" },
        {
          clipPath: "inset(0% 0 0 0 round 22px)",
          duration: 1.15,
          ease: "expo.inOut",
          stagger: 0.08,
          scrollTrigger: { trigger: el.querySelector("[data-sws]"), start: "top 86%", once: true },
        },
      );
      gsap.fromTo(
        "[data-mark]",
        { y: 24, scale: 0.88 },
        {
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="sec-pad">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Mark book"
          title={
            <>
              Why it <span className="slant text-red">looks</span> like this.
            </>
          }
          aside={
            <TLink
              href="/brand"
              className="mono inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-fg transition hover:text-red"
            >
              Inspect full brand kit <ArrowUpRight size={14} className="text-red" />
            </TLink>
          }
        />
        <div className="mt-14 grid gap-3 lg:grid-cols-12">
          <div className="ink relative grid min-h-[24rem] place-items-center overflow-hidden rounded-[var(--r-lg)] border border-white/10 p-10 lg:col-span-5 lg:row-span-3">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(62% 58% at 50% 48%, rgba(225,13,13,0.22), rgba(122,6,6,0.08) 48%, transparent 76%)",
              }}
            />
            <div data-mark className="relative z-10 flex flex-col items-center">
              <Logo size={220} decorative className="drop-shadow-[0_24px_50px_rgba(225,13,13,0.28)]" />
            </div>
            <Kanji className="absolute right-6 top-6 text-[1.4rem] text-[#F4F4F6]/25">幽霊</Kanji>
          </div>
          {notes.map(([k, t, d]) => (
            <article key={k} data-note className="card flex gap-6 p-7 sm:p-8 lg:col-span-7">
              <span className="font-display slant text-[3rem] font-extrabold leading-none text-red">
                {k}
              </span>
              <div>
                <h3 className="font-display text-[1.6rem] font-extrabold tracking-[-0.04em]">{t}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{d}</p>
              </div>
            </article>
          ))}
        </div>
        <div data-sws className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {colors.map(([c, t, l]) => (
            <div
              key={c}
              data-sw
              className="relative flex min-h-[11rem] flex-col justify-between rounded-[var(--r)] border border-line p-5"
              style={{
                background: c,
                color: c === "#F4F4F6" || c === "#8B8B93" ? "#050505" : "#F4F4F6",
              }}
            >
              <span className="mono text-[0.64rem] uppercase tracking-[0.18em] opacity-75">{c}</span>
              <div>
                <div className="font-display text-[1.45rem] font-extrabold tracking-[-0.04em]">
                  {t}
                </div>
                <div className="mt-1 text-xs leading-snug opacity-75">{l}</div>
              </div>
            </div>
          ))}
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
          index="05"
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
        <TeamWall photos={photos} mode="roster" />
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
          index="07"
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
      <PhantomCode />
      <Milestones />
      <MarkBook />
      <TeamSection photos={photos} />
      <div className="border-t border-line pt-12">
        <Memories photos={memories} full heading index="06" />
      </div>
      <WhyClients />
    </>
  );
}
