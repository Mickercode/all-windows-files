"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminSupabase } from "@/lib/admin/supabase";
import {
  getOptional,
  getString,
  getStringArray,
  slugify,
} from "@/lib/admin/parse";

function buildPayload(fd: FormData) {
  const slug = slugify(getString(fd, "slug") || getString(fd, "name"));
  const status = getString(fd, "status");
  if (!slug) throw new Error("slug or name is required");
  if (!getString(fd, "name")) throw new Error("name is required");
  if (!getString(fd, "description")) throw new Error("description is required");
  if (!status || !["Live", "Building"].includes(status)) {
    throw new Error("status must be Live or Building");
  }
  return {
    slug,
    name: getString(fd, "name"),
    description: getString(fd, "description"),
    status,
    cover_url: getOptional(fd, "cover_url"),
    cover_alt: getOptional(fd, "cover_alt"),
    case_study_slug: getOptional(fd, "case_study_slug"),
    intern_role_description: getStringArray(fd, "intern_role_description"),
    intern_learnings: getStringArray(fd, "intern_learnings"),
  };
}

export async function createProduct(
  _prev: { error?: string } | undefined,
  fd: FormData
): Promise<{ error?: string }> {
  let payload;
  try {
    payload = buildPayload(fd);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Invalid input" };
  }
  const { error } = await adminSupabase().from("products").insert(payload);
  if (error) return { error: error.message };
  revalidatePath("/admin/products");
  revalidatePath("/labs");
  redirect(`/admin/products/${payload.slug}`);
}

export async function updateProduct(
  originalSlug: string,
  _prev: { error?: string } | undefined,
  fd: FormData
): Promise<{ error?: string }> {
  let payload;
  try {
    payload = buildPayload(fd);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Invalid input" };
  }
  const { error } = await adminSupabase()
    .from("products")
    .update(payload)
    .eq("slug", originalSlug);
  if (error) return { error: error.message };
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${payload.slug}`);
  revalidatePath("/labs");
  if (originalSlug !== payload.slug) {
    redirect(`/admin/products/${payload.slug}`);
  }
  return {};
}

export async function deleteProduct(fd: FormData): Promise<void> {
  const slug = getString(fd, "slug");
  if (!slug) throw new Error("slug missing");
  const { error } = await adminSupabase()
    .from("products")
    .delete()
    .eq("slug", slug);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/labs");
  redirect("/admin/products");
}
