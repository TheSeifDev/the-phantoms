import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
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
      <PageHero
        index="P/03"
        label="Graduation projects / 02"
        kanji="旗艦"
        caption={["Built from", "the ground up"]}
        meta={[
          ["Projects", "02 Flagships"],
          ["Live", "rafiq.theseif.com"],
          ["In Dev", "OMNI Biped"],
          ["Mode", "Live Views"],
        ]}
        title={
          <>
            Two builds.
            <br />
            <span className="slant text-red">One</span> standard.
          </>
        }
        ar="مشاريع تخرج بمستوى إنتاج حقيقي."
      >
        Explore both graduation builds live right here — an imported production view of <strong>RAFIQ</strong> (local-first Arabic AI companion) and an interactive 3D sim2real lab for <strong>OMNI</strong> (open-source RL biped robot).
      </PageHero>
      <GraduationPage />
      <CTA />
    </>
  );
}
