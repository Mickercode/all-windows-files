import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminButton } from "@/components/admin/AdminButton";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusPill } from "@/components/admin/StatusPill";
import { listProjects } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

export default async function ProjectsListPage() {
  const projects = await listProjects();

  return (
    <>
      <PageHeader
        title="Projects"
        description="Case studies that appear in /work and home Selected Work."
        actions={
          <AdminButton href="/admin/projects/new">
            <Plus className="h-3.5 w-3.5" />
            New project
          </AdminButton>
        }
      />

      {projects.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Arm</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Year</th>
                <th className="px-5 py-3 font-medium">Featured</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/projects/${p.slug}`}
                      className="font-medium text-black hover:text-blue"
                    >
                      {p.name}
                    </Link>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {p.slug}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-700">{p.arm}</td>
                  <td className="px-5 py-3">
                    <StatusPill
                      text={p.status}
                      tone={
                        p.status === "Live"
                          ? "green"
                          : p.status === "Building"
                          ? "blue"
                          : "neutral"
                      }
                    />
                  </td>
                  <td className="px-5 py-3 text-gray-700">{p.year}</td>
                  <td className="px-5 py-3">
                    {p.featured ? (
                      <StatusPill text="Featured" tone="amber" />
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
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

function EmptyState() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
      <h3 className="text-base font-medium text-black">No projects yet</h3>
      <p className="text-sm text-gray-600 mt-1 max-w-md mx-auto">
        Create your first case study. It will appear on /work, and on
        the home Selected Work section if marked as featured.
      </p>
      <div className="mt-6">
        <AdminButton href="/admin/projects/new">
          <Plus className="h-3.5 w-3.5" />
          New project
        </AdminButton>
      </div>
    </div>
  );
}
