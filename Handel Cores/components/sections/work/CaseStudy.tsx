import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { CaseStudy as CaseStudyData, ProjectSummary } from "@/lib/payload";

type Props = {
  project: CaseStudyData;
  next: ProjectSummary | null;
};

export function CaseStudy({ project, next }: Props) {
  return (
    <>
      <CaseHero project={project} />
      <CaseContent project={project} />
      {next ? <NextCaseStudy next={next} /> : null}
      <CaseCTA />
    </>
  );
}

function CaseHero({ project }: { project: CaseStudyData }) {
  return (
    <section className="relative bg-black min-h-[60vh] overflow-hidden">
      {project.hero ? (
        <Image
          src={project.hero.src}
          alt={project.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : null}
      <div aria-hidden className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 min-h-[60vh] flex flex-col">
        <div className="flex-1" />
        <Container className="pb-20 pt-28">
          <nav
            className="text-sm text-white/40 mb-8"
            aria-label="Breadcrumb"
          >
            <Link href="/work" className="hover:text-white transition-colors">
              Work
            </Link>
            <span aria-hidden className="mx-2">
              /
            </span>
            <span className="text-white/70">{project.name}</span>
          </nav>

          <Badge text={project.arm} variant="lblue" />
          <h1 className="mt-4 text-hero text-white">{project.name}</h1>
          {project.tagline ? (
            <p className="mt-3 text-large text-white/60 max-w-xl">
              {project.tagline}
            </p>
          ) : null}

          <dl className="mt-8 flex gap-8 flex-wrap">
            <Meta label="Arm" value={project.arm} />
            <Meta label="Status" value={project.status} />
            <Meta label="Year" value={String(project.year)} />
            {project.tech.length > 0 ? (
              <Meta label="Stack" value={project.tech.join(", ")} />
            ) : null}
          </dl>
        </Container>
      </div>
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-white/40 uppercase tracking-wider">
        {label}
      </dt>
      <dd className="text-sm text-white mt-1">{value}</dd>
    </div>
  );
}

function CaseContent({ project }: { project: CaseStudyData }) {
  return (
    <section className="bg-white">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        {project.problem ? (
          <CaseSection eyebrow="The Problem" headline="The problem.">
            <Prose>{project.problem}</Prose>
          </CaseSection>
        ) : null}

        {project.constraints && project.constraints.length > 0 ? (
          <CaseSection
            eyebrow="What We Were Working With"
            headline="What we were working with."
          >
            <ul className="space-y-3">
              {project.constraints.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="block w-3 h-px bg-blue flex-shrink-0 mt-3"
                  />
                  <span className="text-base text-body">{c}</span>
                </li>
              ))}
            </ul>
          </CaseSection>
        ) : null}

        {project.approach ? (
          <CaseSection
            eyebrow="How We Approached It"
            headline="How we approached it."
          >
            <Prose>{project.approach}</Prose>
          </CaseSection>
        ) : null}

        {project.built && project.built.length > 0 ? (
          <CaseSection eyebrow="What We Built" headline="What we built.">
            <div className="space-y-6">
              {project.built.map((item) => (
                <div key={item.label}>
                  <div className="text-base font-medium text-black">
                    {item.label}
                  </div>
                  <p className="mt-2 text-base text-body leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </CaseSection>
        ) : null}

        {project.gallery && project.gallery.length > 0 ? (
          <div className="border-t border-gray-100 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.gallery.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[4/3] rounded-xl overflow-hidden"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {project.hardParts ? (
          <CaseSection
            eyebrow="What Was Genuinely Difficult"
            headline="What was genuinely difficult."
          >
            <Prose>{project.hardParts}</Prose>
          </CaseSection>
        ) : null}

        {project.outcome || (project.metrics && project.metrics.length > 0) ? (
          <CaseSection eyebrow="Where It Stands" headline="Where it stands.">
            {project.metrics && project.metrics.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 bg-lblue rounded-2xl p-8 mb-8">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-h2 text-navy">{m.value}</div>
                    <div className="text-sm text-body mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            ) : null}
            {project.outcome ? <Prose>{project.outcome}</Prose> : null}
          </CaseSection>
        ) : null}
      </div>
    </section>
  );
}

function CaseSection({
  eyebrow,
  headline,
  children,
}: {
  eyebrow: string;
  headline: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-gray-100 py-16">
      <Eyebrow text={eyebrow} />
      <h2 className="text-h3 text-black mb-6">{headline}</h2>
      {children}
    </div>
  );
}

// Stub prose renderer until Payload Lexical content is wired. For now treats
// content as plain text and preserves paragraph breaks on blank lines.
function Prose({ children }: { children: string }) {
  const paragraphs = children.split(/\n\s*\n/).filter(Boolean);
  return (
    <div className="space-y-4 text-base text-body leading-relaxed">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function NextCaseStudy({ next }: { next: ProjectSummary }) {
  return (
    <section className="relative bg-black overflow-hidden">
      {next.cover ? (
        <Image
          src={next.cover.src}
          alt={next.cover.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
      ) : null}
      <div aria-hidden className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 py-20">
        <Container>
          <Eyebrow text="Next" />
          <h2 className="text-h2 text-white">{next.name}</h2>
          <p className="mt-3 text-large text-white/50 max-w-xl">
            {next.description}
          </p>
          <div className="mt-8">
            <Button variant="outline" href={`/work/${next.slug}`}>
              Read it →
            </Button>
          </div>
        </Container>
      </div>
    </section>
  );
}

function CaseCTA() {
  return (
    <Section bg="navy" py="md">
      <div className="text-center">
        <h2 className="text-h3 text-white">
          Want a system like this for your business?
        </h2>
        <p className="text-base text-white/50 mt-2">
          Start with a conversation.
        </p>
        <div className="mt-8 flex justify-center">
          <Button variant="primary" href="/contact">
            Start a Project
          </Button>
        </div>
      </div>
    </Section>
  );
}
