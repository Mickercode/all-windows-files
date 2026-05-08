import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROGRAMME_IMAGES } from "@/lib/images";

const BLOCKS = [
  {
    title: "Results",
    body: "Specific, measurable outcomes on a live product. That's what employers actually want to see.",
  },
  {
    title: "AI fluency",
    body: "Every intern leaves using AI tools as a natural part of how they work. Not because we taught a course. Because we required it from day one.",
  },
  {
    title: "Direct access",
    body: "You work with the people building this company. Not a manager three levels removed from the decisions.",
  },
  {
    title: "A path",
    body: "Top performers in each cohort are considered for full roles at Core Studios.",
  },
];

export function WhatYouGet() {
  return (
    <Section bg="white" py="lg">
      <Eyebrow text="What You Get" />
      <h2 className="text-h2 text-black">Not experience. Results.</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-16 items-start">
        <ol className="space-y-10">
          {BLOCKS.map((b) => (
            <li key={b.title}>
              <div className="text-[17px] font-medium text-black">
                {b.title}
              </div>
              <p className="text-base text-body mt-2">{b.body}</p>
            </li>
          ))}
        </ol>

        <div className="lg:sticky lg:top-28">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src={PROGRAMME_IMAGES.whatYouGet.src}
              alt={PROGRAMME_IMAGES.whatYouGet.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
