import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function WhatMakesThisDifferent() {
  return (
    <Section bg="white" py="lg" containerClassName="max-w-3xl">
      <Eyebrow text="What Makes This Different" />
      <h2 className="text-h2 text-black">
        Most internships give you tasks.
      </h2>
      <p className="text-h2 text-body font-normal mt-2">
        This one gives you outcomes.
      </p>

      <div className="mt-8 space-y-4 text-large text-body">
        <p>
          When you join a Core Labs cohort, you are assigned to a live
          product with a defined scope and a defined outcome you are
          responsible for delivering. Not contributing to. Responsible for.
        </p>
        <p>
          Your name is attached to real results on a real product.
          That&apos;s what goes on your CV.
        </p>
      </div>
    </Section>
  );
}
