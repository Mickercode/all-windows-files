import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/home/Problem";
import { TwoWays } from "@/components/sections/home/TwoWays";
import { WhyAndCTA } from "@/components/sections/home/WhyAndCTA";

// Selected Work / featured projects render from Payload CMS once wired.
// Keep this page free of hardcoded project content until then.

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <TwoWays />
      <WhyAndCTA />
    </>
  );
}
