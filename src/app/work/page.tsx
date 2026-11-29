import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { WorkPage } from "@/components/pages/WorkPage";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Work archive",
  description: "An editorial archive of products, platforms and experiments shipped by Phantoms.",
};

export default function Page() {
  return (
    <>
      <PageHero
        index="P/01"
        label="The archive / 06"
        kanji="記録"
        caption={["Shipped", "work"]}
        title={
          <>
            Selected <span className="slant text-red">work.</span>
          </>
        }
        ar="شغلنا بيتكلم."
      >
        A filterable record of useful products — from operational tools and learning platforms to the two flagship systems we are building in-house.
      </PageHero>
      <WorkPage />
      <CTA />
    </>
  );
}
