import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { AboutPage } from "@/components/pages/AboutPage";
import { CTA } from "@/components/sections/CTA";
import { memoryPhotos, teamGroupPhoto, teamPhotos } from "@/lib/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Phantoms — a 35-person engineering studio from Alexandria building software, AI, hardware, web & mobile apps, systems, security, and custom tools.",
};

export default function Page() {
  const photos = teamPhotos();
  const groupPhoto = teamGroupPhoto();
  const memories = memoryPhotos();

  return (
    <>
      <PageHero
        index="P/04"
        label="About Phantoms"
        kanji="影"
        caption={["Built in", "the shadows"]}
        meta={[
          ["Members", "35"],
          ["Tracks", "06"],
          ["Base", "Alexandria"],
          ["Founded", "2025"],
        ]}
        title={
          <>
            Built in the <span className="slant text-red">shadows.</span> Felt everywhere.
          </>
        }
        ar="من خلف الشاشة إلى أرض الواقع."
      >
        We are a 35-person multidisciplinary engineering studio from Alexandria — building software, hardware, AI, web &amp; mobile apps, hardened systems, and bespoke tools with the same engineers from first question to production.
      </PageHero>
      <AboutPage photos={photos} groupPhoto={groupPhoto} memories={memories} />
      <CTA />
    </>
  );
}
