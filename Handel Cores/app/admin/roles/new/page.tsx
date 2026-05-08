import { PageHeader } from "@/components/admin/PageHeader";
import { listProducts } from "@/lib/admin/queries";
import { RoleForm } from "../RoleForm";

export default async function NewRolePage() {
  const products = await listProducts();
  return (
    <>
      <PageHeader
        title="New role"
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/roles", label: "Roles" },
        ]}
      />
      <RoleForm products={products} />
    </>
  );
}
