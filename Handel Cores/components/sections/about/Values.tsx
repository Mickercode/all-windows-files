import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

const VALUES = [
  {
    number: "01",
    title: "The client's problem comes first.",
    body: "We don't start with technology. We start with understanding how the business works and where it breaks.",
  },
  {
    number: "02",
    title: "Speed without cutting corners.",
    body: "We ship faster because we've built the team and the tools. Fast doesn't mean careless.",
  },
  {
    number: "03",
    title: "AI as a baseline.",
    body: "Every person on this team uses AI as a standard part of how they work. Not as an experiment. As a requirement.",
  },
  {
    number: "04",
    title: "Honesty before comfort.",
    body: "If your project is outside our zone, we'll say so. Building trust requires that kind of honesty.",
  },
  {
    number: "05",
    title: "The work is the reputation.",
    body: "We have a portfolio of what we've done. The work speaks. We make sure it speaks well.",
  },
];

export function Values() {
  return (
    <Section bg="white" py="lg" containerClassName="max-w-3xl">
      <Eyebrow text="What We Stand For" />
      <h2 className="text-h2 text-black">
        Five things we won&apos;t compromise on.
      </h2>

      <ol className="mt-12">
        {VALUES.map((v) => (
          <li
            key={v.number}
            className="border-t border-gray-100 py-8 grid grid-cols-1 lg:grid-cols-3 gap-4"
          >
            <div className="text-[11px] text-body tracking-widest font-medium">
              {v.number}
            </div>
            <div className="text-[17px] font-medium text-black">{v.title}</div>
            <p className="text-base text-body">{v.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
