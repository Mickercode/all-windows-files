import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusPill } from "@/components/admin/StatusPill";
import { listSubmissions, type SubmissionRow } from "@/lib/admin/queries";

export const dynamic = "force-dynamic";

const STATUS_TONE: Record<
  SubmissionRow["status"],
  React.ComponentProps<typeof StatusPill>["tone"]
> = {
  new: "blue",
  read: "amber",
  replied: "green",
  closed: "neutral",
};

const FORM_LABEL: Record<SubmissionRow["form_type"], string> = {
  "studios-intake": "Studios intake",
  "programme-apply": "Programme application",
  "general-contact": "General contact",
};

export default async function SubmissionsListPage() {
  const submissions = await listSubmissions();

  return (
    <>
      <PageHeader
        title="Submissions"
        description="Form responses from /studios, /programme, and /contact."
      />

      {submissions.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
          <h3 className="text-base font-medium text-black">Nothing yet</h3>
          <p className="text-sm text-gray-600 mt-1">
            Form responses will appear here as they come in.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr className="text-left text-xs uppercase tracking-wider text-gray-500">
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">From</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {submissions.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <StatusPill text={s.status} tone={STATUS_TONE[s.status]} />
                  </td>
                  <td className="px-5 py-3">
                    <Link
                      href={`/admin/submissions/${s.id}`}
                      className="font-medium text-black hover:text-blue"
                    >
                      {s.name ?? "(no name)"}
                    </Link>
                    {s.email ? (
                      <div className="text-xs text-gray-500 mt-0.5">
                        {s.email}
                      </div>
                    ) : null}
                  </td>
                  <td className="px-5 py-3 text-gray-700 text-xs">
                    {FORM_LABEL[s.form_type]}
                  </td>
                  <td className="px-5 py-3 text-gray-600 text-xs">
                    {new Date(s.created_at).toLocaleString()}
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
