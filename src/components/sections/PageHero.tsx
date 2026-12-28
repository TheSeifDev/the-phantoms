import type { ReactNode } from "react";
import { Orbit } from "@/components/kit";

/**
 * Compact, high-craft studio page header.
 * Brings real page content immediately above the fold — zero decorative clutter.
 */
export function PageHero({
  label,
  title,
  ar,
  children,
  index,
}: {
  label: string;
  title: ReactNode;
  ar?: string;
  children?: ReactNode;
  index?: string;
  kanji?: string;
  caption?: string[];
  meta?: [string, string][];
  mark?: ReactNode;
}) {
  return (
    <header className="relative border-b border-line bg-bg pb-7 pt-28 sm:pb-9 sm:pt-32">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              {index && <span className="mono text-[0.64rem] text-muted">{index}</span>}
              <span className="label">{label}</span>
            </div>
            <h1 className="font-display tight mt-3.5 text-[clamp(2.35rem,5.2vw,4.35rem)] font-extrabold tracking-[-0.045em]">
              {title}
            </h1>
          </div>

          {(ar || children) && (
            <div className="lg:col-span-5 lg:pb-1">
              {ar && (
                <p className="ar text-[clamp(1rem,1.5vw,1.25rem)] font-semibold text-fg/85">
                  {ar}
                </p>
              )}
              {children && (
                <div className={`max-w-xl text-sm leading-relaxed text-muted sm:text-[0.94rem] ${ar ? "mt-2" : ""}`}>
                  {children}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/** keep Orbit export for any consumers */
export { Orbit as HeroOrbit };
