import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FlagshipPage } from "@/components/pages/FlagshipPage";
import { CTA } from "@/components/sections/CTA";
export const metadata: Metadata = {
  title: "Flagship products",
  description: "RAFIQ and OMNI — the two products Phantoms builds in-house: a local-first Arabic AI companion and a swarm robotics platform.",
};
export default function Page() {
  return (
    <>
      <PageHero
        index="P/05"
        label="Flagship products / 02"
        kanji="旗艦"
        caption={["Our own", "products"]}
        art="mountains"
        meta={[
          ["Products", "2"],
          ["Live", "RAFIQ"],
          ["In dev", "OMNI"],
          ["Since", "2025"],
        ]}
        title={
          <>
            Two products.
            <br />
            <span className="slant text-red">One</span> standard.
          </>
        }
        ar="منتجاتنا إحنا."
      >
        RAFIQ and OMNI are the products we fund, design and ship ourselves — the place we learn the hard parts first, so client work starts further ahead.
      </PageHero>
      <FlagshipPage />
      <CTA />
    </>
  );
}
