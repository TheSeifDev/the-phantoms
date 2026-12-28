import { HomeHero } from "@/components/home/HomeHero";
import { HomeName } from "@/components/home/HomeName";
import { HomePoint } from "@/components/home/HomePoint";
import { HomeTeam } from "@/components/home/HomeTeam";
import { Memories } from "@/components/sections/Memories";
import { CTA } from "@/components/sections/CTA";
import { memoryPhotos, teamGroupPhoto, teamPhotos } from "@/lib/media";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeName groupPhoto={teamGroupPhoto()} />
      <HomePoint />
      <HomeTeam photos={teamPhotos()} />
      <Memories index="04" photos={memoryPhotos().slice(0, 6)} />
      <CTA />
    </>
  );
}
