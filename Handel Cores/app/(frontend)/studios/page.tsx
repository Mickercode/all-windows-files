import type { Metadata } from "next";
import { StudiosHero } from "@/components/sections/studios/Hero";
import { Situation } from "@/components/sections/studios/Situation";
import { WhatWeBuild } from "@/components/sections/studios/WhatWeBuild";
import { HowWeWork } from "@/components/sections/studios/HowWeWork";
import { StudiosIntake } from "@/components/sections/studios/Intake";

export const metadata: Metadata = {
  title: "Core Studios — Handel Cores",
  description:
    "Core Studios builds the software that runs your operations. Bookings, payments, dashboards, and the systems your team uses every day.",
};

export default function StudiosPage() {
  return (
    <>
      <StudiosHero />
      <Situation />
      <WhatWeBuild />
      <HowWeWork />
      <StudiosIntake />
    </>
  );
}
