"use client";

import { useActionState } from "react";
import {
  Checkbox,
  Field,
  Select,
  TextArea,
  TextInput,
} from "@/components/admin/Field";
import { AdminButton } from "@/components/admin/AdminButton";
import type { ProductRow, RoleRow } from "@/lib/admin/queries";
import { createRole, deleteRole, updateRole } from "./actions";

export function RoleForm({
  role,
  products,
}: {
  role?: RoleRow;
  products: ProductRow[];
}) {
  const isEdit = Boolean(role);
  const action = isEdit ? updateRole.bind(null, role!.slug) : createRole;
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-6">
      <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-black">Basics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Title" name="title" required>
            <TextInput
              id="title"
              name="title"
              defaultValue={role?.title}
              required
            />
          </Field>
          <Field label="Slug" name="slug" hint="Auto from title if blank.">
            <TextInput id="slug" name="slug" defaultValue={role?.slug} />
          </Field>
          <Field label="Product" name="product_slug">
            <Select
              id="product_slug"
              name="product_slug"
              defaultValue={role?.product_slug ?? ""}
            >
              <option value="">— No product —</option>
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Stipend" name="stipend" required hint="e.g. ₦150K / month">
            <TextInput
              id="stipend"
              name="stipend"
              defaultValue={role?.stipend}
              required
            />
          </Field>
          <Field label="Cohort" name="cohort" hint="e.g. Q2 2026">
            <TextInput
              id="cohort"
              name="cohort"
              defaultValue={role?.cohort ?? ""}
            />
          </Field>
        </div>
        <Checkbox
          label="Open"
          name="open"
          defaultChecked={role?.open ?? true}
          hint="Uncheck to hide from the Programme page without deleting."
        />
      </section>

      <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-black">Description</h2>
        <Field label="Description" name="description">
          <TextArea
            id="description"
            name="description"
            rows={5}
            defaultValue={role?.description ?? ""}
          />
        </Field>
        <Field label="Responsibilities" name="responsibilities" hint="One per line.">
          <TextArea
            id="responsibilities"
            name="responsibilities"
            rows={5}
            defaultValue={(role?.responsibilities ?? []).join("\n")}
          />
        </Field>
        <Field label="Requirements" name="requirements" hint="One per line.">
          <TextArea
            id="requirements"
            name="requirements"
            rows={5}
            defaultValue={(role?.requirements ?? []).join("\n")}
          />
        </Field>
      </section>

      {state?.error ? (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <AdminButton type="submit" disabled={pending}>
            {pending ? "Saving..." : isEdit ? "Save changes" : "Create role"}
          </AdminButton>
          <AdminButton href="/admin/roles" variant="secondary">
            Cancel
          </AdminButton>
        </div>
        {isEdit ? (
          <form
            action={deleteRole}
            onSubmit={(e) => {
              if (!confirm("Delete this role?")) e.preventDefault();
            }}
          >
            <input type="hidden" name="slug" value={role!.slug} />
            <AdminButton type="submit" variant="danger">
              Delete role
            </AdminButton>
          </form>
        ) : null}
      </div>
    </form>
  );
}
