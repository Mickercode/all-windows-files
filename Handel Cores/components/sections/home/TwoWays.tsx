import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Card = {
  label: string;
  headline: string;
  body: string;
  ctaText: string;
  ctaHref: string;
};

const CARDS: Card[] = [
  {
    label: "Core Studios",
    headline: "For businesses that need better systems.",
    body: "Your bookings, payments, operations, and dashboards built as software that works the way your business actually works. Not a template. Not a configuration. Yours.",
    ctaText: "Start a project with Core Studios",
    ctaHref: "/studios",
  },
  {
    label: "Core Labs",
    headline: "For founders who need a product built.",
    body: "You have an idea. We take it from that stage to a live, working product.",
    ctaText: "Explore Core Labs",
    ctaHref: "/labs",
  },
];

export function TwoWays() {
  return (
    <Section bg="lblue" py="lg">
      <div className="text-center">
        <Eyebrow text="How We Work" className="mb-4" />
        <h2 className="text-h2 text-center max-w-2xl mx-auto text-black">
          One outcome. Your operation runs properly.
        </h2>
        <p className="text-large text-body mt-4 max-w-xl mx-auto">
          Two ways in. Same standard out.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
        {CARDS.map((c) => (
          <article
            key={c.label}
            className="bg-white rounded-2xl p-10 border border-navy/5"
          >
            <div className="w-8 h-px bg-blue mb-8" />
            <div className="text-xs uppercase tracking-widest text-blue font-medium">
              {c.label}
            </div>
            <h3 className="text-h3 text-black mt-2">{c.headline}</h3>
            <p className="mt-4 text-base text-body">{c.body}</p>
            <Link
              href={c.ctaHref}
              className="mt-8 inline-flex items-center gap-1 text-blue text-sm font-medium hover:text-blue-hover transition-colors"
            >
              {c.ctaText}
              <span aria-hidden>→</span>
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
