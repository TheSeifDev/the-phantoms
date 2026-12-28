"use client";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { TLink } from "@/components/layout/PageTransition";
import { Logo } from "@/components/ui/Brand";
import { Caption, Hud, Orbit, SectionHead } from "@/components/kit";
import { members, type Member } from "@/data/projects";

const crew = members.filter((m) => !m.lead);
const founder = members.find((m) => m.lead)!;
const rows = [crew.slice(0, 12), crew.slice(12, 23), crew.slice(23)];

function Chip({ m, photo }: { m: Member; photo?: string }) {
  return (
    <TLink
      href={`/team/${m.slug}`}
      tabIndex={-1}
      className="group flex shrink-0 items-center gap-3 rounded-full border border-line bg-surface py-2 pl-2 pr-6 transition-colors duration-300 hover:border-red"
    >
      <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-[#050505] text-[0.62rem] font-bold text-white">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="mono">{m.id.slice(3)}</span>
        )}
        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-red" />
      </span>
      <span className="leading-tight">
        <span className="block whitespace-nowrap text-sm font-bold tracking-[-0.01em] group-hover:text-red">{m.name}</span>
        <span className="mono block whitespace-nowrap text-[0.58rem] uppercase tracking-[0.14em] text-muted">
          {m.id} · {m.role}
        </span>
      </span>
    </TLink>
  );
}

export function HomeTeam({ photos }: { photos: Record<string, string> }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const tracks = gsap.utils.toArray<HTMLElement>("[data-track]", el);
      const state = tracks.map((t, i) => ({ t, x: 0, dir: i % 2 ? 1 : -1, half: t.scrollWidth / 2 }));
      let boost = 0;
      let visible = false;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (s) => (visible = s.isActive),
        onUpdate: (s) => {
          boost = gsap.utils.clamp(-14, 14, s.getVelocity() / 160);
        },
      });
      const measure = () => state.forEach((s) => (s.half = s.t.scrollWidth / 2));
      window.addEventListener("resize", measure);
      const tick = (_: number, dt: number) => {
        if (!visible) return;
        boost *= 0.92;
        const k = dt / 16.7;
        state.forEach((s) => {
          s.x += (0.5 + Math.abs(boost)) * s.dir * (boost < 0 ? -1 : 1) * k;
          if (s.x <= -s.half) s.x += s.half;
          if (s.x > 0) s.x -= s.half;
          s.t.style.transform = `translate3d(${s.x}px,0,0)`;
        });
      };
      gsap.ticker.add(tick);
      gsap.fromTo(el.querySelectorAll("[data-f]"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el.querySelector("[data-founder]"), start: "top 80%", once: true } });
      return () => {
        gsap.ticker.remove(tick);
        window.removeEventListener("resize", measure);
        st.kill();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="team" data-section="Team" className="relative overflow-hidden sec-pad">
      <div className="wrap">
        <SectionHead
          index="02"
          label="The team"
          title={
            <>
              35 people. <span className="slant text-red">One</span> standard.
            </>
          }
          aside={
            <div className="space-y-5">
              <p>Six focused tracks — web, apps, AI &amp; data, hardware, design and platform — under one founder and one way of working.</p>
              <TLink href="/team" className="btn btn-light">
                <span>Meet the team</span>
                <span className="btn-icon">
                  <ArrowUpRight size={16} />
                </span>
              </TLink>
            </div>
          }
        />

        <div data-founder className="mt-14 grid gap-3 sm:mt-20 lg:grid-cols-12">
          <div data-f className="frame relative grid aspect-[4/3] place-items-center !rounded-[24px] !bg-[#F4F4F6] lg:col-span-5 lg:aspect-auto lg:min-h-[24rem]">
            <span aria-hidden className="sun absolute right-[18%] top-[16%] h-12 w-12" />
            <Orbit className="h-[62%] w-auto aspect-square text-[#050505]" inset="18%">
              {photos[founder.slug] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photos[founder.slug]} alt={founder.name} className="h-full w-full rounded-full object-cover" />
              ) : (
                <Logo size={200} className="!h-full !w-full" />
              )}
            </Orbit>
            <Hud />
            <span className="mono absolute bottom-5 left-5 text-[0.6rem] uppercase tracking-[0.18em] text-[#57575f]">{founder.id} · founder</span>
          </div>
          <div data-f className="card flex flex-col justify-between gap-10 !rounded-[24px] p-6 sm:p-9 lg:col-span-7">
            <div className="flex items-start justify-between gap-6">
              <Caption lines={["Founder", "Technical lead"]} />
              <span className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">{founder.handle}</span>
            </div>
            <div>
              <h3 className="num-xl slant text-[clamp(3.2rem,6.4vw,6.4rem)]">{founder.name}</h3>
              <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">{founder.bio}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <TLink href={`/team/${founder.slug}`} className="btn btn-red" data-cursor="MEET">
                <span>Profile</span>
                <span className="btn-icon">
                  <ArrowUpRight size={16} />
                </span>
              </TLink>
              {founder.link && (
                <a href={founder.link} target="_blank" rel="noreferrer" className="link-u mono text-[0.7rem] uppercase tracking-[0.14em]">
                  {founder.linkLabel} ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="edge-fade-x mt-10 space-y-3" aria-label="Team members">
        {rows.map((r, i) => (
          <div key={i} className="overflow-hidden">
            <div data-track className="flex w-max gap-3 will-change-transform">
              {[...r, ...r].map((m, k) => (
                <Chip key={`${m.id}-${k}`} m={m} photo={photos[m.slug]} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
