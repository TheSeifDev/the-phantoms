"use client";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useReady } from "@/lib/ready";
import { Button } from "@/components/ui";
import { Logo } from "@/components/ui/Brand";
import { Caption, Clock, Kanji, Orbit } from "@/components/kit";
import { site } from "@/data/site";

export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const ready = useReady();

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);
      const split = SplitText.create(q("[data-word]"), { type: "chars" });
      const ring = q("[data-orbit-ring]");
      gsap.set(ring, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(split.chars, { yPercent: 70, opacity: 0 });
      gsap.set(q("[data-logo]"), { scale: 0.55, opacity: 0 });
      gsap.set(q("[data-orbit-ticks], [data-orbit-inner]"), { opacity: 0 });
      gsap.set(q("[data-script]"), { clipPath: "inset(0 100% 0 0)" });
      gsap.set(q("[data-swash]"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q("[data-sun]"), { scale: 0, y: 40 });
      gsap.set(q("[data-in]"), { opacity: 0, y: 24 });
      gsap.set(q("[data-art]"), { scale: 1.08 });

      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .to(q("[data-art]"), { scale: 1, duration: 2.4, ease: "power3.out" }, 0)
        .to(ring, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0)
        .to(q("[data-orbit-ticks], [data-orbit-inner]"), { opacity: 1, duration: 0.8 }, 0.5)
        .to(q("[data-logo]"), { scale: 1, opacity: 1, duration: 1.2 }, 0.25)
        .to(split.chars, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.045 }, 0.35)
        .to(q("[data-sun]"), { scale: 1, y: 0, duration: 1.6 }, 0.55)
        .to(q("[data-script]"), { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power2.inOut" }, 0.85)
        .to(q("[data-swash]"), { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 1.5)
        .to(q("[data-in]"), { opacity: 1, y: 0, duration: 1, stagger: 0.06 }, 0.9);

      // scroll: art sinks, the poster lifts and quiets
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 } })
        .to(q("[data-art]"), { yPercent: 10, scale: 1.06, ease: "none" }, 0)
        .to(q("[data-stack]"), { yPercent: -18, opacity: 0.15, ease: "none" }, 0)
        .to(q("[data-sun]"), { yPercent: 160, ease: "none" }, 0)
        .to(q(".orbit"), { rotate: 120, ease: "none" }, 0);

      // pointer parallax (desktop only)
      if (window.matchMedia("(hover: hover)").matches) {
        const sx = gsap.quickTo(q("[data-sun-wrap]"), "x", { duration: 1.2, ease: "power3" });
        const sy = gsap.quickTo(q("[data-sun-wrap]"), "y", { duration: 1.2, ease: "power3" });
        const ox = gsap.quickTo(q("[data-orbit-wrap]"), "x", { duration: 1.4, ease: "power3" });
        const oy = gsap.quickTo(q("[data-orbit-wrap]"), "y", { duration: 1.4, ease: "power3" });
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          sx(nx * -36);
          sy(ny * -24);
          ox(nx * 14);
          oy(ny * 10);
        };
        el.addEventListener("pointermove", move);
        return () => {
          el.removeEventListener("pointermove", move);
          split.revert();
        };
      }
      return () => split.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (ready) tl.current?.play();
  }, [ready]);

  return (
    <section ref={root} id="intro" data-section="Intro" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* calm artwork: concrete, still water, misty mountains */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 top-[24%] -z-20 overflow-hidden">
        <div data-art className="art art-hero mask-top absolute inset-0 origin-bottom" />
      </div>
      <div data-sun-wrap aria-hidden className="absolute right-[12%] top-[17%] -z-10 sm:right-[17%] sm:top-[19%]">
        <div data-sun className="sun h-[clamp(2.6rem,6.4vw,6.2rem)] w-[clamp(2.6rem,6.4vw,6.2rem)]" />
      </div>

      {/* corner captions */}
      <div className="wrap pointer-events-none absolute inset-x-0 top-24 hidden justify-between sm:flex lg:top-28">
        <div data-in>
          <Caption lines={["People", "Ideas", "Impact"]} />
        </div>
        <div data-in className="text-right">
          <Caption lines={["Tech beyond", "the ordinary"]} />
        </div>
      </div>
      <div data-in className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-8">
        <span className="h-10 w-px bg-red" />
        <Kanji className="text-[1.05rem] text-fg/45">幽霊</Kanji>
      </div>

      {/* the poster stack */}
      <div data-stack className="relative flex flex-col items-center px-4 pt-[clamp(5.5rem,11vh,7.5rem)]">
        <div data-orbit-wrap>
          <Orbit className="h-[clamp(6.5rem,16vh,11rem)] w-[clamp(6.5rem,16vh,11rem)] text-fg" inset="17%">
            <div data-logo className="h-full w-full">
              <Logo size={160} priority className="!h-full !w-full" />
            </div>
          </Orbit>
        </div>
        <h1 className="font-display mt-[clamp(0.8rem,2.4vh,1.6rem)] text-center font-extrabold leading-[0.82] tracking-[-0.055em]">
          <span className="sr-only">Phantoms — a product team building websites, apps and SaaS</span>
          <span aria-hidden data-word className="slant block text-[clamp(4.1rem,min(15.6vw,24vh),15rem)]">
            PHANTOMS
          </span>
        </h1>
        <p data-in className="spaced mt-[clamp(0.6rem,1.6vh,1.1rem)] text-center text-fg/80">
          Product team <span className="text-red">/</span> Web · Apps · SaaS
        </p>
        <div className="relative mt-1">
          <div data-script className="script text-[clamp(2rem,4.2vw,3.7rem)] leading-[1.25] text-fg">
            Design from the shadow
          </div>
          <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-1 left-[4%] h-3 w-[92%] overflow-visible">
            <path data-swash d="M2 9 C 70 3, 150 2, 298 7" pathLength={1} fill="none" stroke="var(--red)" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* bottom bar */}
      <div className="wrap relative mt-auto grid gap-3 pb-5 pt-8 sm:pb-6 lg:grid-cols-12 lg:items-end">
        <div data-in className="glass p-5 sm:p-6 lg:col-span-5">
          <p className="max-w-md text-[0.95rem] leading-relaxed text-fg/85">
            A 35-person team from Alexandria that designs, engineers and launches websites, apps and SaaS people actually trust.
          </p>
          <p className="ar mt-2 text-base font-semibold text-muted">فريق بيبني منتجات بجد.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button href="/contact" variant="red" cursor="START">
              Start a project
            </Button>
            <Button href="/work" variant="ghost">
              See the work
            </Button>
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div data-in className="glass flex items-center justify-between gap-6 p-5">
            <div className="mono space-y-1 text-[0.64rem] uppercase tracking-[0.16em] text-muted">
              <div className="flex items-center gap-2">
                <span className="status-dot pulse-dot" /> Open for new projects
              </div>
              <div>{site.coords}</div>
              <div>
                Alexandria <Clock className="text-fg" />
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Caption lines={["Est.", "2025"]} />
            </div>
          </div>
        </div>
        <div data-in className="mono flex items-center justify-between text-[0.62rem] uppercase tracking-[0.2em] text-muted lg:col-span-12 lg:mt-2">
          <span className="flex items-center gap-2">
            <ArrowDown size={13} className="float-y text-red" /> Scroll to enter
          </span>
          <span className="hidden sm:inline">Ideas into reality</span>
          <span>© 2025 — Phantoms</span>
        </div>
      </div>
    </section>
  );
}
