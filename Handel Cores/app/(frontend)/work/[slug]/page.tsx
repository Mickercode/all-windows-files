import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/work/CaseStudy";
import {
  getNextProject,
  getProjectBySlug,
  getProjectSlugs,
} from "@/lib/payload";

type Params = { slug: string };

export const revalidate = 300;

export async function generateStaticParams(): Promise<Params[]> {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Case study not found — Handel Cores" };
  }
  return {
    title: `${project.name} — Handel Cores`,
    description: project.tagline ?? project.description,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const next = project.nextSlug ? await getNextProject(slug) : null;

  return <CaseStudy project={project} next={next} />;
}
