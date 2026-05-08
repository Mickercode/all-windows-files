import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { getProject } from "@/lib/admin/queries";
import { ProjectForm } from "../ProjectForm";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <>
      <PageHeader
        title={project.name}
        description={`Editing /work/${project.slug}`}
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/projects", label: "Projects" },
        ]}
      />
      <ProjectForm project={project} />
    </>
  );
}
