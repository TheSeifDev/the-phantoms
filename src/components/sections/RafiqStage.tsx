"use client";

import { useRef, useState } from "react";
import { Activity, Bell, HeartPulse, Mic, ShieldCheck, WifiOff } from "lucide-react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { RafiqFace } from "@/components/rafiq";
import { faceStates, type FaceStateId } from "@/lib/rafiq/content";

const panel = "border border-line-strong bg-surface text-fg";

/** The RAFIQ light-world demo used by the home teaser and the flagship page. */
export function RafiqStage() {
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<FaceStateId>("listening");
  const active = faceStates.find((item) => item.id === state) ?? faceStates[0];

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const cards = gsap.utils.toArray<HTMLElement>("[data-rafiq-float]");
    const tweens = cards.map((card, index) => gsap.to(card, {
      y: index % 2 ? 10 : -10,
      x: index % 2 ? -5 : 5,
      duration: 3.8 + index * 0.45,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    }));
    return () => tweens.forEach((tween) => tween.kill());
  }, { scope: root });

  return (
    <div ref={root} className="relative mx-auto min-h-[35rem] w-full max-w-[42rem] sm:min-h-[39rem]" aria-label="RAFIQ interactive product preview">
      <div data-rafiq-float className={`${panel} absolute left-0 top-[11%] z-20 w-[11.8rem] rounded-[var(--r)] p-3.5 sm:left-[2%]`}>
        <div className="flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted"><Mic size={12} className="text-red" /> {active.label}</div>
        <p className="ar mt-2 text-[0.9rem] font-semibold leading-relaxed text-fg">{state === "alert" ? "أنا طالب مساعدة." : state === "happy" ? "حبيت الكلام ده!" : "أنا هنا، سامعك."}</p>
      </div>

      <div data-rafiq-float className={`${panel} absolute right-0 top-[19%] z-20 flex w-[13.7rem] items-center gap-3 rounded-[var(--r)] p-3.5 sm:right-[1%]`}>
        <span className="grid size-10 shrink-0 place-items-center rounded-[var(--r-sm)] border border-line bg-bg text-red"><Bell size={17} /></span>
        <div><div className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted">Reminder</div><div className="ar mt-1 text-[0.78rem] font-bold text-fg">معاد الدوا · ٦:٠٠ م</div></div>
      </div>

      <div className="absolute inset-x-[10%] top-[4%] flex justify-between text-[0.58rem] font-bold uppercase tracking-[0.18em] text-muted">
        <span className="inline-flex items-center gap-2"><span className="status-dot" /> local companion</span>
        <span>01 / 06</span>
      </div>

      <RafiqFace state={state} className="absolute inset-[8%] z-10" label={`RAFIQ cloud companion — ${active.label.toLowerCase()}`} />

      <div data-rafiq-float className="absolute bottom-[15%] left-0 z-20 flex items-center gap-2 rounded-[var(--r-sm)] border border-line-strong bg-fg px-4 py-2.5 text-[0.65rem] font-bold text-bg sm:left-[2%]"><WifiOff size={13} className="text-red" /> Offline mode · on</div>

      <div data-rafiq-float className={`${panel} absolute bottom-[8%] right-0 z-20 w-[13.4rem] rounded-[var(--r)] p-3.5 sm:right-[1%]`}>
        <div className="flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted"><Activity size={12} /> Care circle</div>
        <div className="mt-2 flex items-center gap-2 text-[0.78rem] font-bold text-fg"><HeartPulse size={15} className="text-red" /> مريم updated Mama&apos;s care plan</div>
      </div>

      <div className="absolute inset-x-0 bottom-[-0.3rem] z-30 rounded-[var(--r)] border border-line-strong bg-surface p-2 sm:bottom-[-0.6rem] sm:p-2.5">
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5" role="tablist" aria-label="Preview RAFIQ face states">
          {faceStates.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={item.id === state} onClick={() => setState(item.id)} className={`shrink-0 rounded-[var(--r-sm)] px-3 py-2 text-[0.58rem] font-bold uppercase tracking-[0.12em] transition ${item.id === state ? "bg-red text-white" : "text-muted hover:bg-bg hover:text-fg"}`}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-2 px-2 text-[0.66rem] text-muted"><ShieldCheck size={13} className="text-red" /> {active.body}</div>
      </div>
    </div>
  );
}
