import { Section } from "@/components/layout/Section";

const STATS = [
  { label: "Duration", value: "3 months per cohort" },
  { label: "Format", value: "On-site or hybrid" },
  { label: "Cohort size", value: "Small by design" },
  { label: "Stipend", value: "Listed per role" },
  { label: "Evaluation", value: "End of cohort review" },
];

export function ProgrammeStructure() {
  return (
    <Section bg="lblue" py="sm">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
        {STATS.map((s) => (
          <div key={s.label}>
            <div className="text-xs uppercase tracking-wider text-body">
              {s.label}
            </div>
            <div className="text-base font-medium text-navy mt-2">
              {s.value}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
