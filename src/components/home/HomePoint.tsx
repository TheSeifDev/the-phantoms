"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowDown, Cpu, Globe, Layers, ShieldCheck, Smartphone, Sparkles, Terminal } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PhantomMark } from "@/components/ui/PhantomMark";
import { BloodMoon3D } from "./BloodMoon3D";

type Domain = {
  id: string;
  label: string;
  short: string;
  icon: typeof Layers;
  summary: string;
  layers: { role: string; tech: string }[];
  file: string;
  runtime: string;
  snippet: string[];
  tags: string[];
};

const DOMAINS: Domain[] = [
  {
    id: "software",
    label: "Software",
    short: "SW",
    icon: Layers,
    summary: "End-to-end typed services, APIs, and distributed backends built to stay clean at scale.",
    layers: [
      { role: "Core Services", tech: "TypeScript · Rust · Go · Typed RPC" },
      { role: "Data & Queues", tech: "PostgreSQL · Redis · Event Streams" },
      { role: "Delivery", tech: "CI/CD · Automated Tests · Zero-Downtime" },
    ],
    file: "core/ledger.service.ts",
    runtime: "Node / Rust",
    snippet: [
      "const cmd = Transfer.parse(req.body);",
      "await db.tx(async (tx) => {",
      "  await ledger.commit(tx, cmd);",
      "  await bus.emit('tx.settled', cmd.id);",
      "});",
    ],
    tags: ["APIs", "Microservices", "SQL", "Event-Driven"],
  },
  {
    id: "ai",
    label: "AI",
    short: "AI",
    icon: Sparkles,
    summary: "Production AI agents, computer vision, and grounded inference pipelines — not fragile demos.",
    layers: [
      { role: "Models & Vision", tech: "LLMs · ONNX · Edge Vision · Embeddings" },
      { role: "Orchestration", tech: "Tool-Calling Agents · Grounded RAG" },
      { role: "Evaluation", tech: "Typed Schemas · Latency & Cost Guardrails" },
    ],
    file: "ai/agent.pipeline.ts",
    runtime: "GPU / Edge",
    snippet: [
      "const ctx = await rag.retrieve(query, 6);",
      "const plan = await llm.streamTyped({",
      "  schema: ActionPlan, context: ctx,",
      "  tools: [telemetry, queryVault],",
      "});",
    ],
    tags: ["LLM Agents", "Vision", "RAG", "On-Device"],
  },
  {
    id: "iot",
    label: "IoT & Hardware",
    short: "IOT",
    icon: Cpu,
    summary: "Custom PCBs, embedded firmware, and encrypted sensor fleets talking cleanly to the cloud.",
    layers: [
      { role: "Embedded", tech: "ESP32 · STM32 · C/C++ · FreeRTOS" },
      { role: "Hardware", tech: "Custom PCB · Sensors · Power Stages" },
      { role: "Fleet Sync", tech: "MQTT TLS · BLE · Signed OTA Updates" },
    ],
    file: "firmware/edge_node.cpp",
    runtime: "ESP32-S3",
    snippet: [
      "frame_t f = adc_sample_kalman();",
      "if (wifi_tls_ready()) {",
      "  mqtt_pub(\"fleet/edge/tx\", &f, QOS_1);",
      "  ota_verify_ed25519(BOOT_PUBKEY);",
      "}",
    ],
    tags: ["ESP32", "STM32", "Custom PCB", "MQTT TLS"],
  },
  {
    id: "web",
    label: "Web",
    short: "WEB",
    icon: Globe,
    summary: "High-craft web platforms, dashboards, and interactive 3D/WebGL experiences engineered for speed.",
    layers: [
      { role: "Architecture", tech: "Next.js · React · TypeScript · SSR" },
      { role: "Motion & 3D", tech: "GSAP ScrollTrigger · Three.js · Shaders" },
      { role: "Realtime", tech: "WebSockets · Edge Caching · Auth" },
    ],
    file: "web/app/edge.route.ts",
    runtime: "Edge SSR",
    snippet: [
      "const actor = await verifySession(req);",
      "const state = await org.hydrate(actor);",
      "return streamState(state, {",
      "  cache: 'stale-while-revalidate',",
      "});",
    ],
    tags: ["Next.js", "WebGL", "GSAP", "Realtime"],
  },
  {
    id: "apps",
    label: "Apps",
    short: "APP",
    icon: Smartphone,
    summary: "Offline-first mobile and desktop applications with native feel and encrypted local sync.",
    layers: [
      { role: "Clients", tech: "iOS · Android · Cross-Platform · Desktop" },
      { role: "Local Engine", tech: "SQLite Sync · Offline Queue · Biometrics" },
      { role: "UX Craft", tech: "60fps Gestures · Push · Background Jobs" },
    ],
    file: "app/sync/engine.ts",
    runtime: "Mobile / Desktop",
    snippet: [
      "await localDb.commit(mutation);",
      "syncQueue.push(encrypt(mutation));",
      "if (net.online) {",
      "  await syncQueue.flush({ retry: 'exp' });",
      "}",
    ],
    tags: ["iOS", "Android", "Offline-First", "Desktop"],
  },
  {
    id: "security",
    label: "Systems & Security",
    short: "SEC",
    icon: ShieldCheck,
    summary: "Hardened Linux infrastructure, zero-trust boundaries, and security audits built into every layer.",
    layers: [
      { role: "Access", tech: "Zero-Trust RBAC · Signed Tokens · MFA" },
      { role: "Infra", tech: "Linux · Docker · Isolated Sandboxes" },
      { role: "Defense", tech: "Pen-Testing · Rate Limits · Audit Logs" },
    ],
    file: "sec/boundary.rs",
    runtime: "Hardened Linux",
    snippet: [
      "verify_ed25519(&req.sig, &pub_key)?;",
      "policy::enforce(req.actor, Scope::Write)?;",
      "audit::append(req.trace_id, req.hash);",
      "Ok(sandbox::dispatch(req))",
    ],
    tags: ["Zero-Trust", "Linux", "Audits", "Sandboxing"],
  },
  {
    id: "tools",
    label: "Tools",
    short: "CLI",
    icon: Terminal,
    summary: "Custom internal consoles, automation CLIs, and developer tools that remove real bottlenecks.",
    layers: [
      { role: "Operations", tech: "Admin Consoles · Fleet & Ops Portals" },
      { role: "Dev Tooling", tech: "Custom CLIs · Codegen · SDKs" },
      { role: "Automation", tech: "Webhooks · Telemetry · One-Click Deploys" },
    ],
    file: "tools/phantom-cli.ts",
    runtime: "Studio Tooling",
    snippet: [
      "await preflight({ types: true, audit: true });",
      "const pkg = await build.sign(commitSha);",
      "await fleet.rollout(pkg, {",
      "  canary: '10%', autoRollback: true,",
      "});",
    ],
    tags: ["Custom CLIs", "Ops Portals", "SDKs", "Automation"],
  },
];

export function HomePoint() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const userLockedRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const selectDomain = useCallback((idx: number) => {
    userLockedRef.current = true;
    setActiveIdx(idx);
  }, []);

  useGSAP(
    () => {
      const el = root.current;
      const pinEl = stage.current;
      if (!el || !pinEl) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const q = gsap.utils.selector(pinEl);

          // Initial dramatic theatrical frame (Phase 1)
          gsap.set(q("[data-top-head]"), {
            scale: 1,
            y: 0,
            x: 0,
            transformOrigin: "left top",
          });
          gsap.set(q("[data-bot-head]"), {
            scale: 1,
            yPercent: 55,
            opacity: 0.4,
            transformOrigin: "right bottom",
          });
          gsap.set(q("[data-slit]"), {
            clipPath: "inset(0% 50% 0% 50%)",
            scale: 0.9,
            opacity: 0,
          });
          gsap.set(q("[data-moon-bloom]"), { scale: 0.55, opacity: 0 });
          gsap.set(q("[data-moon-wrap]"), { scale: 0.78, opacity: 0 });
          gsap.set(q("[data-mark-wrap]"), { scale: 0.88, y: 24 });
          gsap.set(q("[data-left-col]"), { x: -44, opacity: 0 });
          gsap.set(q("[data-right-col]"), { x: 44, opacity: 0 });
          gsap.set(q("[data-caps]"), { y: 18, opacity: 0 });
          gsap.set(q("[data-next-cue]"), { y: 20, opacity: 0 });

          // Phantom Mark inner layer choreography
          const plume = q("[data-layer='ribbon-plume']");
          const mid = q("[data-layer='ribbon-mid']");
          const low = q("[data-layer='ribbon-low']");
          const eyes = q("[data-eye]");
          if (plume.length) gsap.set(plume, { x: -34, opacity: 0.25 });
          if (mid.length) gsap.set(mid, { x: -44, opacity: 0.25 });
          if (low.length) gsap.set(low, { x: -34, opacity: 0.25 });
          if (eyes.length) gsap.set(eyes, { scaleY: 0.15, transformOrigin: "50% 50%" });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: "top top",
              end: "+=320%",
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              onUpdate: (self) => {
                scrollProgressRef.current = self.progress;
                // Automatically cycle domains during Phase 3 unless user clicked one
                if (!userLockedRef.current && self.progress >= 0.48 && self.progress <= 0.85) {
                  const norm = (self.progress - 0.48) / (0.85 - 0.48);
                  const nextIdx = Math.min(
                    DOMAINS.length - 1,
                    Math.max(0, Math.floor(norm * DOMAINS.length)),
                  );
                  setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
                }
              },
            },
          });

          // ── PHASE 1 (0 → 0.22): Bottom-right headline rises into frame ──
          tl.to(
            q("[data-bot-head]"),
            { yPercent: 0, opacity: 1, duration: 0.2, ease: "power2.out" },
            0,
          );

          // ── PHASE 2 (0.16 → 0.50): Headlines scale to corners & center shutter reveals 3D Moon + Phantom Mark ──
          tl.to(
            q("[data-top-head]"),
            { scale: 0.5, y: -6, duration: 0.32, ease: "power2.inOut" },
            0.16,
          )
            .to(
              q("[data-bot-head]"),
              { scale: 0.5, y: 6, duration: 0.32, ease: "power2.inOut" },
              0.16,
            )
            .to(
              q("[data-slit]"),
              {
                clipPath: "inset(0% 38% 0% 38%)",
                opacity: 1,
                scale: 0.95,
                duration: 0.16,
                ease: "power2.out",
              },
              0.18,
            )
            .to(
              q("[data-slit]"),
              {
                clipPath: "inset(-26% -26% -26% -26%)",
                scale: 1,
                duration: 0.24,
                ease: "power3.inOut",
              },
              0.32,
            )
            .to(
              q("[data-mark-wrap]"),
              { scale: 1, y: 0, duration: 0.3, ease: "power2.out" },
              0.24,
            );

          if (plume.length) tl.to(plume, { x: 0, opacity: 1, duration: 0.22, ease: "power2.out" }, 0.32);
          if (mid.length) tl.to(mid, { x: 0, opacity: 1, duration: 0.22, ease: "power2.out" }, 0.35);
          if (low.length) tl.to(low, { x: 0, opacity: 1, duration: 0.22, ease: "power2.out" }, 0.38);
          if (eyes.length) tl.to(eyes, { scaleY: 1, duration: 0.16, ease: "back.out(2)" }, 0.42);

          // ── PHASE 3 (0.42 → 0.84): 3D Blood Moon blooms behind mark + Live Multi-Domain Stack & Code Proof enter ──
          tl.to(
            q("[data-moon-wrap]"),
            { scale: 1, opacity: 1, duration: 0.26, ease: "power2.out" },
            0.4,
          )
            .to(
              q("[data-moon-bloom]"),
              { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" },
              0.42,
            )
            .to(
              q("[data-left-col]"),
              { x: 0, opacity: 1, duration: 0.22, ease: "power3.out" },
              0.48,
            )
            .to(
              q("[data-right-col]"),
              { x: 0, opacity: 1, duration: 0.22, ease: "power3.out" },
              0.51,
            )
            .to(
              q("[data-caps]"),
              { y: 0, opacity: 1, duration: 0.18, ease: "power2.out" },
              0.54,
            );

          // ── PHASE 4 (0.85 → 1.0): Panels gently recede, 3D Moon & Phantom Mark stay luminous + Next cue ──
          tl.to(
            q("[data-top-head], [data-bot-head], [data-left-col], [data-right-col], [data-caps]"),
            { opacity: 0.08, duration: 0.15, ease: "power2.inOut" },
            0.85,
          )
            .to(
              q("[data-moon-wrap]"),
              { scale: 1.08, duration: 0.15, ease: "power2.out" },
              0.85,
            )
            .to(
              q("[data-mark-wrap]"),
              { scale: 1.06, duration: 0.15, ease: "power2.out" },
              0.85,
            )
            .to(
              q("[data-next-cue]"),
              { y: 0, opacity: 1, duration: 0.14, ease: "power2.out" },
              0.87,
            );

          // Continuous scrub progress bar along top edge
          tl.fromTo(
            q("[data-seq-progress]"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: "none" },
            0,
          );
        },
      );

      // Mobile gentle reveals without pinning
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const q = gsap.utils.selector(pinEl);
          gsap.fromTo(
            q("[data-mobile-in]"),
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: "expo.out",
              scrollTrigger: { trigger: pinEl, start: "top 84%", once: true },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  const active = DOMAINS[activeIdx];
  const ActiveIcon = active.icon;

  return (
    <section
      ref={root}
      id="the-point"
      data-section="The point"
      className="relative bg-[#050505] text-[#F4F4F6]"
    >
      <div
        ref={stage}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] px-5 py-20 sm:px-10 lg:h-[100svh] lg:px-14 lg:py-10"
      >
        {/* Subtle top scrub progress hairline (desktop sequence) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 hidden h-[2px] bg-white/8 lg:block"
        >
          <div
            data-seq-progress
            className="h-full origin-left bg-red"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* Pure atmospheric crimson wash (NO dots — dots stay exclusive to Hero) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(56% 52% at 50% 50%, rgba(225,13,13,0.11) 0%, rgba(122,6,6,0.04) 46%, transparent 74%)",
          }}
        />

        {/* ── TOP ROW: Eyebrow + Giant Top-Left Statement ── */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] pt-4 lg:pt-10">
          <div data-mobile-in className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-red shadow-[0_0_12px_rgba(225,13,13,0.9)]" />
            <span className="mono text-[0.68rem] uppercase tracking-[0.22em] text-[#8B8B93]">
              02 — The point
            </span>
          </div>

          <div
            data-top-head
            data-mobile-in
            className="mt-3 will-change-transform lg:mt-4"
          >
            <h2 className="font-display text-[clamp(2.4rem,6.8vw,6.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[#F4F4F6] motion-reduce:lg:text-[clamp(2rem,3.4vw,3.1rem)]">
              <span className="block">We engineer</span>
              <span className="block">
                the <span className="slant text-red">whole stack</span>
              </span>
            </h2>
          </div>
        </div>

        {/* ── CENTER STAGE: Live Stack Left + 3D Cratered Moon & Phantom Mark Center + Live Proof Right ── */}
        <div className="relative z-20 mx-auto my-10 grid w-full max-w-[1440px] items-center gap-8 lg:pointer-events-none lg:absolute lg:inset-0 lg:my-0 lg:grid-cols-12 lg:px-14">
          {/* Left Flank — 01 The System (Live Multi-Domain Architecture Stack) */}
          <div
            data-left-col
            data-mobile-in
            className="pointer-events-auto lg:col-span-4 lg:mt-14"
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-extrabold tracking-[-0.04em] text-red">
                01
              </span>
              <span className="mono text-[0.64rem] uppercase tracking-[0.22em] text-[#8B8B93]">
                The System · {active.label}
              </span>
            </div>

            <h3 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-[1.7rem]">
              Real Full-Stack Depth
            </h3>
            <p className="mt-2 max-w-sm text-[0.9rem] leading-relaxed text-[#a8a8b2]">
              {active.summary}
            </p>

            {/* 3-Layer Live Engineering Stack */}
            <div className="mt-4 space-y-2 max-w-sm">
              {active.layers.map((layer, i) => (
                <div
                  key={`${active.id}-${layer.role}`}
                  className="flex flex-col gap-1 rounded-[var(--r-sm)] border border-white/10 bg-white/[0.03] px-3.5 py-2.5 backdrop-blur-sm transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="mono text-[0.58rem] text-red">0{i + 1}</span>
                    <span className="text-[0.8rem] font-semibold text-[#F4F4F6]">
                      {layer.role}
                    </span>
                  </div>
                  <span className="mono text-[0.62rem] tracking-[0.04em] text-[#8B8B93] sm:text-right">
                    {layer.tech}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Centerpiece — Shutter Slit + Real-Time 3D Cratered Moon + 8-Layer Phantom Mark */}
          <div className="relative flex items-center justify-center lg:col-span-4">
            {/* Unclipped ambient crimson eclipse bloom behind the 3D Moon */}
            <div
              data-moon-bloom
              aria-hidden="true"
              className="pointer-events-none absolute h-[clamp(24rem,46vw,38rem)] w-[clamp(24rem,46vw,38rem)] rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle, rgba(225,13,13,0.34) 0%, rgba(122,6,6,0.18) 38%, rgba(122,6,6,0.03) 62%, transparent 74%)",
              }}
            />

            <div
              data-slit
              className="relative grid h-[clamp(18rem,35vw,27rem)] w-[clamp(18rem,35vw,27rem)] place-items-center will-change-transform"
            >
              {/* True WebGL 3D Cratered Moon with Crimson Atmospheric Fresnel Halo */}
              <div
                data-moon-wrap
                className="pointer-events-none absolute inset-0 grid place-items-center will-change-transform"
              >
                <BloodMoon3D
                  scrollProgressRef={scrollProgressRef}
                  className="h-full w-full"
                />
              </div>

              {/* Monumental 8-Layer Phantom Mark anchored over the 3D Moon */}
              <div
                data-mark-wrap
                className="relative z-10 h-[56%] w-[56%] translate-y-2 will-change-transform"
              >
                <PhantomMark
                  decorative
                  className="h-full w-full drop-shadow-[0_24px_44px_rgba(5,5,5,0.88)]"
                />
              </div>
            </div>
          </div>

          {/* Right Flank — 02 The Experience (Live Real Code & Signal Blueprint) */}
          <div
            data-right-col
            data-mobile-in
            className="pointer-events-auto lg:col-span-4 lg:mt-16 lg:pl-6"
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-extrabold tracking-[-0.04em] text-red">
                02
              </span>
              <span className="mono text-[0.64rem] uppercase tracking-[0.22em] text-[#8B8B93]">
                The Craft · Live Blueprint
              </span>
            </div>

            <h3 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-[1.7rem]">
              Built, Not Decked
            </h3>

            {/* Tactile Real-Code / Hardware / AI Proof Card */}
            <div className="mt-3.5 overflow-hidden rounded-[var(--r)] border border-white/12 bg-[#0a0a0e]/90 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] backdrop-blur-md">
              {/* Top module header */}
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <ActiveIcon size={13} className="text-red" />
                  <span className="mono text-[0.64rem] tracking-[0.06em] text-[#F4F4F6]">
                    {active.file}
                  </span>
                </div>
                <span className="mono rounded-full border border-red/30 bg-red/10 px-2.5 py-0.5 text-[0.55rem] uppercase tracking-[0.14em] text-[#F4F4F6]">
                  {active.runtime}
                </span>
              </div>

              {/* Concise real code / firmware / pipeline lines */}
              <pre className="mono overflow-x-auto px-4 py-3.5 text-[0.72rem] leading-[1.68] text-[#d4d4dc]">
                {active.snippet.map((line, idx) => (
                  <div key={`${active.id}-${idx}`} className="flex gap-3">
                    <span className="select-none text-[#5a5a66]">0{idx + 1}</span>
                    <span className={idx === 0 ? "text-[#F4F4F6]" : "text-[#b6b6c2]"}>
                      {line}
                    </span>
                  </div>
                ))}
              </pre>

              {/* Active domain toolbelt chips */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-white/8 bg-white/[0.02] px-4 py-2.5">
                {active.tags.map((tag) => (
                  <span
                    key={`${active.id}-${tag}`}
                    className="mono rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[0.56rem] uppercase tracking-[0.12em] text-[#a8a8b2]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BOTTOM ROW: Interactive 7-Domain Selector + Giant Bottom-Right Counterpart ── */}
        <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col gap-5 pb-1 lg:flex-row lg:items-end lg:justify-between">
          {/* Interactive Domain Switcher (scroll-synced + clickable) */}
          <div
            data-caps
            data-mobile-in
            role="tablist"
            aria-label="Engineering disciplines"
            className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap"
          >
            {DOMAINS.map((domain, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectDomain(idx)}
                  className={`mono cursor-pointer whitespace-nowrap rounded-full border px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.13em] transition-all duration-200 ${
                    isActive
                      ? "border-red bg-red text-[#F4F4F6] shadow-[0_0_20px_rgba(225,13,13,0.45)]"
                      : "border-white/12 bg-white/[0.03] text-[#a8a8b2] hover:border-white/30 hover:text-[#F4F4F6]"
                  }`}
                >
                  {domain.label}
                </button>
              );
            })}
          </div>

          {/* Giant Bottom-Right Statement */}
          <div
            data-bot-head
            data-mobile-in
            className="text-left will-change-transform lg:text-right"
          >
            <div className="font-display text-[clamp(2.4rem,6.8vw,6.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] text-[#F4F4F6] motion-reduce:lg:text-[clamp(2rem,3.4vw,3.1rem)]">
              <span className="block">so it feels</span>
              <span className="slant block text-red">effortless.</span>
            </div>
          </div>
        </div>

        {/* Phase 4 Finale Next Cue */}
        <div
          data-next-cue
          aria-hidden="true"
          className="mono pointer-events-none absolute inset-x-0 bottom-6 z-30 hidden items-center justify-center gap-2 text-[0.64rem] uppercase tracking-[0.26em] text-[#8B8B93] lg:flex"
        >
          <span>Next · The Team</span>
          <ArrowDown size={13} className="text-red" />
        </div>
      </div>
    </section>
  );
}
