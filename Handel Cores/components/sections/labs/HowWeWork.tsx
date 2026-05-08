import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Step = {
  number: string;
  title: string;
  body: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Product Research and Validation",
    body: "Before we design or build anything, we ask the uncomfortable questions. Is this problem real? Do people have it badly enough to pay for a solution?",
  },
  {
    number: "02",
    title: "Product Strategy and Planning",
    body: "We define what gets built, in what order, and why. What does the first version need to prove?",
  },
  {
    number: "03",
    title: "UI/UX Design and Prototyping",
    body: "Every screen, every flow, every state, designed before development begins. Expensive mistakes caught cheaply.",
  },
  {
    number: "04",
    title: "Software Development",
    body: "Production-quality, well-documented, scalable from the start. AI tools let us ship faster without cutting architectural corners.",
  },
  {
    number: "05",
    title: "Testing and Iteration",
    body: "Real users. Real conditions. The product that goes live is the product that works.",
  },
  {
    number: "06",
    title: "Product Management and Scaling",
    body: "After launch is where most teams struggle. We manage that. Keeping the product growing in the right direction.",
  },
];

export function LabsHowWeWork() {
  return (
    <Section bg="lblue" py="lg" id="process">
      <div className="max-w-2xl">
        <Eyebrow text="How Core Labs Works" />
        <h2 className="text-h2 text-black">We don&apos;t start with code.</h2>
        <p className="text-large text-body mt-2">We start with questions.</p>
      </div>

      <ol className="mt-16">
        {STEPS.map((step, i) => {
          const reverse = i % 2 === 1;
          return (
            <li
              key={step.number}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 py-16 border-t border-navy/10 items-center"
            >
              <div className={reverse ? "lg:order-2" : "lg:order-1"}>
                <div className="text-6xl md:text-[80px] font-medium text-navy/10 leading-none">
                  {step.number}
                </div>
                <h3 className="text-h3 text-black mt-2">{step.title}</h3>
                <p className="text-base text-body mt-4 max-w-md">
                  {step.body}
                </p>
              </div>
              <div
                className={
                  (reverse ? "lg:order-1" : "lg:order-2") +
                  " hidden lg:flex items-center justify-center"
                }
                aria-hidden
              >
                <span className="font-mono text-[180px] font-medium text-navy/[0.04] leading-none tracking-tight select-none">
                  {step.number}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
