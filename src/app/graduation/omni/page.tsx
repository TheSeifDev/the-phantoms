import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { OmniShowcasePage } from "@/components/graduation/OmniShowcasePage";
import { getProject } from "@/data/projects";

export const metadata: Metadata = {
  title: "OMNI · Open-Source Sim2Real Biped Robot",
  description:
    "OMNI is Phantoms' open-source 25 cm desktop biped robot trained with reinforcement learning in MuJoCo and previewed in a live 3D browser digital twin.",
};

export default function OmniPage() {
  const project = getProject("omni");
  if (!project) return null;

  return (
    <>
      <OmniShowcasePage stack={project.stack} />
      <CTA />
    </>
  );
}
