import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { GraduationPage } from "@/components/pages/GraduationPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Graduation Projects",
  description:
    "RAFIQ and OMNI — the two graduation-grade engineering projects built by Phantoms: a local-first Arabic AI companion and a swarm robotics platform.",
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
          ["Projects", "02"],
          ["Live", "RAFIQ"],
          ["In dev", "OMNI"],
          ["Since", "2025"],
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
        RAFIQ and OMNI are the full-stack AI and hardware graduation systems we design, engineer and ship ourselves — where we prove the hardest problems first.
      </PageHero>
      <GraduationPage />
      <CTA />
    </>
  );
}
