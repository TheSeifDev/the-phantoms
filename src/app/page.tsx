import { HomeHero } from "@/components/home/HomeHero";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeName } from "@/components/home/HomeName";
import { HomeTeam } from "@/components/home/HomeTeam";
import { Memories } from "@/components/sections/Memories";
import { CTA } from "@/components/sections/CTA";
import { memoryPhotos, teamPhotos } from "@/lib/media";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeServices />
      <HomeName />
      <HomeTeam photos={teamPhotos()} />
      <Memories index="04" photos={memoryPhotos().slice(0, 6)} />
      <CTA />
    </>
  );
}
