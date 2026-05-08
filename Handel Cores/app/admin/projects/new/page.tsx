import { PageHeader } from "@/components/admin/PageHeader";
import { ProjectForm } from "../ProjectForm";

export default function NewProjectPage() {
  return (
    <>
      <PageHeader
        title="New project"
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/projects", label: "Projects" },
        ]}
      />
      <ProjectForm />
    </>
  );
}
