import type { Metadata } from "next";
import { GraduationPage } from "@/components/pages/GraduationPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Graduation Projects · RAFIQ & OMNI",
  description:
    "RAFIQ (local-first Arabic AI companion at rafiq.theseif.com) and OMNI (open-source sim2real desktop biped robot) — two flagship graduation engineering builds by Phantoms.",
};

export default function Page() {
  return (
    <>
      <GraduationPage />
      <CTA />
    </>
  );
}
