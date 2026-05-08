import type { Metadata } from "next";
import { LabsHero } from "@/components/sections/labs/Hero";
import { LabsProblem } from "@/components/sections/labs/Problem";
import { LabsHowWeWork } from "@/components/sections/labs/HowWeWork";
import { LabsWhoWeBuildFor } from "@/components/sections/labs/WhoWeBuildFor";

// Products section is CMS-managed via Payload and lives between How We Work
// and Who We Build For when wired. Keep this page free of hardcoded product
// content until then.

export const metadata: Metadata = {
  title: "Core Labs — Handel Cores",
  description:
    "Core Labs builds digital products from first question to live users. Research, strategy, design, build, ship, manage.",
};

export default function LabsPage() {
  return (
    <>
      <LabsHero />
      <LabsProblem />
      <LabsHowWeWork />
      <LabsWhoWeBuildFor />
    </>
  );
}
