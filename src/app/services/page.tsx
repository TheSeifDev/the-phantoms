import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description: "Web, mobile apps and SaaS — designed, engineered and launched by one team.",
};

export default function Page() {
  return (
    <>
      <PageHero
        index="P/02"
        label="Services"
        kanji="道"
        caption={["Three", "lanes"]}
        title={
          <>
            Build the <span className="slant text-red">next</span> thing.
          </>
        }
        ar="مواقع، تطبيقات، وأنظمة SaaS."
        meta={[
          ["Lanes", "Web · Apps · SaaS"],
          ["First week", "Design sprint"],
          ["Builds", "Weekly"],
          ["After launch", "We stay"],
        ]}
      >
        A focused product team for the moment when a good idea needs a sharp shape, a dependable build and a way to move into the world.
      </PageHero>
      <ServicesPage />
      <CTA />
    </>
  );
}
