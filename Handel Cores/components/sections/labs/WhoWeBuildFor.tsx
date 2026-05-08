import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

const ITEMS = [
  "Founders with a validated idea who need a technical partner.",
  "Organisations that want to launch a digital product.",
  "Businesses with an internal tool that needs to be properly built.",
  "Entrepreneurs who want to move from document to live product.",
];

const STATS = [
  { value: "4", label: "live products in the portfolio" },
  { value: "6", label: "stages in our process" },
  { value: "1", label: "team building all of it" },
];

export function LabsWhoWeBuildFor() {
  return (
    <Section bg="black" py="md">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <Eyebrow text="Who This Is For" />
          <h2 className="text-h2 text-white">This might be you.</h2>

          <ul className="mt-10 space-y-5">
            {ITEMS.map((item) => (
              <li key={item} className="flex gap-4 items-start">
                <span
                  aria-hidden
                  className="block w-4 h-px bg-blue flex-shrink-0 mt-3"
                />
                <span className="text-base text-white/60">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button variant="primary" href="/contact">
              Start the conversation
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-6xl md:text-[80px] font-medium text-white/10 leading-none">
                {s.value}
              </div>
              <div className="text-sm text-white/40 mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
