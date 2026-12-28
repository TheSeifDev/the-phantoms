"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Gauge,
  GitBranch,
  Layers,
  Radar,
  Scale,
  Terminal,
  Weight,
  Wrench,
} from "lucide-react";
import {
  OMNI_POLICIES,
  OMNI_SHELLS,
  OmniRobotStage,
  type OmniPolicyId,
  type OmniShellId,
} from "@/components/graduation/OmniRobotStage";
import { TLink } from "@/components/layout/PageTransition";

const MARQUEE_ITEMS = [
  "OPEN-SOURCE BIPED",
  "SIM2REAL RL",
  "25 CM DESK-SIZED",
  "15 ACTUATED DOF",
  "50 HZ ONNX LOOP",
  "MUJOCO DIGITAL TWIN",
  "MODULAR 3D-PRINTABLE SHELLS",
  "DUAL IMU + CAMERA + LIDAR",
];

const RL_STEPS = [
  {
    n: "01",
    title: "Train in simulation",
    ar: "تدريب في المحاكاة",
    body: "Run thousands of parallel biped episodes in MuJoCo. Domain randomisation builds balance before touching a single servo.",
  },
  {
    n: "02",
    title: "Export policy",
    ar: "تصدير السياسة",
    body: "Compile the trained PyTorch network into a compact ONNX policy running deterministically at 50 Hz onboard.",
  },
  {
    n: "03",
    title: "Deploy on hardware",
    ar: "تشغيل على الروبوت",
    body: "Push the policy straight over USB-C or Wi-Fi/MQTT. The digital twin and the physical robot read the exact same observation contract.",
  },
  {
    n: "04",
    title: "Refine & share",
    ar: "تطوير ومشاركة",
    body: "Log IMU and torque traces, tune rewards in minutes, and publish new tricks for anyone building an OMNI unit.",
  },
];

const HARDWARE_SPECS = [
  { value: "15", unit: "Motors", label: "Actuated DoF across legs, hips & expressive head", icon: Cpu },
  { value: "25", unit: "cm", label: "Compact desk-sized standing height", icon: Scale },
  { value: "825", unit: "g", label: "Target prototype mass with Li-Po battery", icon: Weight },
  { value: "50", unit: "Hz", label: "Deterministic onboard ONNX RL control loop", icon: Gauge },
  { value: "3×", unit: "Sensors", label: "Wide RGB camera, top LiDAR ring & dual 6-axis IMU", icon: Radar },
  { value: "Open", unit: "CAD / SDK", label: "Printable shells, open firmware & Python/C++ tooling", icon: Wrench },
];

const CLI_TABS = [
  {
    id: "sim",
    label: "Simulate",
    cmd: "omni sim --policy walk_v2.onnx --render webgl",
    output: [
      "[omni] loading mjcf model: omni_biped_v2.xml (15 DoF)",
      "[omni] policy loaded: walk_v2.onnx · loop 50.0 Hz",
      "[omni] digital twin live → ws://localhost:8765",
    ],
  },
  {
    id: "train",
    label: "Train RL",
    cmd: "omni train --env OmniWalk-v2 --envs 4096 --export onnx",
    output: [
      "[ppo] 4,096 parallel MuJoCo envs · domain_rand=true",
      "[ppo] step 12.4M · reward +18.42 · fall_rate 0.3%",
      "[ppo] exported → ./policies/omni_walk_v2.onnx (1.2 MB)",
    ],
  },
  {
    id: "deploy",
    label: "Deploy",
    cmd: "omni deploy ./policies/omni_walk_v2.onnx --target usb0",
    output: [
      "[flash] connected to OMNI-01 (ESP32 + companion SBC)",
      "[flash] verifying joint zero-offsets... OK (15/15)",
      "[flash] policy active · telemetry streaming @ 50 Hz",
    ],
  },
];

const ROADMAP = [
  { phase: "Phase 01", title: "Kinematics & MuJoCo URDF/MJCF model", status: "Done", done: true },
  { phase: "Phase 02", title: "Browser 3D digital twin & policy playground", status: "Live", done: true },
  { phase: "Phase 03", title: "Core RL policy suite (walk, squat, balance, recover)", status: "In progress", done: false },
  { phase: "Phase 04", title: "3D-printed shell assembly & 15-servo bench prototype", status: "Next", done: false },
  { phase: "Phase 05", title: "Open-source CAD, firmware & policy release", status: "Planned", done: false },
];

export function OmniShowcasePage({ stack }: { stack: string[] }) {
  const [policy, setPolicy] = useState<OmniPolicyId>("walk");
  const [shell, setShell] = useState<OmniShellId>("bone");
  const [cliTab, setCliTab] = useState(CLI_TABS[0].id);
  const [copied, setCopied] = useState(false);

  const activeCli = CLI_TABS.find((t) => t.id === cliTab) ?? CLI_TABS[0];

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(activeCli.cmd).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <main className="overflow-hidden bg-bg text-fg">
      {/* ───────── HERO ───────── */}
      <section className="ink relative isolate overflow-hidden border-b border-line pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div aria-hidden className="page-hero-field pointer-events-none absolute inset-0 -z-10 opacity-75" />
        <div className="wrap relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mono rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-white/80">
                PHANTOMS / GRADUATION 02
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-red/50 bg-red/15 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-white">
                <span className="red-dot pulse-dot" /> In development · Open-source biped
              </span>
            </div>
            <TLink
              href="/graduation"
              className="mono text-[0.62rem] uppercase tracking-[0.2em] text-white/60 transition hover:text-white"
            >
              ← All Graduation Projects
            </TLink>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="font-display tight text-[clamp(4.4rem,11vw,9.5rem)] font-extrabold tracking-[-0.07em] text-white">
                OMNI<span className="text-red">.</span>
              </h1>
              <p className="font-display mt-4 text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white/90">
                Made to move. <span className="slant text-red">Ready to learn.</span>
              </p>
              <p className="ar mt-4 text-[clamp(1.1rem,2vw,1.5rem)] font-semibold text-white/75">
                روبوت ثنائي الأرجل مفتوح المصدر — يتعلم في المحاكاة ويتحرك على الواقع.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                A compact 25 cm desktop biped inspired by the open-source sim2real robotics movement. Train locomotion and expressive behaviors in MuJoCo, test them in this live browser twin, and deploy straight to real servos.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#sim2real-lab" className="btn btn-red">
                  <span>Play in 3D Sim Lab</span>
                  <span className="btn-icon">
                    <ArrowDown size={16} />
                  </span>
                </a>
                <a href="#tech-specs" className="btn btn-ghost">
                  <span>Hardware specs</span>
                  <span className="btn-icon">
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-2.5">
                {[
                  ["Height", "25 cm"],
                  ["Actuators", "15 DoF"],
                  ["Policy Loop", "50 Hz"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3">
                    <dt className="mono text-[0.54rem] uppercase tracking-[0.18em] text-white/55">{k}</dt>
                    <dd className="font-display mt-1 text-xl font-extrabold text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <OmniRobotStage
                policy={policy}
                onPolicyChange={setPolicy}
                shell={shell}
                onShellChange={setShell}
                heightClass="h-[400px] sm:h-[470px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TICKER RIBBON ───────── */}
      <div className="marquee overflow-hidden border-b border-line bg-red py-3.5 text-white">
        <div className="marquee-track flex items-center gap-8" style={{ ["--dur" as string]: "30s" }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="mono flex items-center gap-8 text-[0.7rem] font-bold uppercase tracking-[0.26em]">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            </span>
          ))}
        </div>
      </div>

      {/* ───────── 01. TEACH IT NEW TRICKS (RL LOOP + PLAYABLE BEHAVIORS) ───────── */}
      <section id="sim2real-lab" className="sec-pad border-b border-line bg-bg">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="label">01 — Sim2Real that works</span>
              <h2 className="font-display tight mt-5 text-[clamp(2.6rem,6vw,5.4rem)] font-extrabold">
                Teach it new <span className="slant text-red">tricks.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted lg:col-span-5">
              OMNI ships with expressive starter policies and a clean reinforcement-learning pipeline so you can train new moves in simulation and flash them straight to hardware.
            </p>
          </div>

          {/* 4-Step RL Training Loop */}
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RL_STEPS.map((step) => (
              <article key={step.n} className="card flex flex-col justify-between p-6">
                <div className="flex items-center justify-between">
                  <span className="mono text-xs font-bold tracking-[0.18em] text-red">{step.n}</span>
                  <span className="ar text-xs font-semibold text-muted">{step.ar}</span>
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Behavior Cards linked to live 3D twin */}
          <div className="mt-14">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="mono text-[0.64rem] uppercase tracking-[0.2em] text-muted">
                  Interactive Policy Library · Click any move to test in the 3D twin
                </span>
              </div>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="mono text-[0.62rem] uppercase tracking-[0.18em] text-red hover:underline"
              >
                Jump to 3D viewport ↑
              </a>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {OMNI_POLICIES.map((p, idx) => {
                const isActive = policy === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPolicy(p.id)}
                    className={`group rounded-[var(--r)] border p-6 text-left transition ${
                      isActive
                        ? "border-red bg-red text-white shadow-lg"
                        : "border-line bg-surface text-fg hover:border-line-strong"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`mono text-[0.62rem] font-bold uppercase tracking-[0.18em] ${isActive ? "text-white/80" : "text-muted"}`}>
                        0{idx + 1} · {p.file}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] ${
                        isActive ? "bg-black/25 text-white" : "bg-bg2 text-muted"
                      }`}>
                        {isActive ? "Running" : "Run"}
                      </span>
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em]">{p.label}</h3>
                      <span className={`ar text-sm font-semibold ${isActive ? "text-white/85" : "text-muted"}`}>
                        {p.ar}
                      </span>
                    </div>
                    <p className={`mt-3 text-sm leading-relaxed ${isActive ? "text-white/85" : "text-muted"}`}>
                      {p.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 02. ONE ROBOT, FOUR SHELLS (COLOURWAYS) ───────── */}
      <section className="sec-pad border-b border-line bg-surface">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="label">02 — Modular hardware</span>
            <h2 className="font-display tight mt-5 text-[clamp(2.5rem,5.4vw,4.8rem)] font-extrabold">
              One robot. <span className="slant text-red">Four</span> shells.
            </h2>
            <p className="ar mt-4 text-lg font-semibold text-fg/80">
              نفس العقل والمحركات — غيّر الشكل واللون زي ما تحب.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every outer panel is modular and 3D-printable around one shared mechanical frame. Swap colourways, print custom head mounts, or leave the industrial frame exposed.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-2.5">
              {OMNI_SHELLS.map((s) => {
                const active = shell === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShell(s.id)}
                    className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? "border-red bg-bg shadow-sm"
                        : "border-line bg-bg/50 hover:border-line-strong"
                    }`}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-full border border-line-strong shadow-inner"
                      style={{ backgroundColor: s.swatch }}
                    />
                    <div>
                      <div className="font-display text-sm font-bold">{s.name}</div>
                      <div className="mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                        {active ? "Selected" : "Preview"}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <OmniRobotStage
              policy={policy}
              onPolicyChange={setPolicy}
              shell={shell}
              onShellChange={setShell}
              compact
              showControls={false}
              heightClass="h-[380px] sm:h-[440px]"
            />
          </div>
        </div>
      </section>

      {/* ───────── 03. HARDWARE TECH SPECS ───────── */}
      <section id="tech-specs" className="sec-pad border-b border-line bg-bg">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">03 — Tech specs</span>
              <h2 className="font-display tight mt-5 text-[clamp(2.5rem,5.5vw,5rem)] font-extrabold">
                Small footprint. <span className="slant text-red">Serious</span> hardware.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Target engineering specifications for the OMNI v1 graduation prototype — tuned for affordable parts, easy repair and reliable sim2real transfer.
            </p>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {HARDWARE_SPECS.map((spec) => (
              <article key={spec.label} className="card p-7">
                <div className="flex items-center justify-between">
                  <spec.icon size={22} strokeWidth={1.6} className="text-red" />
                  <span className="mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                    TARGET SPEC
                  </span>
                </div>
                <div className="mt-8 flex items-baseline gap-2.5">
                  <span className="num-xl text-[clamp(3rem,5vw,4.5rem)]">{spec.value}</span>
                  <span className="font-display text-lg font-bold text-red">{spec.unit}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{spec.label}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 04. OPEN SOURCE & CLI ───────── */}
      <section className="ink sec-pad border-b border-line">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="label">04 — Open source</span>
            <h2 className="font-display tight mt-5 text-[clamp(2.5rem,5.4vw,4.8rem)] font-extrabold text-white">
              Built in the <span className="slant text-red">open.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/65">
              One CLI bridges the physics simulator and the physical robot. Inspect joint states, launch parallel RL training, and flash policies with zero vendor lock-in.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                { icon: GitBranch, k: "License", v: "Apache-2.0" },
                { icon: Layers, k: "Physics", v: "MuJoCo MJCF" },
              ].map((item) => (
                <div key={item.k} className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
                  <item.icon size={18} className="text-red" />
                  <div className="mono mt-4 text-[0.56rem] uppercase tracking-[0.18em] text-white/55">{item.k}</div>
                  <div className="font-display mt-1 text-lg font-bold text-white">{item.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[var(--r-lg)] border border-white/15 bg-[#0b0b0f]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-red" />
                  <span className="mono text-[0.64rem] font-bold uppercase tracking-[0.18em] text-white/80">
                    omni-cli
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {CLI_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCliTab(tab.id)}
                      className={`rounded-full px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] transition ${
                        cliTab === tab.id
                          ? "bg-red text-white"
                          : "bg-white/5 text-white/60 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/60 px-4 py-3">
                  <code className="mono overflow-x-auto text-xs text-white sm:text-sm">
                    <span className="mr-2 text-red">$</span>
                    {activeCli.cmd}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy command"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white/75 transition hover:border-white hover:text-white"
                  >
                    {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="mono mt-5 space-y-2 text-xs leading-relaxed text-white/70 sm:text-[0.8rem]">
                  {activeCli.output.map((line) => (
                    <div key={line} className="flex gap-2">
                      <span className="select-none text-white/30">›</span>
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── 05. ROADMAP ───────── */}
      <section className="sec-pad bg-bg">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="label">05 — Roadmap</span>
            <h2 className="font-display tight mt-5 text-[clamp(2.5rem,5.4vw,4.8rem)] font-extrabold">
              From <span className="slant text-red">sim</span> to desk.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Honest milestone tracking. The digital twin and kinematics are live today; physical servo assembly and RL bench tests follow next.
            </p>
          </div>
          <div className="divide-y divide-[var(--line)] border-y border-line lg:col-span-7">
            {ROADMAP.map((m) => (
              <div key={m.phase} className="flex flex-wrap items-center justify-between gap-4 py-5">
                <div className="flex items-center gap-4">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      m.done ? "bg-red" : "border border-line-strong bg-transparent"
                    }`}
                  />
                  <div>
                    <div className="mono text-[0.58rem] uppercase tracking-[0.2em] text-muted">{m.phase}</div>
                    <div className="font-display mt-0.5 text-lg font-bold tracking-[-0.02em]">{m.title}</div>
                  </div>
                </div>
                <span
                  className={`mono rounded-full border px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] ${
                    m.done
                      ? "border-red/40 bg-red/10 text-red"
                      : "border-line bg-surface text-muted"
                  }`}
                >
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
