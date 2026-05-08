import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

const ARMS = [
  {
    title: "Core Studios",
    body: "The execution arm. Existing businesses come when their operations have outgrown informal tools.",
    accent: "border-blue",
  },
  {
    title: "Core Labs",
    body: "The product arm. Founders and organisations come when they need a digital product built properly.",
    accent: "border-navy",
  },
  {
    title: "Core Labs Programme",
    body: "The talent arm. Structured cohorts on live products. Practitioners who know how to build because they've already done it.",
    accent: "border-navy",
  },
];

export function TwoArms() {
  return (
    <Section bg="white" py="lg">
      <Eyebrow text="How We're Built" />
      <h2 className="text-h2 text-black">Two arms. One standard.</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
        {ARMS.map((arm) => (
          <div key={arm.title} className={`border-t-2 ${arm.accent} pt-8`}>
            <div className="text-[17px] font-medium text-black">
              {arm.title}
            </div>
            <p className="text-base text-body mt-3">{arm.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
