import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { AboutPage } from "@/components/pages/AboutPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Phantoms — a product team from Alexandria building websites, apps and SaaS people trust.",
};

export default function Page() {
  return (
    <>
      <PageHero
        index="P/03"
        label="About Phantoms"
        art="maple"
        kanji="影"
        caption={["Built in", "the shadows"]}
        title={
          <>
            Built in the <span className="slant text-red">shadows.</span> Felt everywhere.
          </>
        }
        ar="بنشتغل بهدوء، وبنطلع حاجة تفرق."
      >
        We are a 35-person product team from Alexandria. We design, engineer and launch digital products with the same people in the room from first question to final release.
      </PageHero>
      <AboutPage />
      <CTA />
    </>
  );
}
