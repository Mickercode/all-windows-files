import type { Metadata } from "next";
import { WorkHero } from "@/components/sections/work/WorkHero";
import { WorkBrowser } from "@/components/sections/work/WorkBrowser";
import { getAllProjects } from "@/lib/payload";

export const metadata: Metadata = {
  title: "Work — Handel Cores",
  description:
    "Selected case studies from Handel Cores. Every project started with a real problem. Every one ends with a system that runs.",
};

// Cache the project list for 5 minutes. Repeat visits skip the Payload call.
export const revalidate = 300;

export default async function WorkPage() {
  const projects = await getAllProjects();

  return (
    <>
      <WorkHero />
      <WorkBrowser projects={projects} />
    </>
  );
}
