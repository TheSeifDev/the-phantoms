import { preload } from "react-dom";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeName } from "@/components/home/HomeName";
import { HomeFlagships } from "@/components/home/HomeFlagships";
import { HomeCapabilities } from "@/components/home/HomeCapabilities";
import { HomeWork } from "@/components/home/HomeWork";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeTeam } from "@/components/home/HomeTeam";
import { Memories } from "@/components/sections/Memories";
import { CTA } from "@/components/sections/CTA";
import { memoryPhotos, teamPhotos } from "@/lib/media";

export default function Home() {
  preload("/art/hero-light.webp", {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: "/art/hero-light-sm.webp 1200w, /art/hero-light.webp 2400w",
    imageSizes: "100vw",
  });
  return (
    <>
      <HomeHero />
      <HomeName />
      <HomeFlagships />
      <HomeCapabilities />
      <HomeWork />
      <HomeProcess />
      <HomeTeam photos={teamPhotos()} />
      <Memories index="07" photos={memoryPhotos().slice(0, 6)} />
      <CTA />
    </>
  );
}
