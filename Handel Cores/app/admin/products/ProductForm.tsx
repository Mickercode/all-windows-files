"use client";

import { useActionState } from "react";
import {
  Field,
  Select,
  TextArea,
  TextInput,
} from "@/components/admin/Field";
import { AdminButton } from "@/components/admin/AdminButton";
import type { ProductRow } from "@/lib/admin/queries";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "./actions";

export function ProductForm({ product }: { product?: ProductRow }) {
  const isEdit = Boolean(product);
  const action = isEdit
    ? updateProduct.bind(null, product!.slug)
    : createProduct;
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="space-y-6">
      <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-black">Basics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Name" name="name" required>
            <TextInput
              id="name"
              name="name"
              defaultValue={product?.name}
              required
            />
          </Field>
          <Field label="Slug" name="slug" hint="Auto from name if blank.">
            <TextInput id="slug" name="slug" defaultValue={product?.slug} />
          </Field>
          <Field label="Status" name="status" required>
            <Select id="status" name="status" defaultValue={product?.status ?? "Building"}>
              <option value="Live">Live</option>
              <option value="Building">Building</option>
            </Select>
          </Field>
          <Field
            label="Case study slug"
            name="case_study_slug"
            hint="Optional. Slug of the linked /work case study."
          >
            <TextInput
              id="case_study_slug"
              name="case_study_slug"
              defaultValue={product?.case_study_slug ?? ""}
            />
          </Field>
        </div>
        <Field label="Description" name="description" required>
          <TextArea
            id="description"
            name="description"
            rows={2}
            defaultValue={product?.description}
            required
          />
        </Field>
      </section>

      <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-black">Cover image</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Cover URL" name="cover_url">
            <TextInput
              id="cover_url"
              name="cover_url"
              defaultValue={product?.cover_url ?? ""}
            />
          </Field>
          <Field label="Cover alt" name="cover_alt">
            <TextInput
              id="cover_alt"
              name="cover_alt"
              defaultValue={product?.cover_alt ?? ""}
            />
          </Field>
        </div>
      </section>

      <section className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-black">Programme</h2>
        <Field
          label="What interns do here"
          name="intern_role_description"
          hint="One per line."
        >
          <TextArea
            id="intern_role_description"
            name="intern_role_description"
            rows={4}
            defaultValue={(product?.intern_role_description ?? []).join("\n")}
          />
        </Field>
        <Field
          label="What interns learn"
          name="intern_learnings"
          hint="One per line."
        >
          <TextArea
            id="intern_learnings"
            name="intern_learnings"
            rows={4}
            defaultValue={(product?.intern_learnings ?? []).join("\n")}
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
            {pending ? "Saving..." : isEdit ? "Save changes" : "Create product"}
          </AdminButton>
          <AdminButton href="/admin/products" variant="secondary">
            Cancel
          </AdminButton>
        </div>
        {isEdit ? (
          <form
            action={deleteProduct}
            onSubmit={(e) => {
              if (!confirm("Delete this product?")) e.preventDefault();
            }}
          >
            <input type="hidden" name="slug" value={product!.slug} />
            <AdminButton type="submit" variant="danger">
              Delete product
            </AdminButton>
          </form>
        ) : null}
      </div>
    </form>
  );
}
