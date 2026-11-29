import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { WorkPage } from "@/components/pages/WorkPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Selected work",
  description: "Explore real products built by Phantoms: the challenge, approach, stack and product details behind each project.",
};

export default function Page() {
  return (
    <>
      <PageHero
        index="P/01"
        label="Project archive / 06"
        kanji="記録"
        caption={["Built for", "real work"]}
        title={
          <>
            Work, made <span className="slant text-red">useful.</span>
          </>
        }
        ar="مشاريع بتحل مشاكل حقيقية."
        meta={[["Projects", "06"], ["In-house", "02"], ["Live / prod", "04"], ["Disciplines", "03"]]}
      >
        A clear look at the products behind the pitch — their challenge, approach, status and the details that actually shipped. Find a close match for your brief, then explore the full case.
      </PageHero>
      <WorkPage />
      <CTA />
    </>
  );
}
