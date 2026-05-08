"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminSupabase } from "@/lib/admin/supabase";
import {
  getBool,
  getNumber,
  getOptional,
  getString,
  slugify,
} from "@/lib/admin/parse";

function buildPayload(fd: FormData) {
  const slug = slugify(getString(fd, "slug") || getString(fd, "name"));
  if (!slug) throw new Error("slug or name is required");
  if (!getString(fd, "name")) throw new Error("name is required");
  if (!getString(fd, "role")) throw new Error("role is required");
  return {
    slug,
    name: getString(fd, "name"),
    role: getString(fd, "role"),
    order_index: getNumber(fd, "order_index") ?? 100,
    statement: getOptional(fd, "statement"),
    photo_url: getOptional(fd, "photo_url"),
    photo_alt: getOptional(fd, "photo_alt"),
    linkedin: getOptional(fd, "linkedin"),
    active: getBool(fd, "active"),
  };
}

export async function createTeamMember(
  _prev: { error?: string } | undefined,
  fd: FormData
): Promise<{ error?: string }> {
  let payload;
  try {
    payload = buildPayload(fd);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Invalid input" };
  }
  const { error } = await adminSupabase().from("team").insert(payload);
  if (error) return { error: error.message };
  revalidatePath("/admin/team");
  revalidatePath("/about");
  redirect(`/admin/team/${payload.slug}`);
}

export async function updateTeamMember(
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
    .from("team")
    .update(payload)
    .eq("slug", originalSlug);
  if (error) return { error: error.message };
  revalidatePath("/admin/team");
  revalidatePath(`/admin/team/${payload.slug}`);
  revalidatePath("/about");
  if (originalSlug !== payload.slug) {
    redirect(`/admin/team/${payload.slug}`);
  }
  return {};
}

export async function deleteTeamMember(fd: FormData): Promise<void> {
  const slug = getString(fd, "slug");
  if (!slug) throw new Error("slug missing");
  const { error } = await adminSupabase()
    .from("team")
    .delete()
    .eq("slug", slug);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/team");
  revalidatePath("/about");
  redirect("/admin/team");
}
