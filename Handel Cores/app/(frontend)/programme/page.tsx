import type { Metadata } from "next";
import { ProgrammeHero } from "@/components/sections/programme/Hero";
import { WhatMakesThisDifferent } from "@/components/sections/programme/WhatMakesThisDifferent";
import { WhatYouGet } from "@/components/sections/programme/WhatYouGet";
import { WhoWeWant } from "@/components/sections/programme/WhoWeWant";
import { ProgrammeStructure } from "@/components/sections/programme/Structure";
import { OpenRoles } from "@/components/sections/programme/OpenRoles";
import { Apply } from "@/components/sections/programme/Apply";
import { getOpenRoles } from "@/lib/payload";

// The Products section (per spec) is CMS-managed via Payload and lives
// between WhatMakesThisDifferent and WhatYouGet when wired. Same products
// collection as Labs, with intern-specific fields. Skipping until CMS lands.

export const metadata: Metadata = {
  title: "Core Labs Internship Programme — Handel Cores",
  description:
    "Three-month cohorts placing AI-native individuals on live products with real users. Stop learning about building. Start building.",
};

export const revalidate = 300;

export default async function ProgrammePage() {
  const roles = await getOpenRoles();

  return (
    <>
      <ProgrammeHero />
      <WhatMakesThisDifferent />
      <WhatYouGet />
      <WhoWeWant />
      <ProgrammeStructure />
      <OpenRoles roles={roles} />
      <Apply roles={roles} />
    </>
  );
}
