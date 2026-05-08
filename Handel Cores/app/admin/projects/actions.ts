"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { adminSupabase } from "@/lib/admin/supabase";
import {
  getBool,
  getJson,
  getNumber,
  getOptional,
  getString,
  getStringArray,
  slugify,
} from "@/lib/admin/parse";

type Built = { label: string; body: string };
type GalleryItem = { url: string; alt: string };
type Metric = { value: string; label: string };

function buildPayload(fd: FormData) {
  const slug = slugify(getString(fd, "slug") || getString(fd, "name"));
  const arm = getString(fd, "arm");
  const status = getString(fd, "status");
  const year = getNumber(fd, "year");
  const featured = getBool(fd, "featured");

  if (!slug) throw new Error("slug or name is required");
  if (!getString(fd, "name")) throw new Error("name is required");
  if (!getString(fd, "description")) throw new Error("description is required");
  if (!arm || !["Core Studios", "Core Labs"].includes(arm)) {
    throw new Error("arm must be Core Studios or Core Labs");
  }
  if (!status || !["Live", "Building", "Completed"].includes(status)) {
    throw new Error("status must be Live, Building, or Completed");
  }
  if (year === null) throw new Error("year is required");

  return {
    slug,
    name: getString(fd, "name"),
    tagline: getOptional(fd, "tagline"),
    description: getString(fd, "description"),
    arm,
    status,
    year,
    featured,
    featured_order: featured ? getNumber(fd, "featured_order") : null,
    tech: getStringArray(fd, "tech"),
    cover_url: getOptional(fd, "cover_url"),
    cover_alt: getOptional(fd, "cover_alt"),
    hero_url: getOptional(fd, "hero_url"),
    hero_alt: getOptional(fd, "hero_alt"),
    problem: getOptional(fd, "problem"),
    constraints: getStringArray(fd, "constraints"),
    approach: getOptional(fd, "approach"),
    built: (getJson<Built[]>(fd, "built") ?? []) as Built[],
    gallery: (getJson<GalleryItem[]>(fd, "gallery") ?? []) as GalleryItem[],
    hard_parts: getOptional(fd, "hard_parts"),
    outcome: getOptional(fd, "outcome"),
    metrics: (getJson<Metric[]>(fd, "metrics") ?? []) as Metric[],
    next_slug: getOptional(fd, "next_slug"),
  };
}

export async function createProject(
  _prev: { error?: string } | undefined,
  fd: FormData
): Promise<{ error?: string }> {
  let payload;
  try {
    payload = buildPayload(fd);
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Invalid input",
    };
  }

  const { error } = await adminSupabase().from("projects").insert(payload);
  if (error) return { error: error.message };

  revalidatePath("/admin/projects");
  revalidatePath("/work");
  redirect(`/admin/projects/${payload.slug}`);
}

export async function updateProject(
  originalSlug: string,
  _prev: { error?: string } | undefined,
  fd: FormData
): Promise<{ error?: string }> {
  let payload;
  try {
    payload = buildPayload(fd);
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Invalid input",
    };
  }

  const { error } = await adminSupabase()
    .from("projects")
    .update(payload)
    .eq("slug", originalSlug);
  if (error) return { error: error.message };

  revalidatePath("/admin/projects");
  revalidatePath(`/admin/projects/${payload.slug}`);
  revalidatePath("/work");
  revalidatePath(`/work/${payload.slug}`);
  if (originalSlug !== payload.slug) {
    redirect(`/admin/projects/${payload.slug}`);
  }
  return {};
}

export async function deleteProject(fd: FormData): Promise<void> {
  const slug = getString(fd, "slug");
  if (!slug) throw new Error("slug missing");
  const { error } = await adminSupabase()
    .from("projects")
    .delete()
    .eq("slug", slug);
  if (error) throw new Error(error.message);
  revalidatePath("/admin/projects");
  revalidatePath("/work");
  redirect("/admin/projects");
}
