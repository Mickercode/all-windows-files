import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function TheName() {
  return (
    <Section bg="lblue" py="md" containerClassName="max-w-3xl text-center">
      <Eyebrow text="The Name" className="mx-auto" />
      <p className="text-h3 font-medium text-navy leading-relaxed max-w-2xl mx-auto mt-6">
        George Frideric Handel composed the Messiah in twenty-four days.
      </p>
      <p className="text-base text-body mt-6 max-w-xl mx-auto">
        One of the most enduring works in the history of music, written at a
        pace that seemed impossible and at a quality that made the pace
        irrelevant.
      </p>
      <p className="text-base text-navy font-medium mt-6 max-w-xl mx-auto">
        Speed and craft are not opposites. That is the standard we build
        toward.
      </p>
    </Section>
  );
}
