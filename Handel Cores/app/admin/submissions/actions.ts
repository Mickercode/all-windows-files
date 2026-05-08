"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminSupabase } from "@/lib/admin/supabase";
import { getOptional, getString } from "@/lib/admin/parse";

const ALLOWED_STATUSES = ["new", "read", "replied", "closed"] as const;

export async function updateSubmission(
  id: string,
  _prev: { error?: string } | undefined,
  fd: FormData
): Promise<{ error?: string }> {
  const status = getString(fd, "status");
  const notes = getOptional(fd, "notes");
  if (!ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])) {
    return { error: "Invalid status." };
  }
  const { error } = await adminSupabase()
    .from("submissions")
    .update({ status, notes })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/submissions");
  revalidatePath(`/admin/submissions/${id}`);
  revalidatePath("/admin");
  return {};
}

export async function deleteSubmission(fd: FormData): Promise<void> {
  const id = getString(fd, "id");
  if (!id) throw new Error("id missing");
  const { error } = await adminSupabase()
    .from("submissions")
    .delete()
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
  redirect("/admin/submissions");
}
