"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Clock3, Layers3, Minus, Plus, UsersRound } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Caption, Kanji, SectionHead } from "@/components/kit";
import { useLenis } from "@/lib/lenis";
import { services } from "@/data/projects";
import { faqs, processSteps } from "@/data/site";

const engagements = [
  {
    title: "Fixed-scope project",
    note: "A defined brief, architecture milestones and handoff. Best when the outcome is clear and you want a focused delivery team.",
    icon: Layers3,
    tag: "Most common",
  },
  {
    title: "Dedicated squad",
    note: "A multidisciplinary engineering pod that stays close to your team across software, AI, hardware and security as priorities evolve.",
    icon: UsersRound,
    tag: "Long-term",
  },
  {
    title: "MVP sprint",
    note: "A compressed path from a sharp hypothesis to a tested, clickable first release — without pretending the unknowns do not exist.",
    icon: Clock3,
    tag: "Fastest",
  },
];

const rows: [string, boolean | string, boolean | string, boolean | string][] = [
  ["Talk directly to the engineers", true, true, false],
  ["Studio-level design & GSAP/3D motion", true, "Depends", true],
  ["Software, AI, IoT & security in one team", true, false, false],
  ["Arabic / English with full RTL", true, "Rarely", "Rarely"],
  ["Weekly clickable builds", true, "Sometimes", "Sometimes"],
  ["Post-launch support & ops", true, "Ad hoc", true],
  ["Startup pricing & speed", true, true, false],
];

/* ───────── 01. Lanes: sticky index + 5 studio engineering chapters ───────── */
function Lanes() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      gsap.utils.toArray<HTMLElement>("[data-lane]", el).forEach((c, i) => {
        gsap.timeline({
          scrollTrigger: {
            trigger: c,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (s) => s.isActive && setActive(i),
          },
        });
        if (prefersReducedMotion()) return;
        gsap.fromTo(
          c.querySelectorAll("[data-li]"),
          { x: 28, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.055,
            scrollTrigger: { trigger: c, start: "top 72%", once: true },
          },
        );
        gsap.fromTo(
          c.querySelector("[data-lt]"),
          { yPercent: 22 },
          {
            yPercent: -8,
            ease: "none",
            scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  const lenis = useLenis();
  const go = (id: string) => {
    const t = document.getElementById(id);
    if (!t) return;
    const l = lenis.get();
    if (l) l.scrollTo(t, { offset: -96, duration: 1.35 });
    else t.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={root} className="relative sec-pad pt-[clamp(2rem,4vw,3rem)]">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-muted">01</span>
              <span className="label">Five engineering tracks</span>
            </div>
            <nav className="mt-8 hidden flex-col gap-1 lg:flex" aria-label="Service tracks">
              {services.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(s.id)}
                  className="group flex items-baseline gap-4 py-2 text-left"
                >
                  <span
                    className={`mono text-[0.66rem] transition-colors ${active === i ? "text-red" : "text-muted"}`}
                  >
                    {s.n}
                  </span>
                  <span
                    className={`font-display slant text-[clamp(1.75rem,2.7vw,2.65rem)] font-extrabold leading-[1.02] tracking-[-0.045em] transition-all duration-500 [transition-timing-function:var(--ease)] ${
                      active === i
                        ? "translate-x-2 text-fg"
                        : "text-fg/20 group-hover:text-fg/50"
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              ))}
            </nav>
            <div className="mt-10 hidden lg:block">
              <div className="h-px bg-line">
                <div
                  className="h-full origin-left bg-red transition-transform duration-700 [transition-timing-function:var(--ease)]"
                  style={{ transform: `scaleX(${(active + 1) / services.length})` }}
                />
              </div>
              <p className="mono mt-3 text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                Track {String(active + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </aside>

        <div className="flex flex-col gap-4 lg:col-span-8">
          {services.map((s, i) => {
            const darkCard = i === 0 || i === 2;
            return (
              <article
                key={s.id}
                id={s.id}
                data-lane
                className={`relative scroll-mt-24 overflow-hidden rounded-[var(--r-lg)] p-7 sm:p-10 lg:min-h-[72vh] ${
                  darkCard ? "ink text-[#F4F4F6]" : "card"
                }`}
              >
                <div className="flex items-start justify-between gap-6">
                  <span className="mono text-[0.66rem] text-muted">{s.n} / Track</span>
                  <Kanji
                    className={`text-[2rem] ${darkCard ? "text-[#F4F4F6]/20" : "text-fg/20"}`}
                  >
                    {s.jp}
                  </Kanji>
                </div>
                <div data-lt className="mt-6">
                  <h2 className="num-xl slant text-[clamp(3.1rem,7.2vw,6.8rem)] leading-[0.92]">
                    {s.title}
                  </h2>
                  <p className="ar mt-4 text-xl font-semibold opacity-75" dir="rtl">
                    {s.ar}
                  </p>
                </div>
                <p className="font-display mt-10 max-w-xl text-[clamp(1.45rem,2.5vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.035em]">
                  {s.promise}
                </p>
                <p
                  className={`mt-4 max-w-xl leading-relaxed ${darkCard ? "text-[#F4F4F6]/68" : "text-muted"}`}
                >
                  {s.line}
                </p>
                <div
                  className={`mt-10 grid gap-8 border-t pt-8 sm:grid-cols-2 ${darkCard ? "border-white/12" : "border-line"}`}
                >
                  <ul className="space-y-3">
                    {s.deliverables.map((x) => (
                      <li key={x} data-li className="flex items-start gap-3 text-[0.96rem]">
                        <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <dl className="grid content-start gap-5">
                    <div data-li>
                      <dt className="mono text-[0.6rem] uppercase tracking-[0.18em] opacity-60">
                        Timeline
                      </dt>
                      <dd className="font-display mt-1 text-2xl font-extrabold tracking-[-0.03em]">
                        {s.timeline}
                      </dd>
                    </div>
                    <div data-li>
                      <dt className="mono text-[0.6rem] uppercase tracking-[0.18em] opacity-60">
                        Best fit
                      </dt>
                      <dd
                        className={`mt-1 text-sm leading-relaxed ${darkCard ? "text-[#F4F4F6]/70" : "text-muted"}`}
                      >
                        {s.fit}
                      </dd>
                    </div>
                    <div data-li>
                      <dt className="sr-only">Technology stack</dt>
                      <dd className="flex flex-wrap gap-2">
                        {s.stack.map((t) => (
                          <span
                            key={t}
                            className={`mono rounded-full border px-3 py-1 text-[0.6rem] uppercase tracking-[0.14em] ${
                              darkCard ? "border-white/15" : "border-line"
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <TLink
                    href={`/work?type=${s.key}`}
                    className="mono inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] transition hover:text-red"
                  >
                    See related work <ArrowUpRight size={14} />
                  </TLink>
                  <TLink
                    href={`/contact?type=${encodeURIComponent(s.id)}`}
                    className="mono inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] opacity-70 transition hover:text-red hover:opacity-100"
                  >
                    Scope this track <ArrowUpRight size={14} />
                  </TLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── 02. Engagements ───────── */
function Engagements() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el.querySelectorAll("[data-eng]"),
        { y: 70, opacity: 0, rotateX: -12 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        },
      );
    },
    { scope: root },
  );

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion() || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(e.currentTarget, { rotateY: x * 8, rotateX: -y * 8, duration: 0.6, ease: "power3.out" });
  };

  const reset = (e: React.PointerEvent<HTMLElement>) =>
    gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "expo.out" });

  return (
    <section ref={root} className="sec-pad pt-0">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Ways to work"
          title={
            <>
              Pick the <span className="slant text-red">shape</span> of the deal.
            </>
          }
          aside={<p>Same team, same standard. Only the shape of the commitment changes.</p>}
        />
        <div className="mt-14 grid gap-3 [perspective:1200px] md:grid-cols-3">
          {engagements.map(({ title, note, icon: Icon, tag }, i) => (
            <article
              key={title}
              data-eng
              onPointerMove={tilt}
              onPointerLeave={reset}
              className={`group relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[var(--r-lg)] p-7 [transform-style:preserve-3d] sm:p-8 ${
                i === 0 ? "bg-red text-white" : "card"
              }`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-full ${
                    i === 0 ? "bg-white/15" : "bg-fg text-bg"
                  }`}
                >
                  <Icon size={20} />
                </span>
                <span
                  className={`mono rounded-full px-3 py-1 text-[0.58rem] uppercase tracking-[0.16em] ${
                    i === 0 ? "bg-black/20" : "border border-line"
                  }`}
                >
                  {tag}
                </span>
              </div>
              <div style={{ transform: "translateZ(40px)" }}>
                <span className="mono text-[0.62rem] opacity-60">0{i + 1}</span>
                <h3 className="font-display mt-2 text-[clamp(1.8rem,2.6vw,2.4rem)] font-extrabold leading-none tracking-[-0.045em]">
                  {title}
                </h3>
                <p
                  className={`mt-4 text-[0.95rem] leading-relaxed ${
                    i === 0 ? "text-white/85" : "text-muted"
                  }`}
                >
                  {note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 03. Process (#process): scrubbed SVG waveform + deliverables ───────── */
function Process() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el.querySelector("[data-rows]"),
          start: "top 78%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      });
      tl.fromTo("[data-rpath]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((s, i) => {
        tl.fromTo(
          s,
          { opacity: 0.72, y: 26 },
          { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" },
          i * 0.24,
        );
        tl.fromTo(s.querySelector("[data-sdot]"), { scale: 0 }, { scale: 1, duration: 0.1 }, i * 0.24);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="process"
      data-section="Process"
      className="ink relative scroll-mt-24 overflow-hidden text-[#F4F4F6]"
    >
      <div className="wrap py-[clamp(5rem,10vw,9rem)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-[#F4F4F6]/55">03</span>
              <span className="label">How we work</span>
            </div>
            <h2 className="font-display tight mt-6 max-w-[14ch] text-[clamp(2.6rem,5.6vw,5.6rem)] font-extrabold">
              Discover. Design. Build. <span className="slant text-red">Ship.</span>
            </h2>
          </div>
          <p className="max-w-md text-[0.96rem] leading-relaxed text-[#F4F4F6]/65">
            Four clear phases, weekly clickable builds, zero agency hand-off — you stay close to the engineers from first architecture sketch to production release.
          </p>
        </div>

        <div data-rows className="relative mt-16">
          <svg
            aria-hidden
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="absolute left-0 top-0 hidden h-[120px] w-full lg:block"
            fill="none"
          >
            <path
              data-rpath
              d="M0 60 C 120 0, 200 120, 330 60 S 540 0, 660 60 S 880 120, 1000 40"
              stroke="var(--red)"
              strokeWidth="1.6"
              pathLength={1}
              strokeDasharray="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="grid gap-10 lg:grid-cols-4 lg:gap-6 lg:pt-40">
            {processSteps.map((step) => (
              <article
                key={step.n}
                data-step
                className="relative border-l border-white/12 pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8"
              >
                <span
                  data-sdot
                  className="absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full bg-red lg:-top-[5px] lg:left-0"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <span className="mono text-[0.66rem] text-[#F4F4F6]/80">{step.n}</span>
                  <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-[#F4F4F6]/75">
                    {step.time}
                  </span>
                </div>
                <h3 className="num-xl slant mt-5 text-[clamp(2.4rem,3.8vw,3.5rem)]">
                  {step.title}
                </h3>
                <p className="ar mt-2 text-base font-medium text-[#F4F4F6]/85" dir="rtl">
                  {step.ar}
                </p>
                <p className="mt-4 max-w-xs text-[0.94rem] leading-relaxed text-[#F4F4F6]/80">
                  {step.line}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {step.out.map((item) => (
                    <li
                      key={item}
                      className="mono rounded-full border border-white/18 bg-white/[0.05] px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.12em] text-[#F4F4F6]/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 04. Compare ───────── */
function Cell({ v, hero }: { v: boolean | string; hero?: boolean }) {
  if (v === true) {
    return (
      <Check
        size={18}
        strokeWidth={2.6}
        className={hero ? "text-red" : "text-fg/60"}
        aria-label="Yes"
      />
    );
  }
  if (v === false) return <Minus size={16} className="text-muted/60" aria-label="No" />;
  return (
    <span className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">{v}</span>
  );
}

function Compare() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el.querySelectorAll("[data-row]"),
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: el.querySelector("[data-table]"), start: "top 75%", once: true },
        },
      );
      gsap.fromTo(
        "[data-col]",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.3,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el.querySelector("[data-table]"), start: "top 75%", once: true },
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
          label="Compare"
          title={
            <>
              Why <span className="slant text-red">one</span> team wins.
            </>
          }
          aside={
            <p>
              Freelancers are fast, agencies are polished. We built Phantoms to be both — across software, AI, hardware, and security.
            </p>
          }
        />
        <div data-table className="relative mt-14 overflow-x-auto no-scrollbar">
          <div className="relative min-w-[40rem]">
            <span
              data-col
              aria-hidden
              className="ink absolute bottom-0 top-0 left-[46%] w-[18%] origin-top rounded-[var(--r)]"
            />
            <div className="relative grid grid-cols-[46%_18%_18%_18%] items-center pb-5 pt-6">
              <span className="mono pl-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                Capability
              </span>
              <span className="font-display slant text-center text-lg font-extrabold text-[#F4F4F6]">
                Phantoms
              </span>
              <span className="mono text-center text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                Freelancer
              </span>
              <span className="mono text-center text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                Agency
              </span>
            </div>
            {rows.map(([k, a, b, c]) => (
              <div
                key={k}
                data-row
                className="relative grid grid-cols-[46%_18%_18%_18%] items-center border-t border-line py-5"
              >
                <span className="pl-2 text-[0.98rem] font-medium">{k}</span>
                <span className="grid place-items-center">
                  <Cell v={a} hero />
                </span>
                <span className="grid place-items-center">
                  <Cell v={b} />
                </span>
                <span className="grid place-items-center">
                  <Cell v={c} />
                </span>
              </div>
            ))}
            <div className="h-6" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 05. FAQ ───────── */
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const root = useRef<HTMLElement>(null);
  return (
    <section ref={root} className="sec-pad pt-0">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <span className="mono text-[0.7rem] text-muted">05</span>
            <span className="label">FAQ</span>
          </div>
          <h2 className="font-display tight mt-6 text-[clamp(2.6rem,5vw,4.6rem)] font-extrabold">
            Asked <span className="slant text-red">often.</span>
          </h2>
          <Caption className="mt-10 hidden lg:flex" lines={["Still", "curious?"]} />
          <TLink href="/contact" className="btn btn-light mt-8">
            <span>Ask us directly</span>
            <span className="btn-icon">
              <ArrowUpRight size={16} />
            </span>
          </TLink>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const ar = /[\u0600-\u06FF]/.test(f.q);
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`relative mb-2 overflow-hidden rounded-[var(--r)] border transition-colors duration-500 ${
                  isOpen ? "border-transparent bg-surface" : "border-line"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-7"
                >
                  <span className="mono text-[0.62rem] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex-1 text-[1.08rem] font-bold tracking-[-0.01em] ${ar ? "ar text-right" : ""}`}
                    dir={ar ? "rtl" : undefined}
                  >
                    {f.q}
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-500 ${
                      isOpen ? "rotate-180 bg-red text-white" : "border border-line"
                    }`}
                  >
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-700 [transition-timing-function:var(--ease)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`max-w-2xl px-5 pb-6 text-[0.98rem] leading-relaxed text-muted sm:px-7 sm:pl-[4.3rem] ${
                        ar ? "ar text-right" : ""
                      }`}
                      dir={ar ? "rtl" : undefined}
                    >
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  return (
    <>
      <Lanes />
      <Engagements />
      <Process />
      <Compare />
      <FAQ />
    </>
  );
}
