"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Clock3, Layers3, Minus, Plus, UsersRound } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Caption, Kanji, SectionHead } from "@/components/kit";
import { useLenis } from "@/lib/lenis";
import { services } from "@/data/projects";
import { faqs } from "@/data/site";

const details = [
  {
    promise: "Make the first click feel inevitable.",
    deliverables: ["Positioning and page architecture", "Responsive UI system with motion", "CMS, forms and analytics handoff", "SEO, accessibility and performance pass"],
    timeline: "4–8 weeks",
    fit: "Teams launching a brand, campaign, platform or content-heavy site.",
    jp: "網",
  },
  {
    promise: "Put the product in people’s hands.",
    deliverables: ["User flows and interaction prototypes", "React Native or Electron build", "Offline states and sync strategy", "Store-ready QA and release support"],
    timeline: "8–14 weeks",
    fit: "Founders and operators who need a mobile or desktop workflow that survives real life.",
    jp: "器",
  },
  {
    promise: "Turn a repeatable workflow into a product.",
    deliverables: ["Multi-tenant product architecture", "Auth, roles and operational dashboards", "Billing-ready data and API boundaries", "AI, integrations and observability foundations"],
    timeline: "10–18 weeks",
    fit: "Product teams building a B2B tool, internal platform or AI-enabled service.",
    jp: "基",
  },
];
const engagements = [
  { title: "Fixed-scope project", note: "A defined brief, milestones and handoff. Best when the outcome is clear and you want a focused delivery team.", icon: Layers3, tag: "Most common" },
  { title: "Dedicated squad", note: "A small product pod that stays close to your team across design, engineering and iteration as priorities evolve.", icon: UsersRound, tag: "Long-term" },
  { title: "MVP sprint", note: "A compressed path from a sharp hypothesis to a tested, clickable first release — without pretending the unknowns do not exist.", icon: Clock3, tag: "Fastest" },
];
const rhythm = [
  ["01", "Frame", "Align on the audience, the constraint and the smallest useful outcome.", "Week 0"],
  ["02", "Shape", "Turn the brief into flows, architecture and a visual direction you can react to.", "Week 1"],
  ["03", "Ship", "Build in visible increments with a weekly rhythm and direct access to the team.", "Weekly"],
  ["04", "Compound", "Launch, measure and keep improving the parts that create momentum.", "After launch"],
];
const rows: [string, boolean | string, boolean | string, boolean | string][] = [
  ["Talk directly to the builders", true, true, false],
  ["Studio-level design & motion", true, "Depends", true],
  ["Web + mobile + backend in one team", true, false, true],
  ["Arabic / English with full RTL", true, "Rarely", "Rarely"],
  ["Weekly clickable builds", true, "Sometimes", "Sometimes"],
  ["Post-launch support", true, "Ad hoc", true],
  ["Startup pricing & speed", true, true, false],
];

/* ───────── Lanes: sticky index + chapters ───────── */
function Lanes() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      gsap.utils.toArray<HTMLElement>("[data-lane]", el).forEach((c, i) => {
        gsap.timeline({ scrollTrigger: { trigger: c, start: "top 55%", end: "bottom 55%", onToggle: (s) => s.isActive && setActive(i) } });
        if (prefersReducedMotion()) return;
        gsap.fromTo(c.querySelectorAll("[data-li]"), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: c, start: "top 70%", once: true } });
        gsap.fromTo(c.querySelector("[data-lt]"), { yPercent: 30 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );
  const lenis = useLenis();
  const go = (i: number) => {
    const t = document.getElementById(`lane-${i}`);
    if (!t) return;
    const l = lenis.get();
    if (l) l.scrollTo(t, { offset: -90, duration: 1.4 });
    else t.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <section ref={root} className="relative sec-pad pt-[clamp(2rem,4vw,3rem)]">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-muted">01</span>
              <span className="label">Three lanes</span>
            </div>
            <nav className="mt-8 hidden flex-col gap-1 lg:flex" aria-label="Service lanes">
              {services.map((s, i) => (
                <button key={s.key} type="button" onClick={() => go(i)} className="group flex items-baseline gap-4 py-2 text-left">
                  <span className={`mono text-[0.66rem] transition-colors ${active === i ? "text-red" : "text-muted"}`}>{s.n}</span>
                  <span className={`font-display slant text-[clamp(2.6rem,4.4vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.05em] transition-all duration-500 [transition-timing-function:var(--ease)] ${active === i ? "translate-x-2 text-fg" : "text-fg/15 group-hover:text-fg/40"}`}>
                    {s.title}
                  </span>
                </button>
              ))}
            </nav>
            <div className="mt-10 hidden lg:block">
              <div className="h-px bg-line">
                <div className="h-full origin-left bg-red transition-transform duration-700 [transition-timing-function:var(--ease)]" style={{ transform: `scaleX(${(active + 1) / services.length})` }} />
              </div>
              <p className="mono mt-3 text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                Lane {active + 1} / {services.length}
              </p>
            </div>
          </div>
        </aside>
        <div className="flex flex-col gap-3 lg:col-span-8">
          {services.map((s, i) => {
            const d = details[i];
            return (
              <article key={s.key} id={`lane-${i}`} data-lane className={`relative scroll-mt-24 overflow-hidden rounded-[var(--r-lg)] p-7 sm:p-10 lg:min-h-[78vh] ${i === 0 ? "ink text-[#e8ebf0]" : "card"}`}>
                <div className="flex items-start justify-between gap-6">
                  <span className="mono text-[0.66rem] text-muted">{s.n} / Lane</span>
                  <Kanji className={`text-[2rem] ${i === 0 ? "text-white/20" : "text-fg/20"}`}>{d.jp}</Kanji>
                </div>
                <div data-lt className="mt-6">
                  <h2 className="num-xl slant text-[clamp(4.5rem,11vw,10rem)]">{s.title}</h2>
                  <p className="ar mt-4 text-xl font-semibold opacity-70">{s.ar}</p>
                </div>
                <p className="font-display mt-10 max-w-xl text-[clamp(1.5rem,2.6vw,2.3rem)] font-bold leading-[1.08] tracking-[-0.035em]">{d.promise}</p>
                <p className={`mt-4 max-w-xl leading-relaxed ${i === 0 ? "text-white/60" : "text-muted"}`}>{s.line}</p>
                <div className={`mt-10 grid gap-8 border-t pt-8 sm:grid-cols-2 ${i === 0 ? "border-white/12" : "border-line"}`}>
                  <ul className="space-y-3">
                    {d.deliverables.map((x) => (
                      <li key={x} data-li className="flex items-start gap-3 text-[0.96rem]">
                        <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <dl className="grid content-start gap-5">
                    <div data-li>
                      <dt className="mono text-[0.6rem] uppercase tracking-[0.18em] opacity-55">Timeline</dt>
                      <dd className="font-display mt-1 text-2xl font-extrabold tracking-[-0.03em]">{d.timeline}</dd>
                    </div>
                    <div data-li>
                      <dt className="mono text-[0.6rem] uppercase tracking-[0.18em] opacity-55">Best fit</dt>
                      <dd className={`mt-1 text-sm leading-relaxed ${i === 0 ? "text-white/70" : "text-muted"}`}>{d.fit}</dd>
                    </div>
                    <div data-li className="flex flex-wrap gap-2">
                      {s.stack.map((t) => (
                        <span key={t} className={`mono rounded-full border px-3 py-1 text-[0.6rem] uppercase tracking-[0.14em] ${i === 0 ? "border-white/15" : "border-line"}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </dl>
                </div>
                <TLink href={`/work?type=${s.key}`} className={`mono mt-10 inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] transition hover:text-red`}>
                  See {s.title} work <ArrowUpRight size={14} />
                </TLink>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────── Engagements ───────── */
function Engagements() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-eng]"), { y: 70, opacity: 0, rotateX: -12 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 70%", once: true } });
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
  const reset = (e: React.PointerEvent<HTMLElement>) => gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "expo.out" });
  return (
    <section ref={root} className="sec-pad pt-0">
      <div className="wrap">
        <SectionHead index="02" label="Ways to work" title={<>Pick the <span className="slant text-red">shape</span> of the deal.</>} aside={<p>Same team, same standard. Only the shape of the commitment changes.</p>} />
        <div className="mt-14 grid gap-3 [perspective:1200px] md:grid-cols-3">
          {engagements.map(({ title, note, icon: Icon, tag }, i) => (
            <article key={title} data-eng onPointerMove={tilt} onPointerLeave={reset} className={`group relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[var(--r-lg)] p-7 [transform-style:preserve-3d] sm:p-8 ${i === 0 ? "bg-red text-white" : "card"}`}>
              <div className="flex items-start justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-[var(--r-sm)] ${i === 0 ? "bg-white/15" : "bg-fg text-bg"}`}>
                  <Icon size={20} />
                </span>
                <span className={`mono rounded-[var(--r-sm)] px-3 py-1 text-[0.58rem] uppercase tracking-[0.16em] ${i === 0 ? "bg-black/20" : "border border-line"}`}>{tag}</span>
              </div>
              <div style={{ transform: "translateZ(40px)" }}>
                <span className="mono text-[0.62rem] opacity-60">0{i + 1}</span>
                <h3 className="font-display mt-2 text-[clamp(1.8rem,2.6vw,2.4rem)] font-extrabold leading-none tracking-[-0.045em]">{title}</h3>
                <p className={`mt-4 text-[0.95rem] leading-relaxed ${i === 0 ? "text-white/80" : "text-muted"}`}>{note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Rhythm: scrubbed path ───────── */
function Rhythm() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector("[data-rows]"), start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
      tl.fromTo("[data-rpath]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((s, i) => {
        tl.fromTo(s, { opacity: 0.2, y: 30 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, i * 0.24);
        tl.fromTo(s.querySelector("[data-sdot]"), { scale: 0 }, { scale: 1, duration: 0.1 }, i * 0.24);
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="ink relative overflow-hidden text-[#e8ebf0]">
      <div className="wrap py-[clamp(5rem,10vw,9rem)]">
        <div className="flex items-center gap-4">
          <span className="mono text-[0.7rem] text-white/55">03</span>
          <span className="label">The rhythm</span>
        </div>
        <h2 className="font-display tight mt-6 max-w-[14ch] text-[clamp(2.6rem,5.6vw,5.6rem)] font-extrabold">
          Frame. Shape. Ship. <span className="slant text-red">Compound.</span>
        </h2>
        <div data-rows className="relative mt-16">
          <svg aria-hidden viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute left-0 top-0 hidden h-[120px] w-full lg:block" fill="none">
            <path data-rpath d="M0 60 C 120 0, 200 120, 330 60 S 540 0, 660 60 S 880 120, 1000 40" stroke="var(--red)" strokeWidth="1.5" pathLength={1} strokeDasharray="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="grid gap-10 lg:grid-cols-4 lg:gap-6 lg:pt-40">
            {rhythm.map(([n, t, d, w]) => (
              <article key={n} data-step className="relative border-l border-white/12 pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8">
                <span data-sdot className="absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full bg-red lg:-top-[5px] lg:left-0" />
                <div className="flex items-baseline justify-between gap-4">
                  <span className="mono text-[0.66rem] text-white/55">{n}</span>
                  <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45">{w}</span>
                </div>
                <h3 className="num-xl slant mt-5 text-[clamp(2.6rem,4vw,3.8rem)]">{t}</h3>
                <p className="mt-5 max-w-xs text-[0.96rem] leading-relaxed text-white/60">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Compare ───────── */
function Cell({ v, hero }: { v: boolean | string; hero?: boolean }) {
  if (v === true) return <Check size={18} strokeWidth={2.6} className={hero ? "text-red" : "text-fg/60"} aria-label="Yes" />;
  if (v === false) return <Minus size={16} className="text-muted/60" aria-label="No" />;
  return <span className="mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">{v}</span>;
}
function Compare() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-row]"), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: el.querySelector("[data-table]"), start: "top 75%", once: true } });
      gsap.fromTo("[data-col]", { scaleY: 0 }, { scaleY: 1, duration: 1.3, ease: "expo.inOut", scrollTrigger: { trigger: el.querySelector("[data-table]"), start: "top 75%", once: true } });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="sec-pad">
      <div className="wrap">
        <SectionHead index="04" label="Compare" title={<>Why <span className="slant text-red">one</span> team wins.</>} aside={<p>Freelancers are fast, agencies are polished. We built Phantoms to be both — without the hand-off.</p>} />
        <div data-table className="relative mt-14 overflow-x-auto no-scrollbar">
          <div className="relative min-w-[40rem]">
            <span data-col aria-hidden className="ink absolute bottom-0 top-0 left-[46%] w-[18%] origin-top rounded-[var(--r)]" />
            <div className="relative grid grid-cols-[46%_18%_18%_18%] items-center pb-5 pt-6">
              <span className="mono pl-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted">Capability</span>
              <span className="font-display slant text-center text-lg font-extrabold text-[#e8ebf0]">Phantoms</span>
              <span className="mono text-center text-[0.62rem] uppercase tracking-[0.18em] text-muted">Freelancer</span>
              <span className="mono text-center text-[0.62rem] uppercase tracking-[0.18em] text-muted">Agency</span>
            </div>
            {rows.map(([k, a, b, c]) => (
              <div key={k} data-row className="relative grid grid-cols-[46%_18%_18%_18%] items-center border-t border-line py-5">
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

/* ───────── FAQ ───────── */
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
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
          </TLink>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const ar = /[\u0600-\u06FF]/.test(f.q);
            const isOpen = open === i;
            return (
              <div key={f.q} className={`relative mb-2 overflow-hidden rounded-[var(--r)] border transition-colors duration-500 ${isOpen ? "border-transparent bg-surface" : "border-line"}`}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-7">
                  <span className="mono text-[0.62rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`flex-1 text-[1.08rem] font-bold tracking-[-0.01em] ${ar ? "ar text-right" : ""}`} dir={ar ? "rtl" : undefined}>
                    {f.q}
                  </span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[var(--r-sm)] transition duration-500 ${isOpen ? "rotate-180 bg-red text-white" : "border border-line"}`}>
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-700 [transition-timing-function:var(--ease)]" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className={`max-w-2xl px-5 pb-6 text-[0.98rem] leading-relaxed text-muted sm:px-7 sm:pl-[4.3rem] ${ar ? "ar text-right" : ""}`} dir={ar ? "rtl" : undefined}>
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
      <Rhythm />
      <Compare />
      <FAQ />
    </>
  );
}
