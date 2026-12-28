"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Activity, CheckCircle2, Play, RefreshCw, ShieldAlert, Zap } from "lucide-react";

type ScenarioId = "orders" | "telemetry" | "deploy";
type RegionId = "alexandria" | "frankfurt" | "spike";

type StageBar = {
  label: string;
  ms: number;
  note: string;
};

type RunResult = {
  id: string;
  method: string;
  path: string;
  status: number;
  statusText: string;
  totalMs: number;
  cacheState: "HIT" | "MISS" | "BYPASS";
  region: string;
  recovered?: boolean;
  stages: StageBar[];
  payload: Record<string, unknown>;
};

const SCENARIOS: {
  id: ScenarioId;
  method: "POST" | "GET";
  path: string;
  title: string;
  summary: string;
}[] = [
  {
    id: "orders",
    method: "POST",
    path: "/v1/orders",
    title: "Transactional Checkout",
    summary: "Schema validation, idempotent Postgres write, and signed webhook dispatch.",
  },
  {
    id: "telemetry",
    method: "GET",
    path: "/v1/fleet/telemetry",
    title: "Edge-Cached Query",
    summary: "Sub-25ms edge cache read with stale-while-revalidate fallback to origin.",
  },
  {
    id: "deploy",
    method: "POST",
    path: "/v1/deploy/release",
    title: "Zero-Downtime Rollout",
    summary: "Migration safety check, canary health probe, and atomic traffic shift.",
  },
];

const REGIONS: { id: RegionId; label: string; basePing: number }[] = [
  { id: "alexandria", label: "Alexandria Edge", basePing: 8 },
  { id: "frankfurt", label: "Frankfurt EU", basePing: 24 },
  { id: "spike", label: "Origin Spike (Failover)", basePing: 14 },
];

function computeResult(
  scenarioId: ScenarioId,
  regionId: RegionId,
  cacheEnabled: boolean,
  seq: number,
): RunResult {
  const sc = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const reg = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const jitter = (seq * 7) % 6;

  if (scenarioId === "telemetry" && cacheEnabled && regionId !== "spike") {
    const tls = reg.basePing + jitter;
    const cache = 4 + (seq % 3);
    const total = tls + cache;
    return {
      id: `req_${String(1040 + seq)}`,
      method: sc.method,
      path: sc.path,
      status: 200,
      statusText: "OK",
      totalMs: total,
      cacheState: "HIT",
      region: reg.label,
      stages: [
        { label: "TLS + Auth", ms: tls, note: "JWT verified at edge" },
        { label: "Edge Cache", ms: cache, note: "HIT · fresh TTL 42s" },
      ],
      payload: {
        ok: true,
        nodesOnline: 48,
        avgTempC: 34.2,
        cache: "HIT",
        edgePop: regionId === "alexandria" ? "eg-aly-01" : "de-fra-02",
      },
    };
  }

  if (regionId === "spike") {
    const tls = reg.basePing + 4;
    const retry = 38 + jitter;
    const fallback = 19 + (seq % 4);
    const total = tls + retry + fallback;
    return {
      id: `req_${String(1040 + seq)}`,
      method: sc.method,
      path: sc.path,
      status: 200,
      statusText: "OK (Failover)",
      totalMs: total,
      cacheState: cacheEnabled ? "HIT" : "MISS",
      region: "Replica · Auto-Recovered",
      recovered: true,
      stages: [
        { label: "TLS + Auth", ms: tls, note: "Edge token valid" },
        { label: "Circuit Breaker", ms: retry, note: "Primary timed out → rerouted" },
        { label: "Standby Replica", ms: fallback, note: "Served with zero dropped requests" },
      ],
      payload: {
        ok: true,
        endpoint: sc.path,
        failover: "standby-eu-02",
        droppedRequests: 0,
        circuitState: "HALF_OPEN_HEALTHY",
      },
    };
  }

  if (scenarioId === "orders") {
    const tls = reg.basePing + jitter;
    const zod = 5;
    const db = 32 + (seq % 9);
    const hook = 14 + (seq % 5);
    const total = tls + zod + db + hook;
    return {
      id: `req_${String(1040 + seq)}`,
      method: sc.method,
      path: sc.path,
      status: 201,
      statusText: "Created",
      totalMs: total,
      cacheState: "BYPASS",
      region: reg.label,
      stages: [
        { label: "TLS + Auth", ms: tls, note: "Signed session + rate-limit ok" },
        { label: "Zod Schema", ms: zod, note: "Strict payload validated" },
        { label: "Postgres TX", ms: db, note: "Idempotent insert committed" },
        { label: "Event Queue", ms: hook, note: "Webhook job enqueued" },
      ],
      payload: {
        ok: true,
        orderId: `ord_${8900 + seq}`,
        idempotencyKey: `idem_${seq}a9c`,
        committed: true,
        webhookQueued: true,
      },
    };
  }

  if (scenarioId === "deploy") {
    const tls = reg.basePing + 3;
    const schema = 22 + jitter;
    const canary = 41 + (seq % 8);
    const promote = 12;
    const total = tls + schema + canary + promote;
    return {
      id: `req_${String(1040 + seq)}`,
      method: sc.method,
      path: sc.path,
      status: 200,
      statusText: "Promoted",
      totalMs: total,
      cacheState: "BYPASS",
      region: reg.label,
      stages: [
        { label: "Signed Trigger", ms: tls, note: "Release hash verified" },
        { label: "Migration Guard", ms: schema, note: "Zero locking DDL detected" },
        { label: "Canary 10%", ms: canary, note: "0% 5xx · p95 within budget" },
        { label: "Traffic Flip", ms: promote, note: "100% live · rollback ready" },
      ],
      payload: {
        ok: true,
        release: `v2.14.${seq}`,
        downtimeMs: 0,
        canaryErrorRate: "0.00%",
        rollbackSnapshot: "ready",
      },
    };
  }

  // Telemetry cache MISS
  const tls = reg.basePing + jitter;
  const cache = 6;
  const origin = 58 + (seq % 11);
  const total = tls + cache + origin;
  return {
    id: `req_${String(1040 + seq)}`,
    method: sc.method,
    path: sc.path,
    status: 200,
    statusText: "OK",
    totalMs: total,
    cacheState: "MISS",
    region: reg.label,
    stages: [
      { label: "TLS + Auth", ms: tls, note: "JWT verified" },
      { label: "Edge Cache", ms: cache, note: "MISS · cache bypassed" },
      { label: "Origin Query", ms: origin, note: "Read replica aggregated 48 nodes" },
    ],
    payload: {
      ok: true,
      nodesOnline: 48,
      avgTempC: 34.2,
      cache: "MISS",
      originLatencyMs: origin,
    },
  };
}

export function SoftwareDemo() {
  const [scenario, setScenario] = useState<ScenarioId>("orders");
  const [region, setRegion] = useState<RegionId>("alexandria");
  const [cacheOn, setCacheOn] = useState(true);
  const [running, setRunning] = useState(false);
  const seqRef = useRef(1);
  const timerRef = useRef<number | null>(null);
  const [result, setResult] = useState<RunResult>(() =>
    computeResult("orders", "alexandria", true, 1),
  );
  const [history, setHistory] = useState<RunResult[]>(() => [
    computeResult("orders", "alexandria", true, 1),
  ]);

  const execute = useCallback(
    (sc: ScenarioId, reg: RegionId, cache: boolean) => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setRunning(true);
      seqRef.current += 1;
      const next = computeResult(sc, reg, cache, seqRef.current);
      timerRef.current = window.setTimeout(() => {
        setResult(next);
        setHistory((prev) => [next, ...prev].slice(0, 4));
        setRunning(false);
      }, 220);
    },
    [],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const maxStageMs = Math.max(...result.stages.map((s) => s.ms), 1);

  return (
    <div className="card overflow-hidden p-5 sm:p-8">
      {/* Demo top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div className="flex items-center gap-3">
          <span className="status-dot pulse-dot" />
          <span className="mono text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-fg">
            Live Architecture Sandbox
          </span>
          <span className="mono hidden text-[0.62rem] uppercase tracking-[0.14em] text-muted sm:inline">
            · Interactive Request Trace
          </span>
        </div>

        <button
          type="button"
          onClick={() => execute(scenario, region, cacheOn)}
          disabled={running}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-red px-5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-reddeep disabled:opacity-60"
        >
          {running ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}
          {running ? "Running..." : "Send request"}
        </button>
      </div>

      {/* Controls row: Scenario + Region + Edge Cache */}
      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
            1. Pick an endpoint scenario
          </div>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
            {SCENARIOS.map((sc) => {
              const active = sc.id === scenario;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setScenario(sc.id);
                    execute(sc.id, region, cacheOn);
                  }}
                  aria-pressed={active}
                  className={`rounded-[var(--r)] border p-3.5 text-left transition-colors ${
                    active
                      ? "border-red bg-red/10 text-fg"
                      : "border-line bg-bg/60 text-muted hover:border-line-strong hover:text-fg"
                  }`}
                >
                  <div className="mono flex items-center gap-1.5 text-[0.58rem] font-bold uppercase tracking-[0.14em]">
                    <span
                      className={
                        active
                          ? "rounded-full bg-red px-1.5 py-0.5 text-[#F4F4F6]"
                          : "text-muted"
                      }
                    >
                      {sc.method}
                    </span>
                    <span className="truncate text-fg/80">{sc.path}</span>
                  </div>
                  <div className="mt-1.5 text-xs font-bold text-fg">{sc.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div>
            <div className="mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
              2. Edge region &amp; fault test
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {REGIONS.map((reg) => {
                const active = reg.id === region;
                return (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() => {
                      setRegion(reg.id);
                      execute(scenario, reg.id, cacheOn);
                    }}
                    aria-pressed={active}
                    className={`mono rounded-full border px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      active
                        ? "border-fg bg-fg text-bg"
                        : "border-line bg-bg/60 text-muted hover:border-fg hover:text-fg"
                    }`}
                  >
                    {reg.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[var(--r-sm)] border border-line bg-bg/60 px-4 py-2.5">
            <div>
              <div className="text-xs font-bold text-fg">Edge Cache Layer</div>
              <div className="mono text-[0.58rem] text-muted">
                Applies to read endpoints like /fleet/telemetry
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={cacheOn}
              onClick={() => {
                const next = !cacheOn;
                setCacheOn(next);
                execute(scenario, region, next);
              }}
              className={`mono rounded-full px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] transition-colors ${
                cacheOn ? "bg-red text-white" : "border border-line bg-surface text-muted"
              }`}
            >
              {cacheOn ? "ON" : "OFF"}
            </button>
          </div>
        </div>
      </div>

      {/* Live trace output: Waterfall + JSON response */}
      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        {/* Stage-by-stage timing waterfall */}
        <div className="rounded-[var(--r)] border border-line bg-bg p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
            <div className="mono flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-fg">
              <Activity size={14} className="text-red" />
              <span>{result.method} {result.path}</span>
            </div>
            <div className="mono flex items-center gap-2 text-[0.62rem]">
              <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">
                CACHE: {result.cacheState}
              </span>
              <span className="rounded-full bg-fg px-2.5 py-0.5 font-bold text-bg">
                {result.totalMs}ms
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3.5">
            {result.stages.map((stage, i) => {
              const widthPct = Math.max(12, Math.round((stage.ms / maxStageMs) * 100));
              const isAlert = result.recovered && i === 1;
              return (
                <div key={`${result.id}-${stage.label}`}>
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-semibold text-fg">{stage.label}</span>
                    <span className="mono text-[0.65rem] text-muted">{stage.ms} ms</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isAlert ? "bg-red" : i === 0 ? "bg-fg" : "bg-fg/75"
                      }`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <div className="mono mt-1 text-[0.58rem] text-muted">{stage.note}</div>
                </div>
              );
            })}
          </div>

          {result.recovered && (
            <div className="mt-4 flex items-center gap-2 rounded-[var(--r-sm)] border border-red/40 bg-red/10 px-3.5 py-2 text-xs text-fg">
              <ShieldAlert size={15} className="shrink-0 text-red" />
              <span>Circuit breaker tripped on primary spike and failed over cleanly with zero dropped requests.</span>
            </div>
          )}
        </div>

        {/* Response JSON & recent requests */}
        <div className="flex flex-col justify-between rounded-[var(--r)] border border-line bg-bg p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3.5">
              <span className="mono inline-flex items-center gap-1.5 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-fg">
                <CheckCircle2 size={14} className="text-[#22c55e]" />
                HTTP {result.status} {result.statusText}
              </span>
              <span className="mono text-[0.6rem] text-muted">{result.region}</span>
            </div>

            <pre className="mono mt-3.5 overflow-x-auto rounded-[var(--r-sm)] border border-line bg-surface p-3.5 text-[0.68rem] leading-relaxed text-fg/90">
              {JSON.stringify(result.payload, null, 2)}
            </pre>
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <div className="mono flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.16em] text-muted">
              <Zap size={12} className="text-red" /> Recent traces
            </div>
            <div className="mt-2 space-y-1.5">
              {history.map((h) => (
                <div
                  key={h.id}
                  className="mono flex items-center justify-between text-[0.62rem] text-muted"
                >
                  <span className="truncate text-fg/80">
                    {h.method} {h.path}
                  </span>
                  <span className="shrink-0">
                    {h.status} · {h.totalMs}ms
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
