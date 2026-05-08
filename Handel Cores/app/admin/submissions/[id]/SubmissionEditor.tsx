"use client";

import { useActionState } from "react";
import { Field, Select, TextArea } from "@/components/admin/Field";
import { AdminButton } from "@/components/admin/AdminButton";
import type { SubmissionRow } from "@/lib/admin/queries";
import {
  deleteSubmission,
  updateSubmission,
} from "@/app/admin/submissions/actions";

export function SubmissionEditor({
  submission,
}: {
  submission: SubmissionRow;
}) {
  const action = updateSubmission.bind(null, submission.id);
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <div className="space-y-4">
      <form
        action={formAction}
        className="bg-white border border-gray-200 rounded-xl p-6 space-y-4"
      >
        <h2 className="text-sm font-medium text-black">Triage</h2>
        <Field label="Status" name="status">
          <Select id="status" name="status" defaultValue={submission.status}>
            <option value="new">New</option>
            <option value="read">Read</option>
            <option value="replied">Replied</option>
            <option value="closed">Closed</option>
          </Select>
        </Field>
        <Field
          label="Internal notes"
          name="notes"
          hint="Not visible to the submitter."
        >
          <TextArea
            id="notes"
            name="notes"
            rows={5}
            defaultValue={submission.notes ?? ""}
          />
        </Field>

        {state?.error ? (
          <p role="alert" className="text-xs text-red-600">
            {state.error}
          </p>
        ) : null}

        <AdminButton type="submit" disabled={pending} className="w-full">
          {pending ? "Saving..." : "Save"}
        </AdminButton>
      </form>

      <form
        action={deleteSubmission}
        onSubmit={(e) => {
          if (!confirm("Delete this submission?")) e.preventDefault();
        }}
        className="bg-white border border-gray-200 rounded-xl p-6"
      >
        <input type="hidden" name="id" value={submission.id} />
        <AdminButton type="submit" variant="danger" className="w-full">
          Delete submission
        </AdminButton>
      </form>
    </div>
  );
}
