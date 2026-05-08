import { PageHeader } from "@/components/admin/PageHeader";
import { TeamForm } from "../TeamForm";

export default function NewTeamMemberPage() {
  return (
    <>
      <PageHeader
        title="New team member"
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/team", label: "Team" },
        ]}
      />
      <TeamForm />
    </>
  );
}
