import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function WhoWeWant() {
  return (
    <Section bg="black" py="md" containerClassName="max-w-2xl text-center">
      <Eyebrow text="Who We Want" className="mx-auto" />
      <h2 className="text-h2 text-white">You are self-directed.</h2>
      <p className="mt-6 text-large text-white/50">
        You&apos;ve already started using AI tools because you worked out
        they make you better. You don&apos;t need a degree. You need to
        take ownership of outcomes.
      </p>
      <p className="mt-6 text-base text-white font-medium">
        If that&apos;s genuinely you, apply.
      </p>
    </Section>
  );
}
