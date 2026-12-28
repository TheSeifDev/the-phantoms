"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, AudioLines, Boxes, Cpu, DatabaseZap, ShieldCheck } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import RafiqSvgFace from "@/components/rafiq/RafiqSvgFace";
import { Orbit, Scramble } from "@/components/kit";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";

const rafiq = getProject("rafiq")!;
const omni = getProject("omni")!;

const showcase = [
  {
    p: rafiq,
    n: "01",
    kind: "Assistive AI companion",
    line: "Remembers names, routines and medication — in Egyptian Arabic, without needing the internet.",
    specs: [
      ["Runs on", "Home workstation"],
      ["Language", "Arabic · ar-EG"],
      ["Memory", "Local RAG"],
      ["Network", "Optional"],
    ],
    href: "/graduation/rafiq",
    live: site.rafiqUrl,
  },
  {
    p: omni,
    n: "02",
    kind: "Swarm robotics platform",
    line: "Thousands of small units moving as one — steered by a protocol the simulator and hardware share.",
    specs: [
      ["Runs on", "ESP32 units"],
      ["Bus", "MQTT"],
      ["Lab", "Three.js · 60fps"],
      ["Units sim", "4,096"],
    ],
    href: "/graduation/omni",
    live: undefined,
  },
];

const compare: [string, string, string][] = [
  ["Domain", "Health & care", "Robotics"],
  ["Stage", "Live prototype", "In development"],
  ["Interface", "Voice + caregiver app", "Browser lab + hardware"],
  ["Hard part", "Trust, privacy, Arabic", "Coordination at scale"],
  ["Core tech", "Local LLM · RAG · Expo", "ESP32 · MQTT · Three.js"],
  ["Team", "Product · AI · Mobile", "Embedded · 3D · Systems"],
];

const transfers = [
  {
    icon: DatabaseZap,
    title: "Private AI on your data",
    from: "RAFIQ",
    body: "Local models and retrieval that answer from your documents — without shipping them to a third party.",
  },
  {
    icon: AudioLines,
    title: "Arabic voice interfaces",
    from: "RAFIQ",
    body: "Speech in, speech out, tuned for Egyptian Arabic and for people who are not 'tech users'.",
  },
  {
    icon: Cpu,
    title: "IoT & embedded control",
    from: "OMNI",
    body: "ESP32 firmware, MQTT backbones and dashboards that show what every device is doing.",
  },
  {
    icon: Boxes,
    title: "Real-time 3D & simulation",
    from: "OMNI",
    body: "Digital twins and browser simulations that let you test behaviour before the hardware exists.",
  },
];

const roadmap = [
  { when: "Q4 2025", what: "RAFIQ v0.1", note: "first offline conversation", done: true },
  { when: "Q1 2026", what: "Caregiver app", note: "reminders + SOS chain", done: true },
  { when: "Q2 2026", what: "OMNI simulator", note: "formation engine", done: true },
  { when: "Q3 2026", what: "Shared protocol", note: "sim ⇄ hardware over MQTT", done: false },
  { when: "2027", what: "Physical swarm", note: "coordinated units", done: false },
];

/* ───────── 1. Graduation switcher: pinned stage, iris wipe from RAFIQ to OMNI ───────── */
function Switcher() {
  const root = useRef<HTMLElement>(null);
  const [cur, setCur] = useState(0);
  const last = useRef(0);
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=145%",
            pin: true,
            scrub: 0.75,
            onUpdate: (s) => {
              const i = s.progress > 0.5 ? 1 : 0;
              if (i !== last.current) {
                last.current = i;
                setCur(i);
              }
            },
          },
        });
        tl.fromTo("[data-wipe]", { clipPath: "circle(0% at 72% 50%)" }, { clipPath: "circle(140% at 72% 50%)", duration: 1 }, 0.1)
          .fromTo("[data-copy='0']", { opacity: 1, y: 0 }, { opacity: 0, y: -48, duration: 0.35 }, 0.25)
          .fromTo("[data-copy='1']", { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.35 }, 0.6)
          .fromTo("[data-face]", { scale: 1, rotate: 0 }, { scale: 0.72, rotate: -12, duration: 0.8 }, 0.1)
          .fromTo("[data-bar]", { scaleY: 0 }, { scaleY: 1, duration: 1.1 }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="Graduation projects" className="relative overflow-hidden lg:h-screen">
      {/* desktop pinned stage */}
      <div className="absolute inset-0 hidden lg:block">
        <div className="absolute inset-0 bg-surface">
          <div data-face className="absolute right-[8%] top-1/2 aspect-square w-[min(40vw,36rem)] -translate-y-1/2">
            <Orbit className="h-full w-full text-fg/80" inset="14%">
              <RafiqSvgFace className="h-full w-full" interactive label="RAFIQ face — click to change mood" />
            </Orbit>
          </div>
        </div>
        <div data-wipe className="ink absolute inset-0" style={{ clipPath: "circle(0% at 72% 50%)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/opt/work-omni-swarm.webp"
            alt="OMNI swarm simulation"
            loading="lazy"
            decoding="async"
            className="absolute inset-y-0 right-0 h-full w-[68%] object-cover opacity-90 [mask-image:linear-gradient(to_right,transparent,#000_35%)]"
          />
        </div>
        {/* project rail */}
        <div className="absolute left-[clamp(1.1rem,3.4vw,3.2rem)] top-1/2 z-10 flex -translate-y-1/2 gap-4">
          <div className="relative w-px bg-current/15 opacity-60">
            <div data-bar className="absolute inset-0 origin-top bg-red" />
          </div>
          <ul className="space-y-10 py-2">
            {showcase.map((s, i) => (
              <li
                key={s.n}
                className={`mono text-[0.62rem] uppercase tracking-[0.18em] transition-colors duration-500 ${cur === 1 ? "text-[#F4F4F6]" : ""} ${cur === i ? "" : "opacity-40"}`}
              >
                {s.n}
                <br />
                {s.p.title}
              </li>
            ))}
          </ul>
        </div>
        {/* copy layers */}
        {showcase.map((s, i) => (
          <div
            key={s.n}
            data-copy={i}
            className={`absolute left-[calc(clamp(1.1rem,3.4vw,3.2rem)+7rem)] top-1/2 z-10 w-[min(40vw,34rem)] -translate-y-1/2 ${i === 1 ? "ink !bg-transparent" : ""}`}
            style={i === 1 ? { opacity: 0 } : undefined}
          >
            <span className={`mono text-[0.62rem] uppercase tracking-[0.2em] ${i === 1 ? "text-[#F4F4F6]/60" : "text-muted"}`}>
              Graduation {s.n} · {s.kind}
            </span>
            <h2 className="num-xl slant mt-5 text-[clamp(5rem,10vw,10rem)]">{s.p.title}</h2>
            <p className="mt-6 max-w-md text-[clamp(1.05rem,1.4vw,1.3rem)] leading-snug">{s.line}</p>
            <dl className="mt-8 grid max-w-md grid-cols-2 gap-2">
              {s.specs.map(([k, v]) => (
                <div key={k} className="card px-4 py-3">
                  <dt className={`mono text-[0.54rem] uppercase tracking-[0.16em] ${i === 1 ? "text-[#F4F4F6]/55" : "text-muted"}`}>{k}</dt>
                  <dd className="mt-1 text-[0.95rem] font-bold">
                    <Scramble text={v} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <TLink href={s.href} className={`btn ${i === 1 ? "btn-red" : "btn-light"}`}>
                <span>Full case study</span>
                <span className="btn-icon">
                  <ArrowUpRight size={16} />
                </span>
              </TLink>
              {s.live && (
                <a href={s.live} target="_blank" rel="noreferrer" className="link-u text-[0.7rem] font-bold uppercase tracking-[0.14em]">
                  Try it live ↗
                </a>
              )}
            </div>
          </div>
        ))}
        <div className={`mono absolute bottom-8 right-[clamp(1.1rem,3.4vw,3.2rem)] z-10 text-[0.6rem] uppercase tracking-[0.18em] ${cur === 1 ? "text-[#F4F4F6]/55" : "text-muted"}`}>
          scroll · {cur === 0 ? "next: OMNI" : "back: RAFIQ"}
        </div>
      </div>

      {/* mobile / reduced: stacked */}
      <div className="wrap space-y-3 py-16 lg:hidden">
        {showcase.map((s, i) => (
          <article key={s.n} className={`overflow-hidden rounded-[var(--r-lg)] border ${i === 1 ? "ink border-white/12" : "border-line bg-surface"}`}>
            <div className="relative grid h-72 place-items-center overflow-hidden">
              {i === 0 ? (
                <Orbit className="aspect-square w-[min(70%,18rem)] text-fg/80" inset="14%">
                  <RafiqSvgFace className="h-full w-full" interactive label="RAFIQ face" />
                </Orbit>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/opt/work-omni-swarm.webp" alt="OMNI swarm simulation" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              )}
            </div>
            <div className="p-6">
              <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                Graduation {s.n} · {s.kind}
              </span>
              <h2 className="num-xl slant mt-4 text-[4.5rem]">{s.p.title}</h2>
              <p className="mt-4 text-[1.02rem] leading-snug">{s.line}</p>
              <dl className="mt-6 grid grid-cols-2 gap-2">
                {s.specs.map(([k, v]) => (
                  <div key={k} className="card px-3 py-2.5">
                    <dt className="mono text-[0.52rem] uppercase tracking-[0.16em] text-muted">{k}</dt>
                    <dd className="mt-1 text-[0.9rem] font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
              <TLink href={s.href} className={`btn mt-6 ${i === 1 ? "btn-red" : "btn-light"}`}>
                <span>Full case study</span>
                <span className="btn-icon">
                  <ArrowUpRight size={16} />
                </span>
              </TLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────── 2. Chapters: sticky name left, problem → approach → proof right ───────── */
function Chapter({ i }: { i: number }) {
  const root = useRef<HTMLElement>(null);
  const s = showcase[i];
  const dark = i === 1;
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-blk]", el).forEach((b) =>
        gsap.fromTo(
          b,
          { y: 54, opacity: 0, rotateX: -7 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: { trigger: b, start: "top 84%", once: true },
          },
        ),
      );
      gsap.fromTo(
        el.querySelectorAll("[data-hl]"),
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el.querySelector("[data-hls]"), start: "top 80%", once: true },
        },
      );
    },
    { scope: root },
  );
  const blocks = [
    ["The problem", s.p.challenge],
    ["Our approach", s.p.solution],
  ];
  return (
    <section ref={root} data-section={s.p.title} className={`relative sec-pad ${dark ? "ink" : ""}`}>
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
              Chapter {s.n} / 02
            </span>
            <h2 className="num-xl slant mt-5 text-[clamp(4.5rem,9vw,9rem)]">{s.p.title}</h2>
            <p className="mt-5 max-w-sm text-[1.05rem] leading-snug">{s.p.tagline}</p>
            <div className="mt-7 space-y-2 text-[0.8rem]">
              <div className="flex justify-between border-t border-line py-2.5">
                <span className="text-muted">Status</span>
                <span className="flex items-center gap-2 font-semibold">
                  <span className="status-dot" /> {s.p.status.replace(/^Graduation · |^Flagship · /, "")}
                </span>
              </div>
              <div className="flex justify-between border-t border-line py-2.5">
                <span className="text-muted">Timeline</span>
                <span className="font-semibold">{s.p.year}</span>
              </div>
              <div className="flex justify-between gap-6 border-y border-line py-2.5">
                <span className="text-muted">We did</span>
                <span className="text-right font-semibold">{s.p.role}</span>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <TLink href={s.href} className={`btn ${dark ? "btn-red" : "btn-light"}`}>
                <span>Open {s.p.title}</span>
                <span className="btn-icon">
                  <ArrowUpRight size={16} />
                </span>
              </TLink>
            </div>
          </div>
        </div>
        <div className="space-y-3 [perspective:1100px] lg:col-span-7">
          {blocks.map(([k, v], b) => (
            <article key={k} data-blk className="card p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">{k}</span>
                <span className="mono text-[0.6rem] text-muted">0{b + 1}</span>
              </div>
              <p className="font-display mt-6 text-[clamp(1.4rem,2.2vw,2rem)] font-bold leading-[1.15] tracking-[-0.03em]">{v}</p>
            </article>
          ))}
          <article data-blk data-hls className="card p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">What it proves</span>
              <span className="mono text-[0.6rem] text-muted">03</span>
            </div>
            <ul className="mt-6 divide-y divide-[var(--line)]">
              {s.p.highlights.map((h) => (
                <li key={h} data-hl className="flex items-start gap-4 py-4 text-[1rem]">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-red" /> {h}
                </li>
              ))}
            </ul>
          </article>
          <div data-blk className="flex flex-wrap gap-2 pt-2">
            {s.p.stack.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 3. Side by side ───────── */
function Compare() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-row]",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        },
      );
      gsap.fromTo(
        "[data-col-hl]",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "expo.inOut",
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        },
      );
    },
    { scope: root },
  );
  return (
    <section ref={root} data-section="Side by side" className="relative sec-pad">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="label">Side by side</span>
            <h2 className="font-display tight mt-5 text-[clamp(2.4rem,4.8vw,4.6rem)] font-extrabold">
              Two problems. <span className="slant text-red">One</span> team.
            </h2>
          </div>
          <p className="max-w-sm text-[0.92rem] leading-relaxed text-muted">
            Different industries, the same habits: start from the hardest constraint, prototype early, and stay honest about what works.
          </p>
        </div>
        <div className="card relative mt-12 overflow-hidden">
          <div aria-hidden data-col-hl className="absolute inset-y-0 left-[34%] hidden w-[33%] origin-top bg-surface sm:block" />
          <div className="relative grid grid-cols-[1fr_1fr_1fr] border-b border-line px-5 py-5 text-[0.66rem] font-bold uppercase tracking-[0.18em] sm:px-8">
            <span className="text-muted" />
            <span>RAFIQ</span>
            <span>OMNI</span>
          </div>
          {compare.map(([k, a, b]) => (
            <div key={k} data-row className="relative grid grid-cols-[1fr_1fr_1fr] gap-3 border-b border-line px-5 py-4 text-[0.88rem] last:border-0 sm:px-8">
              <span className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">{k}</span>
              <span className="font-semibold">{a}</span>
              <span className="font-semibold">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 4. What it means for a client ───────── */
function Transfer() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-tr]",
        { y: 64, opacity: 0, rotateX: -12 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
        },
      );
    },
    { scope: root },
  );
  return (
    <section ref={root} data-section="For your project" className="ink relative sec-pad">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="label">What this means for you</span>
            <h2 className="font-display tight mt-5 max-w-[15ch] text-[clamp(2.4rem,4.8vw,4.6rem)] font-extrabold">
              We already paid for the <span className="slant text-red">hard</span> lessons.
            </h2>
          </div>
          <p className="max-w-md text-[0.95rem] leading-relaxed text-[#F4F4F6]/65 lg:col-span-5">
            Everything we learned building RAFIQ and OMNI is available to your product on day one — tested patterns, not experiments on your budget.
          </p>
        </div>
        <div className="mt-14 grid gap-3 [perspective:1000px] sm:grid-cols-2 lg:grid-cols-4">
          {transfers.map((t) => (
            <article
              key={t.title}
              data-tr
              className="flex min-h-[18rem] flex-col justify-between rounded-[var(--r-lg)] border border-white/12 bg-[#0d0d10] p-6 transition-colors duration-300 hover:border-red/45"
            >
              <div className="flex items-center justify-between">
                <t.icon size={22} strokeWidth={1.6} className="text-red" />
                <span className="mono rounded-full border border-white/12 px-2.5 py-1 text-[0.54rem] uppercase tracking-[0.16em] text-[#F4F4F6]/60">
                  from {t.from}
                </span>
              </div>
              <div>
                <h3 className="font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.04em] text-[#F4F4F6]">{t.title}</h3>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-[#F4F4F6]/65">{t.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <TLink href="/contact?type=ai" className="btn btn-red">
            <span>Start a project</span>
            <span className="btn-icon">
              <ArrowUpRight size={16} />
            </span>
          </TLink>
          <TLink href="/services" className="btn btn-ghost">
            <span>See services</span>
            <span className="btn-icon">
              <ArrowUpRight size={16} />
            </span>
          </TLink>
        </div>
      </div>
    </section>
  );
}

/* ───────── 5. Roadmap ───────── */
function Roadmap() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 45%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        "[data-ms]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        },
      );
    },
    { scope: root },
  );
  return (
    <section ref={root} data-section="Roadmap" className="relative sec-pad">
      <div className="wrap">
        <span className="label">Roadmap</span>
        <h2 className="font-display tight mt-5 text-[clamp(2.4rem,4.8vw,4.6rem)] font-extrabold">
          From first <span className="slant text-red">commit</span> to swarm.
        </h2>
        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[0.55rem] hidden h-px bg-line md:block">
            <div data-line className="h-full w-[66%] origin-left bg-red" />
          </div>
          <ol className="grid gap-6 md:grid-cols-5">
            {roadmap.map((m) => (
              <li key={m.what} data-ms className="relative">
                <span
                  className={`block h-[1.1rem] w-[1.1rem] rounded-full border-2 ${m.done ? "border-red bg-red" : "border-line-strong bg-bg"}`}
                  style={m.done ? undefined : { borderColor: "var(--line-strong)" }}
                />
                <div className="mono mt-5 text-[0.6rem] uppercase tracking-[0.18em] text-muted">{m.when}</div>
                <div className="font-display mt-2 text-[1.35rem] font-extrabold tracking-[-0.03em]">{m.what}</div>
                <div className="mt-1 text-[0.85rem] text-muted">{m.note}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function GraduationPage() {
  return (
    <>
      <Switcher />
      <Chapter i={0} />
      <Chapter i={1} />
      <Compare />
      <Transfer />
      <Roadmap />
    </>
  );
}
