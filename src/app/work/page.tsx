import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { WorkPage } from "@/components/pages/WorkPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore real systems built by Phantoms across web, mobile & desktop apps, AI, hardware, and SaaS platforms.",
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
        meta={[
          ["Projects", "06"],
          ["Graduation", "02"],
          ["Live / prod", "04"],
          ["Tracks", "06"],
        ]}
      >
        A clear look at the software, AI, and hardware systems behind the pitch — their challenge, approach, status and the details that actually shipped.
      </PageHero>
      <WorkPage />
      <CTA />
    </>
  );
}
