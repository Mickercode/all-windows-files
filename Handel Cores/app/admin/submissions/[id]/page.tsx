import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusPill } from "@/components/admin/StatusPill";
import { getSubmission } from "@/lib/admin/queries";
import { SubmissionEditor } from "./SubmissionEditor";

export const dynamic = "force-dynamic";

const FORM_LABEL = {
  "studios-intake": "Studios intake",
  "programme-apply": "Programme application",
  "general-contact": "General contact",
} as const;

export default async function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const submission = await getSubmission(id);
  if (!submission) notFound();

  return (
    <>
      <PageHeader
        title={submission.name ?? "(no name)"}
        crumbs={[
          { href: "/admin", label: "Dashboard" },
          { href: "/admin/submissions", label: "Submissions" },
        ]}
        description={`${FORM_LABEL[submission.form_type]} · ${new Date(
          submission.created_at
        ).toLocaleString()}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-sm font-medium text-black mb-4">Submission</h2>
          <dl className="space-y-3 text-sm">
            <Row label="Name" value={submission.name} />
            <Row label="Email" value={submission.email} />
            <Row label="Company" value={submission.company} />
            <Row label="Subject" value={submission.subject} />
            <Row
              label="Type"
              value={
                <StatusPill
                  text={FORM_LABEL[submission.form_type]}
                  tone="neutral"
                />
              }
            />
          </dl>

          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-6 mb-2">
            Full payload
          </h3>
          <pre className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-xs text-gray-800 overflow-auto whitespace-pre-wrap break-words">
            {JSON.stringify(submission.payload, null, 2)}
          </pre>
        </div>

        <div>
          <SubmissionEditor submission={submission} />
        </div>
      </div>
    </>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-3 gap-3 items-baseline">
      <dt className="text-xs text-gray-500 uppercase tracking-wider">
        {label}
      </dt>
      <dd className="col-span-2 text-black break-words">
        {value || <span className="text-gray-400">—</span>}
      </dd>
    </div>
  );
}
