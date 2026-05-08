import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminButton } from "@/components/admin/AdminButton";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusPill } from "@/components/admin/StatusPill";
import { listRoles } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function RolesListPage() {
  const roles = await listRoles();
  return (
    <>
      <PageHeader
        title="Roles"
        description="Open positions shown on /programme."
        actions={
          <AdminButton href="/admin/roles/new">
            <Plus className="h-3.5 w-3.5" />
            New role
          </AdminButton>
        }
      />

      {roles.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
          <h3 className="text-base font-medium text-black">No roles yet</h3>
          <p className="text-sm text-gray-600 mt-1">
            Add a role to populate /programme&apos;s Open Roles section.
          </p>
          <div className="mt-6">
            <AdminButton href="/admin/roles/new">
              <Plus className="h-3.5 w-3.5" />
              New role
            </AdminButton>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Stipend</th>
                <th className="px-5 py-3 font-medium">Cohort</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {roles.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/roles/${r.slug}`}
                      className="font-medium text-black hover:text-blue"
                    >
                      {r.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-gray-700">
                    {r.product_slug ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-gray-700">{r.stipend}</td>
                  <td className="px-5 py-3 text-gray-700">{r.cohort ?? "—"}</td>
                  <td className="px-5 py-3">
                    <StatusPill
                      text={r.open ? "Open" : "Closed"}
                      tone={r.open ? "green" : "neutral"}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
