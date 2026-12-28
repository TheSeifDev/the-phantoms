import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowUpRight,
  Bell,
  Brain,
  HeartHandshake,
  LockKeyhole,
  MessageCircle,
  ShieldAlert,
  WifiOff,
} from "lucide-react";
import { RafiqStage } from "@/components/sections/RafiqStage";
import { LiveEmbedFrame } from "@/components/graduation/LiveEmbedFrame";
import { CTA } from "@/components/sections/CTA";
import { TLink } from "@/components/layout/PageTransition";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "RAFIQ · Local-First Arabic AI Companion",
  description:
    "RAFIQ — a local-first Arabic AI companion for memory support, daily routines and caregiver peace of mind. Explore the live product at rafiq.theseif.com.",
};

const capabilities = [
  {
    n: "01",
    icon: HeartHandshake,
    title: "Companionship",
    ar: "رفقة هادية",
    body: "A patient Egyptian Arabic voice that keeps one question at a time, repeats without annoyance and never makes anyone feel small for forgetting.",
  },
  {
    n: "02",
    icon: Brain,
    title: "Approved memory support",
    ar: "ذاكرة بموافقتك",
    body: "Families add names, relationships, routines and favourite places. RAFIQ recalls what is approved and says honestly when it does not know.",
  },
  {
    n: "03",
    icon: Bell,
    title: "Daily care & reminders",
    ar: "تذكير في وقته",
    body: "Medication, appointments and routines arrive softly on time. Every delivery is logged, never confused with confirmation.",
  },
  {
    n: "04",
    icon: MessageCircle,
    title: "Caregiver connectivity",
    ar: "العيلة قريبة",
    body: "A companion app and LAN dashboard give family and caregivers one accurate picture of reminders, events and service health.",
  },
  {
    n: "05",
    icon: ShieldAlert,
    title: "User-triggered SOS",
    ar: "زر للمساعدة",
    body: "One press starts a visible 5-step contact escalation. RAFIQ reports every attempt honestly and never pretends help has already arrived.",
  },
];

const pipeline = [
  ["Wake word", "on-device", "A dedicated phrase starts a session locally."],
  ["Listen", "on-device", "Voice activity waits for the sentence to finish."],
  ["Understand", "local model", "Egyptian Arabic speech becomes structured intent."],
  ["Recall", "local database", "Only relevant approved context is retrieved."],
  ["Answer", "local model", "A short, calm Arabic reply is spoken back."],
  ["Sync", "encrypted", "Events and changes reach the caregiver app."],
];

const scenes = [
  { src: "/rafiq/scene-home.jpg", label: "At home", title: "A familiar presence in the room", className: "aspect-[1.35]" },
  { src: "/rafiq/scene-caregiver.jpg", label: "For caregivers", title: "One view for everyone who cares", className: "aspect-[.8]" },
  { src: "/rafiq/scene-visor.jpg", label: "The interface", title: "Attention without a screen full of noise", className: "aspect-[.8]" },
];

export default function RafiqPage() {
  const project = getProject("rafiq");
  if (!project) return null;

  return (
    <main className="overflow-hidden bg-bg text-fg">
      {/* ───────── HERO ───────── */}
      <section
        id="rafiq-hero"
        data-section="RAFIQ"
        className="relative isolate overflow-hidden border-b border-line bg-bg pb-20 pt-28 sm:pb-28 sm:pt-36"
      >
        <div aria-hidden className="page-hero-field pointer-events-none absolute inset-0 -z-10" />
        <div className="wrap relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-muted">
              <span className="rounded-full border border-line bg-surface px-3 py-1.5">
                Phantoms / Graduation 01
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1.5 text-fg">
                <span className="status-dot pulse-dot" /> Live · rafiq.theseif.com
              </span>
            </div>
            <TLink
              href="/graduation"
              className="mono text-[0.62rem] uppercase tracking-[0.2em] text-muted transition hover:text-fg"
            >
              ← All Graduation Projects
            </TLink>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-4">
            <div className="relative z-10 max-w-[38rem]">
              <h1 className="font-display tight text-[clamp(4.4rem,12vw,10rem)] font-extrabold tracking-[-.075em]">
                RAFIQ<span className="text-red">.</span>
              </h1>
              <p className="ar mt-5 text-[clamp(1.35rem,2.8vw,2.2rem)] font-semibold leading-tight text-fg/85">
                رفيق… رفيقك اللي بيفتكر معاك، ويطمن أهلك عليك.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {project.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={site.rafiqUrl} target="_blank" rel="noreferrer" className="btn btn-red">
                  <span>Open rafiq.theseif.com</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
                <a href="#live-view" className="btn btn-ghost">
                  <span>Live imported view</span>
                  <span className="btn-icon">
                    <ArrowDown size={16} />
                  </span>
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-3 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-muted">
                  <LockKeyhole size={14} className="text-red" /> Local-first · ar-EG
                </span>
              </div>
            </div>
            <RafiqStage />
          </div>
        </div>
      </section>

      {/* ───────── LIVE IMPORTED VIEW (rafiq.theseif.com) ───────── */}
      <section
        id="live-view"
        data-section="Live Imported View"
        className="relative border-b border-line bg-surface py-20 sm:py-28"
      >
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">Live Imported View</span>
              <h2 className="font-display tight mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-extrabold">
                Explore <span className="slant text-red">rafiq.theseif.com</span> live.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Switch between desktop and mobile viewports or unlock interactive mode to browse the real deployed RAFIQ product right inside this page.
            </p>
          </div>

          <div className="mt-10">
            <LiveEmbedFrame
              url={site.rafiqUrl}
              title="RAFIQ — Live Product (rafiq.theseif.com)"
              badge="GRADUATION 01 · LIVE"
            />
          </div>
        </div>
      </section>

      {/* ───────── 01. CAPABILITIES ───────── */}
      <section
        id="what-rafiq-does"
        data-section="What RAFIQ does"
        className="relative border-b border-line bg-bg py-24 sm:py-32"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="label">01 — What RAFIQ does</span>
            <h2 className="font-display tight mt-6 text-[clamp(2.8rem,6.4vw,6rem)] font-extrabold tracking-[-.06em]">
              Technology that feels <span className="slant text-red">human.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
              RAFIQ is not a dashboard with a voice attached. It is a calm, local-first companion designed around dignity, memory and the people who show up every day.
            </p>
          </div>
          <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => (
              <article
                key={item.n}
                className="card group p-6 transition hover:-translate-y-0.5 hover:border-line-strong sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="mono text-[0.65rem] font-bold tracking-[0.16em] text-muted">
                    {item.n}
                  </span>
                  <item.icon
                    size={22}
                    strokeWidth={1.6}
                    className="text-red transition group-hover:scale-110"
                  />
                </div>
                <h3 className="font-display mt-10 text-2xl font-bold tracking-[-.04em]">
                  {item.title}
                </h3>
                <p className="ar mt-1 text-base font-semibold text-fg/80">{item.ar}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 02. LOCAL-FIRST PIPELINE ───────── */}
      <section
        id="local-first"
        data-section="Local-first"
        className="ink relative py-24 text-[#F4F4F6] sm:py-32"
      >
        <div className="wrap relative grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div>
            <span className="label">02 — How it works</span>
            <h2 className="font-display tight mt-6 max-w-xl text-[clamp(2.8rem,6vw,5.6rem)] font-extrabold tracking-[-.06em]">
              The useful parts stay <span className="slant text-red">at home.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#F4F4F6]/65">
              Conversation, memory and reminders continue when the connection drops. Optional services degrade clearly instead of pretending nothing happened.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["No cloud dependency", "Approved context", "Clear status"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[0.64rem] font-bold uppercase tracking-[0.12em]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[var(--r-lg)] border border-white/12 bg-[#0d0d10] p-3 sm:p-5">
            <div className="grid gap-2 sm:grid-cols-2">
              {pipeline.map(([name, tag, detail], index) => (
                <div
                  key={name}
                  className="relative rounded-[var(--r)] border border-white/10 bg-[#121216] p-5"
                >
                  <span className="mono text-[0.6rem] font-bold tracking-[0.16em] text-[#F4F4F6]/55">
                    0{index + 1}
                  </span>
                  <h3 className="mt-8 font-display text-xl font-bold">{name}</h3>
                  <span className="mt-2 inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#F4F4F6]/80">
                    {tag}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4F4F6]/65">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 03. REAL-WORLD SCENES ───────── */}
      <section id="scenes" data-section="RAFIQ in the world" className="bg-bg py-24 sm:py-32">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="label">03 — Designed for real days</span>
              <h2 className="font-display tight mt-5 max-w-3xl text-[clamp(2.7rem,6vw,5.4rem)] font-extrabold tracking-[-.06em]">
                A companion, not another <span className="slant text-red">screen.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              The face, the voice and the care circle are one system — simple enough to live with, specific enough to trust.
            </p>
          </div>
          <div className="mt-14 grid gap-3 md:grid-cols-[1.25fr_.75fr_.75fr]">
            {scenes.map((scene) => (
              <figure
                key={scene.src}
                className={`group relative overflow-hidden rounded-[var(--r-lg)] border border-line bg-surface ${scene.className}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={scene.src}
                  alt={scene.title}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#F4F4F6]">
                  <span className="mono text-[0.6rem] font-bold uppercase tracking-[0.16em] text-[#F4F4F6]/75">
                    {scene.label}
                  </span>
                  <h3 className="mt-2 max-w-[16rem] font-display text-xl font-bold leading-tight">
                    {scene.title}
                  </h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 04. STACK & TEAM ───────── */}
      <section
        id="stack"
        data-section="The build"
        className="border-y border-line bg-surface py-20 sm:py-28"
      >
        <div className="wrap grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <span className="label">04 — The build</span>
            <h2 className="font-display tight mt-5 text-[clamp(2.6rem,5.4vw,4.8rem)] font-extrabold tracking-[-.06em]">
              Built by <span className="slant text-red">Phantoms.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Graduation project — Information Technology, Borg El Arab Technological University. Product, AI, full-stack, mobile and brand engineered by one team.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── LIVE LINK BANNER ───────── */}
      <section id="rafiq-cta" data-section="See RAFIQ" className="bg-bg py-20 sm:py-28">
        <div className="wrap">
          <div className="card relative overflow-hidden p-7 sm:p-12">
            <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-fg">
                  <WifiOff size={13} className="text-red" /> Local-first · rafiq.theseif.com
                </span>
                <h2 className="font-display tight mt-6 text-[clamp(2.6rem,5.6vw,5.4rem)] font-extrabold tracking-[-.06em]">
                  See the companion <span className="slant text-red">full screen.</span>
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
                  Open the full deployed RAFIQ experience or explore our second graduation build, OMNI.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={site.rafiqUrl} target="_blank" rel="noreferrer" className="btn btn-red">
                  <span>Open rafiq.theseif.com</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
                <span
                  aria-disabled="true"
                  className="inline-flex h-[3.1rem] cursor-not-allowed items-center gap-2.5 rounded-full border border-line bg-surface px-5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted"
                >
                  <LockKeyhole size={14} className="text-red" />
                  <span>OMNI · Under Construction</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
