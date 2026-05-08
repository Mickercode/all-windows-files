"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminSupabase } from "@/lib/admin/supabase";
import {
  getBool,
  getOptional,
  getString,
  getStringArray,
  slugify,
} from "@/lib/admin/parse";

function buildPayload(fd: FormData) {
  const slug = slugify(getString(fd, "slug") || getString(fd, "title"));
  if (!slug) throw new Error("slug or title is required");
  if (!getString(fd, "title")) throw new Error("title is required");
  if (!getString(fd, "stipend")) throw new Error("stipend is required");
  return {
    slug,
    title: getString(fd, "title"),
    product_slug: getOptional(fd, "product_slug"),
    stipend: getString(fd, "stipend"),
    cohort: getOptional(fd, "cohort"),
    description: getOptional(fd, "description"),
    responsibilities: getStringArray(fd, "responsibilities"),
    requirements: getStringArray(fd, "requirements"),
    open: getBool(fd, "open"),
  };
}

export async function createRole(
  _prev: { error?: string } | undefined,
  fd: FormData
): Promise<{ error?: string }> {
  let payload;
  try {
    payload = buildPayload(fd);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Invalid input" };
  }
  const { error } = await adminSupabase().from("roles").insert(payload);
  if (error) return { error: error.message };
  revalidatePath("/admin/roles");
  revalidatePath("/programme");
  redirect(`/admin/roles/${payload.slug}`);
}

export async function updateRole(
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
    .from("roles")
    .update(payload)
    .eq("slug", originalSlug);
  if (error) return { error: error.message };
  revalidatePath("/admin/roles");
  revalidatePath(`/admin/roles/${payload.slug}`);
  revalidatePath("/programme");
  if (originalSlug !== payload.slug) {
    redirect(`/admin/roles/${payload.slug}`);
  }
  return {};
}

export async function deleteRole(fd: FormData): Promise<void> {
  const slug = getString(fd, "slug");
  if (!slug) throw new Error("slug missing");
  const { error } = await adminSupabase()
    .from("roles")
    .delete()
    .eq("slug", slug);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/roles");
  revalidatePath("/programme");
  redirect("/admin/roles");
}
