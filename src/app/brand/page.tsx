import type { Metadata } from "next";
import { BrandPage } from "@/components/pages/BrandPage";

export const metadata: Metadata = {
  title: "Brand Identity & Layered Mark",
  description:
    "Phantoms brand identity system: Phantom Red, Deep Red, Ink, Bone, Ash, sharp geometry, and the rebuilt 8-layer SVG mark beside the original PNG.",
};

export default function BrandRoute() {
  return <BrandPage />;
}
