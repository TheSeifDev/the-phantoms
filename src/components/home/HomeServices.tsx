"use client";

import { ArrowUpRight } from "lucide-react";
import { TLink } from "@/components/layout/PageTransition";
import { SectionHead } from "@/components/kit";
import { SoftwareDemo } from "@/components/demos/SoftwareDemo";

const UPCOMING_SERVICES = [
  { code: "02", name: "AI Systems", note: "Local & cloud inference, RAG, vision" },
  { code: "03", name: "IoT & Hardware", note: "Firmware, PCB prototypes, sensor telemetry" },
  { code: "04", name: "Security", note: "AppSec audits, auth hardening, zero-trust" },
  { code: "05", name: "3D & Interactive", note: "Real-time WebGL, product configurators" },
];

export function HomeServices() {
  return (
    <section id="services" data-section="Services" className="relative sec-pad">
      <div className="wrap">
        <SectionHead
          index="01"
          label="Services — Live Demo 01"
          title={
            <>
              Systems you can <span className="slant text-red">test</span> right here.
            </>
          }
          aside={
            <div className="space-y-4">
              <p>
                We build full-stack software, AI pipelines, embedded hardware, security architectures,
                and real-time 3D. Try our first interactive demo below — live Software &amp; Edge API
                engineering.
              </p>
              <TLink href="/services" className="btn btn-light">
                <span>All services</span>
                <span className="btn-icon">
                  <ArrowUpRight size={16} />
                </span>
              </TLink>
            </div>
          }
        />

        {/* Active Demo 01 — Software */}
        <div className="mt-12 sm:mt-16">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                01 / 05 · Interactive Demo
              </span>
              <h3 className="font-display mt-1 text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
                Software Engineering
              </h3>
            </div>
            <span className="mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
              Web · SaaS · APIs · Cloud &amp; Edge
            </span>
          </div>

          <SoftwareDemo />
        </div>

        {/* Clean compact preview strip of the next 4 demos coming in Stage 3 */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {UPCOMING_SERVICES.map((svc) => (
            <div
              key={svc.code}
              className="card flex flex-col justify-between gap-3 p-5 opacity-80"
            >
              <div className="flex items-center justify-between">
                <span className="mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                  {svc.code} / 05
                </span>
                <span className="mono rounded-full border border-line px-2.5 py-0.5 text-[0.55rem] uppercase tracking-[0.14em] text-muted">
                  Stage 3 Demo
                </span>
              </div>
              <div>
                <div className="font-display text-lg font-extrabold tracking-[-0.03em] text-fg">
                  {svc.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{svc.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
