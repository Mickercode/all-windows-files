import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { getRole, listProducts } from "@/lib/admin/queries";
import { RoleForm } from "../RoleForm";

export const dynamic = "force-dynamic";

export default async function EditRolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [role, products] = await Promise.all([getRole(slug), listProducts()]);
  if (!role) notFound();

  return (
    <>
      <PageHeader
        title={role.title}
        description={`Editing role ${role.slug}`}
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/roles", label: "Roles" },
        ]}
      />
      <RoleForm role={role} products={products} />
    </>
  );
}
