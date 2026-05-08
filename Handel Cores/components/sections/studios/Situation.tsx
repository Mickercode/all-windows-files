import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

const STATEMENTS = [
  "The booking that came through Instagram DMs and never got confirmed.",
  "The payment someone said they made that you can't find.",
  "The new staff member who took three weeks to understand the system because the system lives inside your head.",
  "The customer who called to ask why their order is late and you had to ask three people before you could answer.",
  "The report your accountant needs by Monday that takes a full day to compile manually.",
];

export function Situation() {
  return (
    <Section bg="white" py="lg" containerClassName="max-w-3xl">
      <Eyebrow text="The Situation" />
      <h2 className="text-h2 text-black">
        You know exactly what we&apos;re describing.
      </h2>

      <ul className="mt-10 space-y-6">
        {STATEMENTS.map((s) => (
          <li key={s} className="flex items-start gap-4">
            <span
              aria-hidden
              className="w-1.5 h-1.5 rounded-full bg-blue mt-2.5 flex-shrink-0"
            />
            <span className="text-large text-body">{s}</span>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-h3 text-black">
        None of this is a people problem. The tools are the problem.
      </p>
    </Section>
  );
}
