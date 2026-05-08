import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminButton } from "@/components/admin/AdminButton";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusPill } from "@/components/admin/StatusPill";
import { listTeam } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function TeamListPage() {
  const team = await listTeam();
  return (
    <>
      <PageHeader
        title="Team"
        description="Humans of the Cores. Shown on /about."
        actions={
          <AdminButton href="/admin/team/new">
            <Plus className="h-3.5 w-3.5" />
            New member
          </AdminButton>
        }
      />

      {team.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
          <h3 className="text-base font-medium text-black">No team members yet</h3>
          <p className="text-sm text-gray-600 mt-1">
            Add team profiles to fill the About page grid.
          </p>
          <div className="mt-6">
            <AdminButton href="/admin/team/new">
              <Plus className="h-3.5 w-3.5" />
              New member
            </AdminButton>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {team.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/team/${m.slug}`}
                      className="font-medium text-black hover:text-blue"
                    >
                      {m.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-gray-700">{m.role}</td>
                  <td className="px-5 py-3 text-gray-700">{m.order_index}</td>
                  <td className="px-5 py-3">
                    <StatusPill
                      text={m.active ? "Active" : "Hidden"}
                      tone={m.active ? "green" : "neutral"}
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
