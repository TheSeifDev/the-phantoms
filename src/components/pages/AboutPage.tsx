"use client";
import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Logo } from "@/components/ui/Brand";
import { WordScrub } from "@/components/ui";
import { Caption, Hud, Kanji, Orbit, SectionHead } from "@/components/kit";

const milestones = [
  ["2025", "Founded in Alexandria", "A small product-minded team starts shipping together from the Mediterranean coast."],
  ["2025", "First client sites", "Early web work gives the team its first proof: clear strategy, careful engineering, visible progress."],
  ["2025 — now", "RAFIQ live prototype", "The local-first Arabic AI companion moves from graduation-grade idea to a working product prototype."],
  ["2026", "OMNI in development", "A swarm robotics concept takes shape across simulation, embedded systems and one shared protocol."],
  ["Now", "35 members, one standard", "Six tracks work under the same promise: make the complex useful, and make the result last."],
];
const code = [
  ["01", "Quietly obsessive", "We do the deep work backstage so the product can feel simple in public.", "静"],
  ["02", "Own the whole arc", "One team carries the question, the interface, the system and the launch.", "全"],
  ["03", "Honest by default", "Scope stays visible. Trade-offs get named. Promises stay small and real.", "誠"],
  ["04", "Alexandria-made, world-ready", "Rooted in Alexandria, built with the standards and ambition to travel.", "港"],
];
const notes = [
  ["A", "A face, not a facade", "The mask keeps the team slightly out of frame. The product, the people using it and the result come first."],
  ["B", "A flash of red", "Red is the moment an idea stops being theoretical. It is action, not decoration — a pulse through the whole system."],
  ["C", "A structure that holds", "The hexagon is a frame for many tracks working as one: sturdy, repeatable and made to connect."],
];
const colors = [
  ["#E10D0D", "Phantom Red", "Action, signal, and pulse."],
  ["#7A0606", "Deep Red", "Structural depth inside the mark."],
  ["#050505", "Ink", "Primary dark ground for focused work."],
  ["#F4F4F6", "Bone", "Primary light ground and crisp text."],
  ["#8B8B93", "Ash", "Secondary technical metadata."],
];
const reasons = [
  ["01", "You get the actual team", "No sales layer between the brief and the people shaping the product. You talk to the builders, see the work and make decisions together."],
  ["02", "The first week has a shape", "We turn an open question into a useful scope, a direction and something you can react to — before a long build disappears over the horizon."],
  ["03", "The hand-off is not the finish line", "Launch includes the operating details: readable code, documented decisions, a calm release and a clear next step."],
  ["04", "Small enough to care", "A 35-person team gives us range without turning your product into a queue number. The work stays close and accountable."],
];

/* ───────── Manifesto ───────── */
function Manifesto() {
  return (
    <section className="sec-pad relative">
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
            <p className="leading-relaxed">Phantoms is a 35-person product team from Alexandria. Strategy, interface, engineering and launch stay with the same people from first question to final release.</p>
            <p className="ar text-lg leading-loose text-fg/80">بنشتغل بهدوء، قريبين من المشكلة، ومهتمين بالنتيجة أكتر من الدوشة اللي حواليها.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Phantom Code: sticky stack that lights up ───────── */
function PhantomCode() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-code]", el);
      items.forEach((it, i) => {
        gsap.timeline({ scrollTrigger: { trigger: it, start: "top 62%", end: "bottom 62%", onToggle: (s) => s.isActive && setActive(i) } });
      });
      if (prefersReducedMotion()) return;
      gsap.to("[data-code-glyph]", { rotate: 90, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="ink relative text-[#e8ebf0]">
      <div className="wrap grid gap-10 py-[clamp(5rem,10vw,9rem)] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-white/55">02</span>
              <span className="label">The Phantom code</span>
            </div>
            <h2 className="font-display tight mt-6 text-[clamp(2.6rem,5.4vw,5.4rem)] font-extrabold">
              Four rules we <span className="slant text-red">don&apos;t</span> bend.
            </h2>
            <div className="relative mt-12 hidden aspect-square w-[min(80%,20rem)] lg:block">
              <div data-code-glyph className="absolute inset-0 text-white">
                <Orbit className="h-full w-full" />
              </div>
              <div className="absolute inset-0 grid place-items-center">
                {code.map(([n, , , jp], i) => (
                  <span key={n} className={`jp absolute text-[clamp(4rem,7vw,6rem)] transition-all duration-700 [transition-timing-function:var(--ease)] ${active === i ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>
                    {jp}
                  </span>
                ))}
              </div>
              <span className="mono absolute -bottom-8 left-0 text-[0.62rem] uppercase tracking-[0.18em] text-white/45">
                Rule {code[active][0]} / 04
              </span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {code.map(([n, t, d], i) => (
            <article key={n} data-code className={`border-t border-white/12 py-10 transition-opacity duration-500 lg:min-h-[52vh] lg:py-16 ${active === i ? "opacity-100" : "lg:opacity-30"}`}>
              <div className="flex items-baseline gap-5">
                <span className="mono text-[0.7rem] text-white/55">{n}</span>
                <h3 className="font-display text-[clamp(1.9rem,3.4vw,3.2rem)] font-extrabold tracking-[-0.045em]">{t}</h3>
              </div>
              <p className="mt-5 max-w-md pl-10 text-[1.05rem] leading-relaxed text-white/60">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Milestones: pinned horizontal timeline ───────── */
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
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist() + window.innerHeight * 0.6}`, pin: true, scrub: 0.7, invalidateOnRefresh: true } });
        tl.to("[data-mline]", { scaleX: 1, ease: "none", duration: 1 }, 0).to(track.firstElementChild, { x: () => -dist(), ease: "none", duration: 1 }, 0);
        el.querySelectorAll<HTMLElement>("[data-ms]").forEach((m, i, all) => {
          tl.fromTo(m.querySelector("[data-mdot]"), { scale: 0.4, backgroundColor: "var(--line-strong)" }, { scale: 1, backgroundColor: "var(--red)", duration: 0.05 }, (i / all.length) * 0.95);
          tl.fromTo(m.querySelector("[data-mbody]"), { opacity: 0.25, y: 20 }, { opacity: 1, y: 0, duration: 0.12 }, (i / all.length) * 0.95);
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
          <SectionHead index="03" label="Milestones" title={<>A short <span className="slant text-red">story,</span> so far.</>} aside={<p>From one room in Alexandria to six tracks and two flagship products.</p>} />
        </div>
        <div data-mtrack className="relative mt-14 overflow-hidden">
          <div className="relative flex flex-col gap-10 lg:w-max px-[clamp(1.1rem,3.4vw,3.2rem)] lg:flex-row lg:gap-0 lg:pl-[max(3.2rem,calc((100vw-1480px)/2+3.2rem))]">
            <div aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-line lg:block">
              <div data-mline className="h-full origin-left scale-x-0 bg-red" />
            </div>
            {milestones.map(([y, t, d], i) => (
              <article key={t} data-ms className="relative max-w-[26rem] lg:w-[min(34vw,30rem)] lg:pr-16">
                <span data-mdot className="relative z-10 block h-[15px] w-[15px] rounded-full border-4 border-bg bg-red" />
                <div data-mbody className="mt-8">
                  <span className="mono text-[0.66rem] uppercase tracking-[0.18em] text-muted">
                    {String(i + 1).padStart(2, "0")} · {y}
                  </span>
                  <h3 className="font-display mt-4 text-[clamp(1.8rem,2.8vw,2.7rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">{t}</h3>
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

/* ───────── Mark book ───────── */
function MarkBook() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-note]"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 70%", once: true } });
      gsap.fromTo(el.querySelectorAll("[data-sw]"), { clipPath: "inset(100% 0 0 0 round 22px)" }, { clipPath: "inset(0% 0 0 0 round 22px)", duration: 1.2, ease: "expo.inOut", stagger: 0.12, scrollTrigger: { trigger: el.querySelector("[data-sws]"), start: "top 85%", once: true } });
      gsap.fromTo("[data-mark]", { rotate: -20, scale: 0.8 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true } });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="sec-pad">
      <div className="wrap">
        <SectionHead index="04" label="Mark book" title={<>Why it <span className="slant text-red">looks</span> like this.</>} />
        <div className="mt-14 grid gap-3 lg:grid-cols-12">
          <div className="frame art art-maple relative grid min-h-[24rem] place-items-center lg:col-span-5 lg:row-span-3">
            <div data-mark className="aspect-square w-[min(64%,20rem)] text-[#080a0e]">
              <Orbit className="h-full w-full" inset="18%">
                <Logo size={220} className="!h-full !w-full" />
              </Orbit>
            </div>
            <Kanji className="absolute right-6 top-6 text-[1.4rem] text-[#080a0e]/40">幽霊</Kanji>
            <Hud />
          </div>
          {notes.map(([k, t, d]) => (
            <article key={k} data-note className="card flex gap-6 p-7 sm:p-8 lg:col-span-7">
              <span className="font-display slant text-[3rem] font-extrabold leading-none text-red">{k}</span>
              <div>
                <h3 className="font-display text-[1.6rem] font-extrabold tracking-[-0.04em]">{t}</h3>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{d}</p>
              </div>
            </article>
          ))}
        </div>
        <div data-sws className="mt-3 grid gap-3 sm:grid-cols-3">
          {/* Five core brand tokens */}
          {colors.map(([c, t, l]) => (
            <div key={c} data-sw className="relative flex aspect-[16/9] flex-col justify-between rounded-[var(--r)] border border-line p-6" style={{ background: c, color: c === "#F4F4F6" || c === "#8B8B93" ? "#050505" : "#F4F4F6" }}>
              <span className="mono text-[0.66rem] uppercase tracking-[0.18em] opacity-70">{c}</span>
              <div>
                <div className="font-display text-[1.8rem] font-extrabold tracking-[-0.04em]">{t}</div>
                <div className="text-sm opacity-70">{l}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Why clients: hover-fill rows ───────── */
function WhyClients() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(el.querySelectorAll("[data-why]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 70%", once: true } });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="sec-pad pt-0">
      <div className="wrap">
        <SectionHead index="05" label="Why clients stay" title={<>Less hand-off. More <span className="slant text-red">ownership.</span></>} />
        <div className="mt-14 border-b border-line">
          {reasons.map(([n, t, d]) => (
            <article key={n} data-why className="group relative grid gap-4 overflow-hidden border-t border-line px-2 py-8 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-10">
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 rounded-[var(--r)] bg-fg transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-y-100" />
              <span className="mono relative text-[0.7rem] text-muted transition-colors duration-500 group-hover:text-bg/70 lg:col-span-1">{n}</span>
              <h3 className="font-display relative text-[clamp(1.7rem,3.2vw,3rem)] font-extrabold tracking-[-0.045em] transition-colors duration-500 group-hover:text-bg lg:col-span-6">{t}</h3>
              <p className="relative max-w-md leading-relaxed text-muted transition-colors duration-500 group-hover:text-bg/70 lg:col-span-5">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  return (
    <>
      <Manifesto />
      <PhantomCode />
      <Milestones />
      <MarkBook />
      <WhyClients />
    </>
  );
}
