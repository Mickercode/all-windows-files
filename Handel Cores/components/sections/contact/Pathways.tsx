import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Cta = { label: string; href: string };

type Pathway = {
  number: string;
  title: string;
  body: string;
  ctas: Cta[];
};

const PATHWAYS: Pathway[] = [
  {
    number: "01",
    title: "My operations are broken and I need software.",
    body: "Core Studios handles that. Tell us what's broken and we'll come back within 24 hours with whether we can fix it.",
    ctas: [{ label: "Start a project", href: "/studios#intake" }],
  },
  {
    number: "02",
    title: "I have a product idea and need a team.",
    body: "Core Labs is where that conversation starts. Tell us about the idea and where you are in the process.",
    ctas: [{ label: "Talk to Core Labs", href: "/labs" }],
  },
  {
    number: "03",
    title: "I want to join the team or programme.",
    body: "Check open roles at Core Studios or apply for the Core Labs Internship Programme.",
    ctas: [
      { label: "See open roles", href: "/about" },
      { label: "Apply to programme", href: "/programme#apply" },
    ],
  },
];

export function Pathways() {
  return (
    <Section bg="white" py="lg">
      <Eyebrow text="Where to Start" />
      <h2 className="text-h2 text-black">What brings you here?</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
        {PATHWAYS.map((p) => (
          <article
            key={p.number}
            className="group bg-white rounded-2xl border border-gray-100 p-8 lg:p-10 hover:border-navy/20 hover:shadow-md transition-all duration-200 flex flex-col"
          >
            <div className="text-[11px] text-blue uppercase tracking-widest font-medium">
              {p.number}
            </div>
            <h3 className="text-[18px] font-medium text-black mt-3">
              {p.title}
            </h3>
            <p className="text-sm text-body mt-3 flex-1">{p.body}</p>

            <div className="mt-8 flex flex-col gap-2">
              {p.ctas.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="text-blue text-sm font-medium hover:text-blue-hover group-hover:underline underline-offset-4 inline-flex items-center gap-1 self-start"
                >
                  {c.label}
                  <span aria-hidden>→</span>
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
