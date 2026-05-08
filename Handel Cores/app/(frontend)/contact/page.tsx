import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/Hero";
import { Pathways } from "@/components/sections/contact/Pathways";
import { Direct } from "@/components/sections/contact/Direct";

export const metadata: Metadata = {
  title: "Contact — Handel Cores",
  description:
    "Get in touch with Handel Cores. Not a sales call, a real conversation about whether we're the right fit.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Pathways />
      <Direct />
    </>
  );
}
