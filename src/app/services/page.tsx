import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Software & web, mobile & desktop apps, AI systems, IoT hardware, security, and custom tools — designed and engineered by one team.",
};

export default function Page() {
  return (
    <>
      <PageHero
        index="P/02"
        label="Services"
        kanji="道"
        caption={["Five", "tracks"]}
        title={
          <>
            Build the <span className="slant text-red">next</span> system.
          </>
        }
        ar="برمجيات، ذكاء اصطناعي، هاردوير، وأمن أنظمة."
        meta={[
          ["Tracks", "Software · AI · IoT · Sec"],
          ["First week", "Architecture sprint"],
          ["Builds", "Weekly"],
          ["After launch", "We stay"],
        ]}
      >
        One multidisciplinary engineering studio for the moment a serious idea needs clean architecture, sharp interface craft, and dependable delivery from hardware to cloud.
      </PageHero>
      <ServicesPage />
      <CTA />
    </>
  );
}
