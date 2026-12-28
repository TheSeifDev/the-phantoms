"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  AudioLines,
  Bot,
  Boxes,
  CheckCircle2,
  Cpu,
  DatabaseZap,
  Globe,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { TLink } from "@/components/layout/PageTransition";
import { LiveEmbedFrame } from "@/components/graduation/LiveEmbedFrame";
import { OmniRobotStage } from "@/components/graduation/OmniRobotStage";
import RafiqSvgFace from "@/components/rafiq/RafiqSvgFace";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";

const rafiq = getProject("rafiq")!;
const omni = getProject("omni")!;

type ActiveTab = "rafiq" | "omni";

const compare: [string, string, string][] = [
  ["Domain", "Assistive AI & Home Care", "Open-Source Robotics (Sim2Real)"],
  ["Status", "Live Product · rafiq.theseif.com", "In Development · 3D Twin Live"],
  ["Core Experience", "Egyptian Arabic Voice + Caregiver App", "25 cm Biped Robot + RL Policies"],
  ["Hardest Constraint", "Offline privacy, trust & Arabic dialect", "Zero-shot sim2real balance @ 50 Hz"],
  ["Primary Stack", "Local LLM · RAG · SQLite · Expo · Electron", "MuJoCo · PyTorch RL · ONNX · Three.js · ESP32"],
  ["Live View", "Imported production web app", "Interactive 3D digital twin lab"],
];

const transfers = [
  {
    icon: DatabaseZap,
    title: "Private local-first AI",
    from: "RAFIQ",
    body: "On-device LLMs and local RAG retrieval that answer from approved records — without leaking sensitive data to external clouds.",
  },
  {
    icon: AudioLines,
    title: "Arabic voice UX",
    from: "RAFIQ",
    body: "Calm, natural Egyptian Arabic voice loops designed for everyday people and caregivers, not power users.",
  },
  {
    icon: Bot,
    title: "Sim2Real robotics & RL",
    from: "OMNI",
    body: "Physics-trained control policies compiled to fast 50 Hz ONNX runtimes shared between simulator and embedded hardware.",
  },
  {
    icon: Boxes,
    title: "Real-time 3D digital twins",
    from: "OMNI",
    body: "Interactive WebGL hardware labs that let teams inspect kinematics, test behaviours and iterate before fabrication.",
  },
];

const roadmap = [
  { when: "Q4 2025", what: "RAFIQ v0.1", note: "First local-first Arabic voice loop", done: true },
  { when: "Q1 2026", what: "RAFIQ Live", note: "rafiq.theseif.com + caregiver sync & SOS", done: true },
  { when: "Q2 2026", what: "OMNI 3D Twin", note: "Interactive biped kinematics & policy lab", done: true },
  { when: "Q3 2026", what: "OMNI RL Suite", note: "MuJoCo walk, squat, balance & recovery policies", done: false },
  { when: "2027", what: "OMNI Hardware v1", note: "25 cm 15-DoF desktop biped prototype", done: false },
];

export function GraduationPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("rafiq");

  return (
    <div className="bg-bg text-fg">
      {/* ───────── 1. INTERACTIVE LIVE IMPORTED VIEW HUB ("استوراد VIEW") ───────── */}
      <section id="live-showcase" data-section="Live Showcase" className="border-b border-line bg-bg pb-16 pt-28 sm:pb-24 sm:pt-32">
        <div className="wrap">
          {/* Header + Flagship Switcher */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="mono text-[0.64rem] text-muted">P/03</span>
                <span className="label">Graduation projects / 02</span>
              </div>
              <h1 className="font-display tight mt-3.5 text-[clamp(2.35rem,5.2vw,4.35rem)] font-extrabold tracking-[-0.045em]">
                Two builds. <span className="slant text-red">One</span> standard.
              </h1>
              <p className="ar mt-2 text-base font-semibold text-fg/80">
                مشاريع تخرج بمستوى إنتاج حقيقي — استعراض مباشر لـ RAFIQ ومحاكي OMNI ثلاثي الأبعاد.
              </p>
            </div>

            {/* Crisp Dual Switcher */}
            <div className="inline-flex w-full flex-col gap-2 rounded-[1.4rem] border border-line bg-bg p-1.5 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={() => setActiveTab("rafiq")}
                className={`flex items-center justify-between gap-4 rounded-[1.05rem] px-5 py-3 text-left transition ${
                  activeTab === "rafiq"
                    ? "bg-fg text-bg shadow-sm"
                    : "text-muted hover:text-fg"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="status-dot" />
                    <span className="mono text-[0.58rem] font-bold uppercase tracking-[0.2em] opacity-75">
                      01 · Live Import
                    </span>
                  </div>
                  <div className="font-display mt-0.5 text-lg font-extrabold tracking-[-0.02em]">
                    RAFIQ
                  </div>
                </div>
                <Globe size={16} className={activeTab === "rafiq" ? "text-red" : "opacity-50"} />
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("omni")}
                className={`flex items-center justify-between gap-4 rounded-[1.05rem] px-5 py-3 text-left transition ${
                  activeTab === "omni"
                    ? "bg-red text-white shadow-sm"
                    : "text-muted hover:text-fg"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${activeTab === "omni" ? "bg-white" : "bg-red"}`} />
                    <span className="mono text-[0.58rem] font-bold uppercase tracking-[0.2em] opacity-80">
                      02 · 3D Sim2Real Lab
                    </span>
                  </div>
                  <div className="font-display mt-0.5 text-lg font-extrabold tracking-[-0.02em]">
                    OMNI
                  </div>
                </div>
                <Cpu size={16} className={activeTab === "omni" ? "text-white" : "opacity-50"} />
              </button>
            </div>
          </div>

          {/* Active Stage Content */}
          <div className="mt-8">
            {activeTab === "rafiq" ? (
              <div className="space-y-5">
                <LiveEmbedFrame
                  url={site.rafiqUrl}
                  title="RAFIQ Live Product Preview — rafiq.theseif.com"
                  badge="IMPORTED LIVE VIEW · LOCAL-FIRST AI"
                />
                <div className="grid gap-3 rounded-[var(--r-lg)] border border-line bg-bg p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2">
                      <span className="status-dot" />
                      <span className="mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                        Graduation 01 · Local-First Arabic AI Companion
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em]">
                      RAFIQ
                    </h3>
                    <p className="ar mt-1 text-base font-semibold text-fg/85">
                      رفيقك اللي بيفتكر معاك، ويطمن أهلك عليك.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {rafiq.summary}
                    </p>
                  </div>
                  <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-4">
                    {[
                      ["Dialect", "Arabic · ar-EG"],
                      ["Memory", "Local RAG"],
                      ["Offline", "100% Core"],
                      ["Care Circle", "App + LAN"],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-line bg-surface px-3 py-2.5">
                        <dt className="mono text-[0.52rem] uppercase tracking-[0.16em] text-muted">{k}</dt>
                        <dd className="mt-1 text-xs font-bold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-wrap gap-2.5 lg:col-span-3 lg:justify-end">
                    <TLink href="/graduation/rafiq" className="btn btn-light">
                      <span>Case Study</span>
                      <span className="btn-icon">
                        <ArrowUpRight size={15} />
                      </span>
                    </TLink>
                    <a href={site.rafiqUrl} target="_blank" rel="noreferrer" className="btn btn-red">
                      <span>Open Site</span>
                      <span className="btn-icon">
                        <ArrowUpRight size={15} />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <OmniRobotStage heightClass="h-[460px] sm:h-[540px]" />
                <div className="grid gap-3 rounded-[var(--r-lg)] border border-line bg-bg p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-2">
                      <span className="red-dot pulse-dot" />
                      <span className="mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                        Graduation 02 · Open-Source Sim2Real Biped Robot
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em]">
                      OMNI — Made to move, ready to learn.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {omni.summary}
                    </p>
                  </div>
                  <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-4">
                    {[
                      ["Form", "25 cm Biped"],
                      ["Motors", "15 DoF"],
                      ["Training", "MuJoCo RL"],
                      ["Loop", "50 Hz ONNX"],
                    ].map(([k, v]) => (
                      <div key={k} className="rounded-xl border border-line bg-surface px-3 py-2.5">
                        <dt className="mono text-[0.52rem] uppercase tracking-[0.16em] text-muted">{k}</dt>
                        <dd className="mt-1 text-xs font-bold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-wrap gap-2.5 lg:col-span-3 lg:justify-end">
                    <TLink href="/graduation/omni" className="btn btn-red">
                      <span>Full OMNI Lab</span>
                      <span className="btn-icon">
                        <ArrowUpRight size={15} />
                      </span>
                    </TLink>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ───────── 2. TWO FLAGSHIPS — EDITORIAL DEEP-DIVE CARDS ───────── */}
      <section data-section="Deep Dive" className="sec-pad border-b border-line bg-bg">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">The Two Builds</span>
              <h2 className="font-display tight mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-extrabold">
                Software with empathy. <span className="slant text-red">Hardware</span> with agility.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Both graduation builds are engineered end-to-end inside PHANTOMS — from research and architecture to live interfaces, embedded firmware and deployment.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {/* RAFIQ Card */}
            <article className="card flex flex-col justify-between overflow-hidden p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="mono text-[0.64rem] font-bold uppercase tracking-[0.2em] text-muted">
                    01 / LOCAL-FIRST AI
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg2 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em]">
                    <span className="status-dot" /> Live · rafiq.theseif.com
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between gap-6">
                  <div>
                    <h3 className="num-xl slant text-[clamp(3.6rem,6vw,5.4rem)]">RAFIQ</h3>
                    <p className="ar mt-2 text-lg font-semibold text-fg/80">
                      رفيقك اللي بيفتكر معاك
                    </p>
                  </div>
                  <div className="hidden h-28 w-28 shrink-0 sm:block">
                    <RafiqSvgFace className="h-full w-full" interactive label="RAFIQ interactive face" />
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-muted">
                  {rafiq.challenge}
                </p>

                <div className="mt-6 rounded-2xl border border-line bg-bg p-5">
                  <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-red">
                    Engineering Solution
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fg/90">
                    {rafiq.solution}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {rafiq.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-fg/90">
                      <ShieldCheck size={16} className="mt-0.5 shrink-0 text-red" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {rafiq.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <TLink href="/graduation/rafiq" className="btn btn-light">
                  <span>Open RAFIQ Page</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </TLink>
                <a
                  href={site.rafiqUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <span>Visit Live Site</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </div>
            </article>

            {/* OMNI Card */}
            <article className="ink flex flex-col justify-between overflow-hidden rounded-[var(--r)] border border-white/15 p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="mono text-[0.64rem] font-bold uppercase tracking-[0.2em] text-white/55">
                    02 / OPEN-SOURCE ROBOTICS
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-red/50 bg-red/15 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white">
                    <span className="red-dot pulse-dot" /> In development · Sim2Real
                  </span>
                </div>

                <div className="mt-6 flex items-center justify-between gap-6">
                  <div>
                    <h3 className="num-xl slant text-[clamp(3.6rem,6vw,5.4rem)] text-white">OMNI</h3>
                    <p className="ar mt-2 text-lg font-semibold text-white/75">
                      روبوت ثنائي الأرجل مفتوح المصدر
                    </p>
                  </div>
                  <div className="hidden h-24 w-24 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[0.04] sm:grid">
                    <Sparkles size={30} className="text-red" />
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-white/70">
                  {omni.challenge}
                </p>

                <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.04] p-5">
                  <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-red">
                    Sim2Real Architecture
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    {omni.solution}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {omni.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-white/90">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-red" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {omni.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/12 pt-6">
                <TLink href="/graduation/omni" className="btn btn-red">
                  <span>Open OMNI Showcase</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </TLink>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("omni");
                    document.getElementById("live-showcase")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn btn-ghost"
                >
                  <span>Test 3D Twin Above</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ───────── 3. ARCHITECTURE COMPARISON ───────── */}
      <section data-section="Side by side" className="sec-pad border-b border-line bg-surface">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">Side by side</span>
              <h2 className="font-display tight mt-5 text-[clamp(2.4rem,4.8vw,4.4rem)] font-extrabold">
                Two disciplines. <span className="slant text-red">One</span> engineering bar.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              From offline Arabic healthcare AI to sim2real legged robotics — start from the hardest real-world constraint and prove it in working code.
            </p>
          </div>

          <div className="card mt-10 overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[0.85fr_1.1fr_1.1fr] border-b border-line bg-bg2 px-6 py-4 text-[0.66rem] font-bold uppercase tracking-[0.2em]">
                <span className="text-muted">Dimension</span>
                <span className="flex items-center gap-2">
                  <span className="status-dot" /> RAFIQ
                </span>
                <span className="flex items-center gap-2">
                  <span className="red-dot" /> OMNI
                </span>
              </div>
              {compare.map(([k, a, b]) => (
                <div
                  key={k}
                  className="grid grid-cols-[0.85fr_1.1fr_1.1fr] gap-4 border-b border-line px-6 py-4 text-sm last:border-0"
                >
                  <span className="mono text-[0.64rem] uppercase tracking-[0.16em] text-muted">{k}</span>
                  <span className="font-semibold text-fg">{a}</span>
                  <span className="font-semibold text-fg">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 4. WHAT THIS TRANSFERS TO CLIENT WORK ───────── */}
      <section data-section="Capabilities" className="ink sec-pad border-b border-line">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="label">Studio Transfer</span>
              <h2 className="font-display tight mt-5 max-w-[16ch] text-[clamp(2.4rem,4.8vw,4.5rem)] font-extrabold text-white">
                Battle-tested patterns for <span className="slant text-red">your</span> product.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65 lg:col-span-5">
              Everything we solved building RAFIQ and OMNI — local AI, Arabic voice, real-time 3D digital twins and embedded firmware — ships straight into client products.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {transfers.map((t) => (
              <article
                key={t.title}
                className="flex min-h-[16.5rem] flex-col justify-between rounded-[var(--r-lg)] border border-white/12 bg-[#0d0d11] p-6 transition hover:border-red/50"
              >
                <div className="flex items-center justify-between">
                  <t.icon size={22} strokeWidth={1.6} className="text-red" />
                  <span className="mono rounded-full border border-white/12 px-2.5 py-1 text-[0.54rem] uppercase tracking-[0.16em] text-white/65">
                    from {t.from}
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-extrabold leading-tight tracking-[-0.03em] text-white">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{t.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 5. UNIFIED ROADMAP ───────── */}
      <section data-section="Roadmap" className="sec-pad bg-bg">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">Roadmap · 2025 — 2027</span>
              <h2 className="font-display tight mt-5 text-[clamp(2.4rem,4.8vw,4.5rem)] font-extrabold">
                From first <span className="slant text-red">commit</span> to hardware.
              </h2>
            </div>
            <TLink href="/contact?type=ai" className="btn btn-red">
              <span>Build with Phantoms</span>
              <span className="btn-icon">
                <ArrowUpRight size={16} />
              </span>
            </TLink>
          </div>

          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-[0.55rem] hidden h-px bg-line md:block">
              <div className="h-full w-[62%] bg-red" />
            </div>
            <ol className="grid gap-6 md:grid-cols-5">
              {roadmap.map((m) => (
                <li key={m.what} className="relative">
                  <span
                    className={`block h-[1.1rem] w-[1.1rem] rounded-full border-2 ${
                      m.done ? "border-red bg-red" : "border-line-strong bg-bg"
                    }`}
                  />
                  <div className="mono mt-5 text-[0.6rem] uppercase tracking-[0.18em] text-muted">{m.when}</div>
                  <div className="font-display mt-2 text-xl font-extrabold tracking-[-0.03em]">{m.what}</div>
                  <div className="mt-1.5 text-sm leading-relaxed text-muted">{m.note}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
