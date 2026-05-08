import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/Hero";
import { WhyWeExist } from "@/components/sections/about/WhyWeExist";
import { TheName } from "@/components/sections/about/TheName";
import { TwoArms } from "@/components/sections/about/TwoArms";
import { HumansOfCores } from "@/components/sections/about/HumansOfCores";
import { Values } from "@/components/sections/about/Values";
import { getTeamMembers } from "@/lib/payload";

export const metadata: Metadata = {
  title: "About — Handel Cores",
  description:
    "Handel Cores builds software that runs businesses. Two arms, one standard. Built in Lagos, Nigeria.",
};

export const revalidate = 300;

export default async function AboutPage() {
  const team = await getTeamMembers();

  return (
    <>
      <AboutHero />
      <WhyWeExist />
      <TheName />
      <TwoArms />
      <HumansOfCores team={team} />
      <Values />
    </>
  );
}
