"use client";

import { useActionState } from "react";
import { Checkbox, Field, TextArea, TextInput } from "@/components/admin/Field";
import { AdminButton } from "@/components/admin/AdminButton";
import type { TeamRow } from "@/lib/admin/queries";
import {
  createTeamMember,
  deleteTeamMember,
  updateTeamMember,
} from "./actions";

export function TeamForm({ member }: { member?: TeamRow }) {
  const isEdit = Boolean(member);
  const action = isEdit
    ? updateTeamMember.bind(null, member!.slug)
    : createTeamMember;
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-6">
      <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-black">Profile</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Name" name="name" required>
            <TextInput
              id="name"
              name="name"
              defaultValue={member?.name}
              required
            />
          </Field>
          <Field label="Slug" name="slug" hint="Auto from name if blank.">
            <TextInput id="slug" name="slug" defaultValue={member?.slug} />
          </Field>
          <Field label="Role" name="role" required hint="e.g. Engineering Lead">
            <TextInput
              id="role"
              name="role"
              defaultValue={member?.role}
              required
            />
          </Field>
          <Field
            label="Order"
            name="order_index"
            hint="Lower number sorts first on About."
          >
            <TextInput
              id="order_index"
              name="order_index"
              type="number"
              defaultValue={member?.order_index ?? 100}
            />
          </Field>
          <Field label="Photo URL" name="photo_url" hint="1:1 square ideal.">
            <TextInput
              id="photo_url"
              name="photo_url"
              defaultValue={member?.photo_url ?? ""}
            />
          </Field>
          <Field label="Photo alt" name="photo_alt">
            <TextInput
              id="photo_alt"
              name="photo_alt"
              defaultValue={member?.photo_alt ?? ""}
            />
          </Field>
          <Field label="LinkedIn URL" name="linkedin">
            <TextInput
              id="linkedin"
              name="linkedin"
              defaultValue={member?.linkedin ?? ""}
            />
          </Field>
        </div>
        <Field
          label="Statement"
          name="statement"
          hint="Short personal note shown under role, optional."
        >
          <TextArea
            id="statement"
            name="statement"
            rows={3}
            defaultValue={member?.statement ?? ""}
          />
        </Field>
        <Checkbox
          label="Active"
          name="active"
          defaultChecked={member?.active ?? true}
          hint="Uncheck to hide from the About page."
        />
      </section>

      {state?.error ? (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <AdminButton type="submit" disabled={pending}>
            {pending ? "Saving..." : isEdit ? "Save changes" : "Create member"}
          </AdminButton>
          <AdminButton href="/admin/team" variant="secondary">
            Cancel
          </AdminButton>
        </div>
        {isEdit ? (
          <form
            action={deleteTeamMember}
            onSubmit={(e) => {
              if (!confirm("Remove this team member?")) e.preventDefault();
            }}
          >
            <input type="hidden" name="slug" value={member!.slug} />
            <AdminButton type="submit" variant="danger">
              Remove member
            </AdminButton>
          </form>
        ) : null}
      </div>
    </form>
  );
}
