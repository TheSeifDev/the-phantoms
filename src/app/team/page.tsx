import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { TeamPage } from "@/components/pages/TeamPage";
import { CTA } from "@/components/sections/CTA";
import { memoryPhotos, teamPhotos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the 35 engineers, designers and researchers behind Phantoms.",
};

export default function Page() {
  return (
    <>
      <PageHero
        index="P/04"
        label="Team / 35"
        kanji="仲間"
        caption={["Quiet", "Builders"]}
        title={
          <>
            The people <span className="slant text-red">behind</span> the standard.
          </>
        }
        ar="ناس بتبني بجد."
        meta={[
          ["Members", "35"],
          ["Squads", "06"],
          ["Founded", "2025"],
          ["Based", "Alexandria"],
        ]}
      >
        Six focused tracks, one founder, and 35 people who turn difficult product questions into things that ship.
      </PageHero>
      <TeamPage photos={teamPhotos()} memories={memoryPhotos()} />
      <CTA />
    </>
  );
}
