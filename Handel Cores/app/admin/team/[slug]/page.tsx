import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { getTeamMember } from "@/lib/admin/queries";
import { TeamForm } from "../TeamForm";

export const dynamic = "force-dynamic";

export default async function EditTeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = await getTeamMember(slug);
  if (!member) notFound();

  return (
    <>
      <PageHeader
        title={member.name}
        description={`Editing ${member.role}`}
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/team", label: "Team" },
        ]}
      />
      <TeamForm member={member} />
    </>
  );
}
