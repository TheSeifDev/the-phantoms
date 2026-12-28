"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, SplitText } from "@/lib/gsap";
import { Counter, Reveal, WordScrub } from "@/components/ui";
import { Caption, Hud, Kanji } from "@/components/kit";

const facts = [
  { k: "Founded", v: 2025, s: "", note: "the first commit" },
  { k: "Based in", t: "Alexandria", note: "Egypt · 31.2001° N" },
  { k: "Members", v: 35, s: "", note: "builders, designers, researchers" },
  { k: "Projects", v: 12, s: "+", note: "web, apps and SaaS" },
  { k: "Tracks", t: "Web / Apps / SaaS", note: "one team, end to end" },
] as const;

const promises = [
  ["01", "One team, end-to-end", "Design, engineering and launch stay in the same room."],
  ["02", "Startup speed", "Short loops, weekly builds and decisions made close to the work."],
  ["03", "Honest by default", "Clear scope, visible trade-offs and no performance theatre."],
] as const;

export function HomeName() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);
      // portrait plate opens like a shutter
      gsap.fromTo(
        q("[data-plate]"),
        { clipPath: "inset(18% 12% 18% 12% round 32px)" },
        { clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "none", scrollTrigger: { trigger: q("[data-plate]")[0], start: "top 95%", end: "center 55%", scrub: 0.6 } },
      );
      gsap.fromTo(q("[data-plate-img]"), { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-plate]")[0], start: "top bottom", end: "bottom top", scrub: true } });
      // facts slide up with a ruler sweep
      gsap.fromTo(q("[data-fact]"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: q("[data-facts]")[0], start: "top 85%", once: true } });
      gsap.fromTo(q("[data-sweep]"), { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: q("[data-facts]")[0], start: "top 85%", once: true } });
      // ink panel expands from a rounded card to full bleed
      gsap.fromTo(
        q("[data-ink]"),
        { clipPath: "inset(0% 4% 0% 4% round 40px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: q("[data-ink]")[0], start: "top 90%", end: "top 20%", scrub: 0.6 } },
      );
      // "The point" words light one by one
      const split = SplitText.create(q("[data-point]"), { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.12 }, { opacity: 1, stagger: 0.2, ease: "none", scrollTrigger: { trigger: q("[data-point]")[0], start: "top 80%", end: "bottom 45%", scrub: 0.5 } });
      gsap.fromTo(q("[data-promise]"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: q("[data-promises]")[0], start: "top 85%", once: true } });
      gsap.fromTo(q("[data-promise-line]"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.inOut", stagger: 0.12, scrollTrigger: { trigger: q("[data-promises]")[0], start: "top 85%", once: true } });
      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="the-name" data-section="The name" className="relative">
      <div className="wrap sec-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="mono text-[0.7rem] text-muted">01</span>
              <span className="label">The name</span>
            </div>
            <Reveal as="h2" className="font-display tight mt-7 text-[clamp(3.2rem,8.4vw,8.6rem)] font-extrabold">
              Built in the <span className="slant text-red">shadows.</span>
            </Reveal>
            <WordScrub className="mt-10 max-w-[38rem] text-[clamp(1.2rem,1.9vw,1.6rem)] font-medium leading-[1.4] tracking-[-0.01em]">
              Phantoms work quietly in the background: focused, close to the problem, and more interested in the result than the noise around it. You see the product. We know every layer that made it feel inevitable.
            </WordScrub>
            <div className="mt-12 flex items-end gap-8">
              <span className="script text-[clamp(2.2rem,4vw,3.4rem)] leading-none">Felt everywhere</span>
              <span className="mb-3 hidden h-px flex-1 bg-line sm:block" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div data-plate className="frame relative aspect-[4/5] w-full" style={{ borderRadius: "var(--r-lg)" }}>
              <div data-plate-img className="art art-maple absolute inset-0" role="img" aria-label="Concrete wall with a red maple branch" />
              <Hud />
              <div className="absolute left-5 top-5">
                <Caption lines={["Quiet", "focused", "close"]} className="!text-[#2a2a2e]" />
              </div>
              <div className="absolute bottom-5 right-5 flex flex-col items-center gap-2">
                <span className="h-8 w-px bg-red" />
                <Kanji className="text-lg text-[#1a1a1e]">影</Kanji>
              </div>
              <span className="mono absolute bottom-5 left-5 rounded-[var(--r-sm)] border border-[#050505]/15 bg-[#F4F4F6] px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.18em] text-[#050505]">
                fig. 01 — the shadow
              </span>
            </div>
          </div>
        </div>

        {/* facts */}
        <div data-facts className="relative mt-16 sm:mt-24">
          <div className="tick-rule" />
          <div data-sweep className="h-[2px] origin-left bg-red" />
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-8 sm:grid-cols-3 lg:grid-cols-5">
            {facts.map((f, i) => (
              <div key={f.k} data-fact className={i === 4 ? "col-span-2 sm:col-span-1" : ""}>
                <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                  <span className="text-fg">0{i + 1}</span> · {f.k}
                </div>
                <div className="font-display mt-4 text-[clamp(1.9rem,3.4vw,3.2rem)] font-extrabold leading-[0.95] tracking-[-0.05em]">
                  {"v" in f ? <Counter to={f.v} from={f.v > 1000 ? f.v - 25 : 0} suffix={f.s} /> : f.t}
                </div>
                <div className="mt-2 text-sm text-muted">{f.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* the point */}
      <div data-ink className="ink relative overflow-hidden">
        <div className="wrap relative py-[clamp(5rem,11vw,9.5rem)]">
          <div aria-hidden className="sun absolute -right-16 top-10 h-48 w-48 opacity-90 sm:right-10 sm:h-64 sm:w-64" />
          <div className="relative">
            <span className="label">The point</span>
            <p data-point className="font-display tight mt-8 max-w-[15ch] text-[clamp(2.8rem,7.6vw,7.8rem)] font-extrabold">
              Less hand-off. More ownership. Better work.
            </p>
          </div>
          <div className="relative mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="label">What this means for you</span>
              <p className="font-display mt-6 max-w-[18ch] text-[clamp(1.5rem,2.4vw,2.2rem)] font-bold leading-[1.05] tracking-[-0.04em]">
                The people who sell the work are the people who make it.
              </p>
            </div>
            <div data-promises className="grid gap-px overflow-hidden rounded-[var(--r)] border border-white/10 bg-white/10 sm:grid-cols-3 lg:col-span-8">
              {promises.map(([n, t, d]) => (
                <article key={n} data-promise className="group relative bg-[#050505] p-6 transition-colors duration-500 hover:bg-[#0d0d10] sm:p-7">
                  <div className="num-xl text-[4.2rem] text-white/[0.14] transition-colors duration-500 group-hover:text-red">{n}</div>
                  <h3 className="font-display mt-10 text-xl font-bold tracking-[-0.03em]">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#8B8B93]">{d}</p>
                  <span data-promise-line className="absolute inset-x-6 bottom-0 h-[2px] origin-left bg-red sm:inset-x-7" />
                </article>
              ))}
            </div>
          </div>
          <p className="relative mt-16 max-w-2xl text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-[#b9b7bc]">
            From a first landing page to a product with its own operating rhythm, we stay close enough to care and experienced enough to know what to cut.
          </p>
        </div>
      </div>
    </section>
  );
}
