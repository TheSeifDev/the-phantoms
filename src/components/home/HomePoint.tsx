"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { PhantomMark } from "@/components/ui/PhantomMark";
import { mountGaze } from "@/lib/gaze";
import type { MoonState } from "@/lib/visuals/phantom-moon-config";
import type { PhantomMoonHandle } from "@/lib/visuals/phantom-moon-scene";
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
    summary:
      "End-to-end typed services, APIs, and distributed backends built to stay clean at scale.",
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
    summary:
      "Production AI agents, computer vision, and grounded inference pipelines — not fragile demos.",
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
    summary:
      "Custom PCBs, embedded firmware, and encrypted sensor fleets talking cleanly to the cloud.",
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
      '  mqtt_pub("fleet/edge/tx", &f, QOS_1);',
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
    summary:
      "High-craft web platforms, dashboards, and interactive 3D/WebGL experiences engineered for speed.",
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
    summary:
      "Offline-first mobile and desktop applications with native feel and encrypted local sync.",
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
    summary:
      "Hardened Linux infrastructure, zero-trust boundaries, and security audits built into every layer.",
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
    summary:
      "Custom internal consoles, automation CLIs, and developer tools that remove real bottlenecks.",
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
  const stackCardRef = useRef<HTMLDivElement>(null);
  const codeCardRef = useRef<HTMLDivElement>(null);

  const moonStateRef = useRef<MoonState>({ rise: 1, exit: 0 });
  const moonHandleRef = useRef<PhantomMoonHandle | null>(null);
  const moonBootRef = useRef<(() => void) | null>(null);
  const userLockedRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const selectDomain = useCallback((idx: number) => {
    userLockedRef.current = true;
    setActiveIdx(idx);
  }, []);

  // Same cursor-tracking PhantomMark gaze as the hero
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const gaze = mountGaze(el);
    return () => gaze.dispose();
  }, []);

  // Crisp micro-motion whenever active engineering domain switches
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = [stackCardRef.current, codeCardRef.current].filter(Boolean);
    if (!targets.length) return;
    gsap.fromTo(
      targets,
      { y: 10, opacity: 0.55 },
      { y: 0, opacity: 1, duration: 0.36, ease: "power3.out", stagger: 0.04, overwrite: "auto" },
    );
  }, [activeIdx]);

  useGSAP(
    () => {
      const el = root.current;
      const pinEl = stage.current;
      if (!el || !pinEl) return;

      const mm = gsap.matchMedia();

      // Desktop pinned 10-unit scrubbed master timeline (exact `theseif.com` rhythm)
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const q = gsap.utils.selector(pinEl);
          const kicker = q("[data-kicker]");
          const lines = q("[data-line-inner]");
          const halfA = q("[data-top-head]");
          const halfB = q("[data-bot-head]");
          const slit = q("[data-slit]");
          const markWrap = q("[data-mark-wrap]");
          const moonWrap = q("[data-moon-wrap]");
          const leftCol = q("[data-left-col]");
          const rightCol = q("[data-right-col]");
          const caps = q("[data-caps]");
          const nextCue = q("[data-next-cue]");
          const progressBar = q("[data-seq-progress]");

          const plume = q("[data-layer='ribbon-plume']");
          const mid = q("[data-layer='ribbon-mid']");
          const low = q("[data-layer='ribbon-low']");
          const eyes = q("[data-eye]");

          const closed = "inset(0% 50% 0% 50%)";
          const open = "inset(0% 0% 0% 0%)";
          const lift = () => -Math.round(window.innerHeight * 0.075);

          // Reset moon to pre-rise eclipse before timeline starts
          const moon: MoonState = { rise: 0, exit: 0 };
          let lastKey = "";
          const publishMoon = () => {
            const key = `${moon.rise.toFixed(4)}|${moon.exit.toFixed(4)}`;
            if (key === lastKey) return;
            lastKey = key;
            moonStateRef.current = { rise: moon.rise, exit: moon.exit };
            el.dataset.moonRise = moon.rise.toFixed(4);
            el.dataset.moonExit = moon.exit.toFixed(4);
            if (moon.rise > 0.001) {
              moonBootRef.current?.();
            }
            moonHandleRef.current?.setState(moonStateRef.current);
          };
          publishMoon();

          // Explicit initial staging
          gsap.set(halfA, { transformOrigin: "left top" });
          gsap.set(halfB, { transformOrigin: "right bottom" });
          if (plume.length) gsap.set(plume, { x: -38, opacity: 0.2 });
          if (mid.length) gsap.set(mid, { x: -48, opacity: 0.2 });
          if (low.length) gsap.set(low, { x: -38, opacity: 0.2 });
          if (eyes.length) gsap.set(eyes, { scaleY: 0.12, transformOrigin: "50% 50%" });

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            onUpdate: publishMoon,
            scrollTrigger: {
              id: "point-sequence",
              trigger: pinEl,
              pin: true,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 3.4)}`,
              scrub: 0.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onEnter: () => {
                moonBootRef.current?.();
              },
              onUpdate: (self) => {
                if (!userLockedRef.current && self.progress >= 0.44 && self.progress <= 0.8) {
                  const norm = (self.progress - 0.44) / (0.8 - 0.44);
                  const nextIdx = Math.min(
                    DOMAINS.length - 1,
                    Math.max(0, Math.floor(norm * DOMAINS.length)),
                  );
                  setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
                }
              },
            },
          });

          // ── BEAT 1 (0 → 2.45): Masked kinetic headline lines slice into frame ──
          tl.fromTo(kicker, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 0)
            .fromTo(
              lines,
              { yPercent: 114 },
              { yPercent: 0, duration: 1.15, stagger: 0.36, ease: "power3.out" },
              0,
            )
            .fromTo([halfA, halfB], { y: 42 }, { y: 0, duration: 2.4 }, 0);

          // ── BEAT 2 (2.6 → 4.7): Corner split + center vertical shutter + 8-layer SVG mark assembly ──
          tl.fromTo(
            halfA,
            { scale: 1 },
            { scale: 0.45, duration: 2.0, ease: "power2.inOut" },
            2.6,
          )
            .fromTo(
              halfB,
              { scale: 1 },
              { scale: 0.45, duration: 2.0, ease: "power2.inOut" },
              2.6,
            )
            .fromTo(
              slit,
              { clipPath: closed, opacity: 0 },
              { clipPath: open, opacity: 1, duration: 1.4, ease: "power2.inOut" },
              4.6,
            )
            .fromTo(
              markWrap,
              { yPercent: 10, scale: 0.9 },
              { yPercent: 0, scale: 1, duration: 2.1, ease: "power2.out" },
              2.95,
            );

          if (plume.length) {
            tl.to(plume, { x: 0, opacity: 1, duration: 1.15, ease: "power3.out" }, 3.35);
          }
          if (mid.length) {
            tl.to(mid, { x: 0, opacity: 1, duration: 1.15, ease: "power3.out" }, 3.55);
          }
          if (low.length) {
            tl.to(low, { x: 0, opacity: 1, duration: 1.15, ease: "power3.out" }, 3.75);
          }
          if (eyes.length) {
            tl.to(eyes, { scaleY: 1, duration: 0.85, ease: "back.out(2.2)" }, 4.0);
          }

          // ── BEAT 3 (4.2 → 8.0): Exact `theseif.com` 3D Moon rises from below + dollies in + 3D flank sweep ──
          tl.fromTo(moonWrap, { opacity: 0 }, { opacity: 1, duration: 0.95 }, 4.2)
            .fromTo(
              moon,
              { rise: 0 },
              { rise: 1, duration: 2.75, ease: "power1.inOut" },
              4.2,
            )
            .fromTo(
              leftCol,
              { opacity: 0, x: -58, rotateY: 12 },
              { opacity: 1, x: 0, rotateY: 0, duration: 1.15, ease: "power3.out" },
              4.45,
            )
            .fromTo(
              rightCol,
              { opacity: 0, x: 58, rotateY: -12 },
              { opacity: 1, x: 0, rotateY: 0, duration: 1.15, ease: "power3.out" },
              4.7,
            )
            .fromTo(
              caps,
              { opacity: 0, y: 26 },
              { opacity: 1, y: 0, duration: 0.95, ease: "power2.out" },
              4.9,
            );

          // ── BEAT 4 (8.0 → 10.0): Exact `theseif.com` cinematic lift-out + 3D Moon recedes into space ──
          tl.fromTo(
            [halfA, halfB],
            { y: 0, opacity: 1 },
            {
              y: lift,
              opacity: 0,
              duration: 1.35,
              stagger: 0.08,
              ease: "power2.in",
              immediateRender: false,
            },
            8.0,
          )
            .fromTo(
              [leftCol, rightCol, caps],
              { y: 0, opacity: 1 },
              {
                y: lift,
                opacity: 0,
                duration: 1.2,
                stagger: 0.06,
                ease: "power2.in",
                immediateRender: false,
              },
              8.0,
            )
            .fromTo(
              kicker,
              { opacity: 1 },
              { opacity: 0, duration: 0.85, immediateRender: false },
              8.0,
            )
            .fromTo(
              slit,
              { y: 0, opacity: 1 },
              { y: lift, opacity: 0, duration: 1.55, ease: "power2.in", immediateRender: false },
              8.2,
            )
            .fromTo(
              moon,
              { exit: 0 },
              { exit: 1, duration: 2.0, ease: "power1.in", immediateRender: false },
              8.0,
            )
            .fromTo(
              moonWrap,
              { opacity: 1 },
              { opacity: 0, duration: 1.2, immediateRender: false },
              8.8,
            )
            .fromTo(nextCue, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.85 }, 8.6);

          // Top hairline scrub indicator across full 10-unit sequence
          tl.fromTo(progressBar, { scaleX: 0 }, { scaleX: 1, duration: 10, ease: "none" }, 0);

          return () => {
            delete el.dataset.moonRise;
            delete el.dataset.moonExit;
          };
        },
      );

      // Compact / Mobile & Reduced-Motion: show exact 3D Moon immediately at full rise + scrubbed reveals
      mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
        moonStateRef.current = { rise: 1, exit: 0 };
        moonHandleRef.current?.setState(moonStateRef.current);
      });

      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const q = gsap.utils.selector(pinEl);
          gsap
            .timeline({
              scrollTrigger: {
                trigger: pinEl,
                start: "top 82%",
                end: "bottom 78%",
                scrub: 0.5,
              },
            })
            .fromTo(
              q("[data-line-inner]"),
              { yPercent: 112 },
              { yPercent: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" },
              0,
            )
            .fromTo(
              q("[data-slit]"),
              { clipPath: "inset(0% 45% 0% 45%)", opacity: 0.2 },
              { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.75, ease: "power2.inOut" },
              0.25,
            )
            .fromTo(
              q("[data-left-col], [data-right-col], [data-caps]"),
              { y: 36, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.16, duration: 0.65, ease: "power2.out" },
              0.55,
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
        {/* Top scrub progress hairline (desktop pinned sequence) */}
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

        {/* Pure atmospheric crimson wash (zero dots — dots live exclusively in Hero) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(54% 48% at 50% 50%, rgba(225,13,13,0.11) 0%, rgba(122,6,6,0.04) 48%, transparent 74%)",
          }}
        />

        {/* ── TOP ROW: Eyebrow + Masked Giant Top-Left Statement ── */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] pt-4 lg:pt-10">
          <div data-kicker className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-red shadow-[0_0_12px_rgba(225,13,13,0.9)]" />
            <span className="mono text-[0.68rem] uppercase tracking-[0.22em] text-[#8B8B93]">
              02 — The point
            </span>
          </div>

          <div data-top-head className="mt-3 will-change-transform lg:mt-4">
            <h2 className="font-display text-[clamp(2.4rem,6.8vw,6.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] text-[#F4F4F6] motion-reduce:lg:text-[clamp(2rem,3.4vw,3.1rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-line-inner className="block will-change-transform">
                  We engineer
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-line-inner className="block will-change-transform">
                  the <span className="slant text-red">whole stack</span>
                </span>
              </span>
            </h2>
          </div>
        </div>

        {/* ── CENTER STAGE: Live Stack Left + Exact `theseif.com` 3D Moon & Phantom Mark Center + Live Blueprint Right ── */}
        <div className="relative z-20 mx-auto my-10 grid w-full max-w-[1440px] items-center gap-8 [perspective:1200px] lg:pointer-events-none lg:absolute lg:inset-0 lg:my-0 lg:grid-cols-12 lg:px-14">
          {/* Left Flank — 01 The System */}
          <div
            data-left-col
            className="pointer-events-auto will-change-transform lg:col-span-4 lg:mt-14"
          >
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-red" />
              <span className="font-display text-xl font-extrabold tracking-[-0.04em] text-[#F4F4F6]">
                01
              </span>
              <span className="mono text-[0.64rem] uppercase tracking-[0.22em] text-[#a8a8b2]">
                The System · {active.label}
              </span>
            </div>

            <div ref={stackCardRef}>
              <h3 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-[1.7rem]">
                Real Full-Stack Depth
              </h3>
              <p className="mt-2 max-w-sm text-[0.9rem] leading-relaxed text-[#a8a8b2]">
                {active.summary}
              </p>

              {/* 3-Layer Live Engineering Stack */}
              <div className="mt-4 max-w-sm space-y-2">
                {active.layers.map((layer, i) => (
                  <div
                    key={`${active.id}-${layer.role}`}
                    className="flex flex-col gap-1 rounded-[var(--r-sm)] border border-white/10 bg-white/[0.03] px-3.5 py-2.5 backdrop-blur-sm transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="mono text-[0.58rem] text-[#F4F4F6]/65">0{i + 1}</span>
                      <span className="text-[0.8rem] font-semibold text-[#F4F4F6]">
                        {layer.role}
                      </span>
                    </div>
                    <span className="mono text-[0.62rem] tracking-[0.04em] text-[#a8a8b2] sm:text-right">
                      {layer.tech}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Centerpiece — Full-Bleed `theseif.com` 3D Moon behind Shutter-Revealed 8-Layer Phantom Mark */}
          <div className="relative flex min-h-[21rem] items-center justify-center lg:col-span-4 lg:min-h-[30rem]">
            {/* Unclipped full-square 3D Moon host so vertical `rise` & `exit` camera dolly never clip */}
            <div
              data-moon-wrap
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[clamp(24rem,46vw,40rem)] -translate-x-1/2 -translate-y-1/2 will-change-transform"
            >
              <BloodMoon3D
                moonStateRef={moonStateRef}
                handleRef={moonHandleRef}
                bootRef={moonBootRef}
                className="h-full w-full"
              />
            </div>

            {/* Vertical Shutter Slit revealing the 8-Layer Phantom Mark in front of the 3D Moon */}
            <div
              data-slit
              className="relative z-10 grid h-[clamp(18.5rem,30vw,24.5rem)] w-[clamp(18.5rem,30vw,24.5rem)] place-items-center will-change-transform"
            >
              <div
                data-mark-wrap
                className="flex h-[clamp(8rem,21vh,13.5rem)] w-[clamp(8rem,21vh,13.5rem)] items-center justify-center will-change-transform [perspective:900px]"
              >
                <div
                  data-gaze-tilt
                  className="h-full w-full will-change-transform [transform-style:preserve-3d]"
                >
                  <PhantomMark
                    className="h-full w-full drop-shadow-[0_0_32px_rgba(225,13,13,0.4)]"
                    label="Phantoms studio mark"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Flank — 02 Live Blueprint */}
          <div
            data-right-col
            className="pointer-events-auto will-change-transform lg:col-span-4 lg:mt-16 lg:pl-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-red" />
              <span className="font-display text-xl font-extrabold tracking-[-0.04em] text-[#F4F4F6]">
                02
              </span>
              <span className="mono text-[0.64rem] uppercase tracking-[0.22em] text-[#a8a8b2]">
                The Craft · Live Blueprint
              </span>
            </div>

            <div ref={codeCardRef}>
              <h3 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#F4F4F6] sm:text-[1.7rem]">
                Built, Not Decked
              </h3>

              {/* Tactile Real-Code / Hardware / AI Proof Card */}
              <div className="mt-3.5 overflow-hidden rounded-[var(--r)] border border-white/12 bg-[#0a0a0e]/90 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)] backdrop-blur-md">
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
        </div>

        {/* ── BOTTOM ROW: Interactive 7-Domain Selector + Masked Giant Bottom-Right Statement ── */}
        <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col gap-5 pb-1 lg:flex-row lg:items-end lg:justify-between">
          <div
            data-caps
            role="tablist"
            aria-label="Engineering disciplines"
            className="flex flex-wrap items-center gap-1.5 will-change-transform lg:flex-nowrap"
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

          <div
            data-bot-head
            className="text-left will-change-transform lg:text-right"
          >
            <div className="font-display text-[clamp(2.4rem,6.8vw,6.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] text-[#F4F4F6] motion-reduce:lg:text-[clamp(2rem,3.4vw,3.1rem)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-line-inner className="block will-change-transform">
                  so it feels
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-line-inner className="slant block text-red will-change-transform">
                  effortless.
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Beat 4 Finale Next Cue */}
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
