import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { getDashboardCounts, listSubmissions } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

const CARDS = [
  { key: "projects", label: "Projects", href: "/admin/projects" },
  { key: "products", label: "Products", href: "/admin/products" },
  { key: "roles", label: "Roles", href: "/admin/roles" },
  { key: "team", label: "Team", href: "/admin/team" },
] as const;

export default async function AdminDashboardPage() {
  const counts = await getDashboardCounts();
  const recent = (await listSubmissions()).slice(0, 5);

  return (
    <>
      <PageHeader title="Dashboard" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {CARDS.map((c) => {
          const count = counts[c.key];
          return (
            <Link
              key={c.key}
              href={c.href}
              className="group bg-white border border-gray-200 rounded-xl p-5 hover:border-navy/30 hover:shadow-sm transition-all"
            >
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                {c.label}
              </div>
              <div className="text-3xl font-medium text-black mt-2">{count}</div>
              <div className="text-xs text-blue mt-3 inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                Manage <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-black">
              Recent submissions
            </h2>
            <Link
              href="/admin/submissions"
              className="text-xs text-blue hover:text-blue-hover"
            >
              View all →
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-gray-500 py-6 text-center">
              No submissions yet.
            </p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {recent.map((s) => (
                <li key={s.id} className="py-3">
                  <Link
                    href={`/admin/submissions/${s.id}`}
                    className="flex items-center justify-between gap-4 hover:opacity-80"
                  >
                    <div className="min-w-0">
                      <div className="text-sm text-black truncate">
                        {s.name ?? "(no name)"}{" "}
                        <span className="text-gray-400">·</span>{" "}
                        <span className="text-xs text-gray-500">
                          {s.form_type}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 truncate mt-0.5">
                        {s.email ?? "(no email)"}
                      </div>
                    </div>
                    <div className="text-xs text-gray-400 shrink-0">
                      {new Date(s.created_at).toLocaleDateString()}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-medium text-black">Submissions</h2>
          <div className="text-3xl font-medium text-black mt-3">
            {counts.submissionsNew}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            new (of {counts.submissionsTotal} total)
          </div>
          <Link
            href="/admin/submissions"
            className="mt-5 inline-flex items-center gap-1 text-xs text-blue hover:text-blue-hover"
          >
            Triage inbox <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </>
  );
}
