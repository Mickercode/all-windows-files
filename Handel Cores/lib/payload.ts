// Frontend data layer.
//
// Functions here are the only place page components reach for project /
// product / role / team data. They wrap the Supabase Postgres client.
//
// Server-side only. Uses the service role key to bypass RLS, which is fine
// because every call is from a server component or route handler.
//
// If env vars are missing, every fetcher returns empty/null so dev still
// renders.

import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type ProjectArm = "Core Studios" | "Core Labs";
export type ProjectStatus = "Live" | "Building" | "Completed";

type Img = { src: string; alt: string };

export type ProjectSummary = {
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  arm: ProjectArm;
  status: ProjectStatus;
  year: number;
  tech: string[];
  cover?: Img;
};

export type CaseStudy = ProjectSummary & {
  hero?: Img;
  problem?: string;
  constraints?: string[];
  approach?: string;
  built?: { label: string; body: string }[];
  gallery?: Img[];
  hardParts?: string;
  outcome?: string;
  metrics?: { value: string; label: string }[];
  nextSlug?: string;
};

export type Role = {
  slug: string;
  title: string;
  product: string;
  stipend: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  statement?: string;
  photo?: Img;
};

let cached: SupabaseClient | null = null;
let initFailed = false;

function getClient(): SupabaseClient | null {
  if (initFailed) return null;
  if (cached) return cached;

  const url = process.env.SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    initFailed = true;
    return null;
  }

  cached = createClient(url, key, {
    auth: { persistSession: false },
  });
  return cached;
}

// ----- Mappers (DB row -> typed shape) -----

type AnyRow = Record<string, unknown>;

function img(url: unknown, alt: unknown): Img | undefined {
  if (typeof url !== "string" || !url) return undefined;
  return { src: url, alt: typeof alt === "string" ? alt : "" };
}

function strArray(v: unknown): string[] {
  if (!v) return [];
  if (Array.isArray(v))
    return v.filter((s): s is string => typeof s === "string");
  return [];
}

function rowToProject(row: AnyRow): ProjectSummary {
  return {
    slug: String(row.slug ?? ""),
    name: String(row.name ?? ""),
    tagline: typeof row.tagline === "string" ? row.tagline : undefined,
    description: String(row.description ?? ""),
    arm: row.arm as ProjectArm,
    status: row.status as ProjectStatus,
    year: typeof row.year === "number" ? row.year : 0,
    tech: strArray(row.tech),
    cover: img(row.cover_url, row.cover_alt),
  };
}

function rowToCaseStudy(row: AnyRow): CaseStudy {
  const builtRaw = Array.isArray(row.built) ? (row.built as AnyRow[]) : [];
  const built = builtRaw
    .map((b) => ({
      label: typeof b.label === "string" ? b.label : "",
      body: typeof b.body === "string" ? b.body : "",
    }))
    .filter((b) => b.label && b.body);

  const galleryRaw = Array.isArray(row.gallery)
    ? (row.gallery as AnyRow[])
    : [];
  const gallery = galleryRaw
    .map((g) => img(g.url, g.alt))
    .filter((g): g is Img => Boolean(g));

  const metricsRaw = Array.isArray(row.metrics)
    ? (row.metrics as AnyRow[])
    : [];
  const metrics = metricsRaw
    .map((m) => ({
      value: typeof m.value === "string" ? m.value : "",
      label: typeof m.label === "string" ? m.label : "",
    }))
    .filter((m) => m.value && m.label);

  return {
    ...rowToProject(row),
    hero: img(row.hero_url, row.hero_alt),
    problem: typeof row.problem === "string" ? row.problem : undefined,
    constraints: strArray(row.constraints),
    approach: typeof row.approach === "string" ? row.approach : undefined,
    built: built.length > 0 ? built : undefined,
    gallery: gallery.length > 0 ? gallery : undefined,
    hardParts: typeof row.hard_parts === "string" ? row.hard_parts : undefined,
    outcome: typeof row.outcome === "string" ? row.outcome : undefined,
    metrics: metrics.length > 0 ? metrics : undefined,
    nextSlug: typeof row.next_slug === "string" ? row.next_slug : undefined,
  };
}

// ----- Fetchers -----

export async function getAllProjects(): Promise<ProjectSummary[]> {
  const client = getClient();
  if (!client) return [];
  const { data, error } = await client
    .from("projects")
    .select(
      "slug,name,tagline,description,arm,status,year,tech,cover_url,cover_alt"
    )
    .order("year", { ascending: false });
  if (error || !data) return [];
  return data.map(rowToProject);
}

export async function getFeaturedProjects(): Promise<ProjectSummary[]> {
  const client = getClient();
  if (!client) return [];
  const { data, error } = await client
    .from("projects")
    .select(
      "slug,name,tagline,description,arm,status,year,tech,cover_url,cover_alt"
    )
    .eq("featured", true)
    .order("featured_order", { ascending: true })
    .limit(6);
  if (error || !data) return [];
  return data.map(rowToProject);
}

export async function getProjectSlugs(): Promise<string[]> {
  const client = getClient();
  if (!client) return [];
  const { data, error } = await client.from("projects").select("slug");
  if (error || !data) return [];
  return data
    .map((d) => (d as AnyRow).slug)
    .filter((s): s is string => typeof s === "string");
}

export async function getProjectBySlug(
  slug: string
): Promise<CaseStudy | null> {
  const client = getClient();
  if (!client) return null;
  const { data, error } = await client
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return null;
  return rowToCaseStudy(data as AnyRow);
}

export async function getNextProject(
  slug: string
): Promise<ProjectSummary | null> {
  const client = getClient();
  if (!client) return null;
  const current = await client
    .from("projects")
    .select("next_slug")
    .eq("slug", slug)
    .maybeSingle();
  const nextSlug = (current.data as AnyRow | null)?.next_slug;
  if (typeof nextSlug !== "string" || !nextSlug) return null;

  const { data, error } = await client
    .from("projects")
    .select(
      "slug,name,tagline,description,arm,status,year,tech,cover_url,cover_alt"
    )
    .eq("slug", nextSlug)
    .maybeSingle();
  if (error || !data) return null;
  return rowToProject(data as AnyRow);
}

export async function getOpenRoles(): Promise<Role[]> {
  const client = getClient();
  if (!client) return [];
  const { data, error } = await client
    .from("roles")
    .select("slug,title,stipend,product_slug,products(name)")
    .eq("open", true);
  if (error || !data) return [];
  return data.map((row) => {
    const r = row as AnyRow;
    const products = r.products as AnyRow | null;
    const productName =
      products && typeof products.name === "string" ? products.name : "";
    return {
      slug: String(r.slug ?? ""),
      title: String(r.title ?? ""),
      product: productName,
      stipend: String(r.stipend ?? ""),
    };
  });
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const client = getClient();
  if (!client) return [];
  const { data, error } = await client
    .from("team")
    .select("slug,name,role,statement,photo_url,photo_alt")
    .eq("active", true)
    .order("order_index", { ascending: true });
  if (error || !data) return [];
  return data.map((row) => {
    const r = row as AnyRow;
    return {
      slug: String(r.slug ?? ""),
      name: String(r.name ?? ""),
      role: String(r.role ?? ""),
      statement:
        typeof r.statement === "string" ? r.statement : undefined,
      photo: img(r.photo_url, r.photo_alt),
    };
  });
}

export async function recordSubmission(payload: AnyRow): Promise<void> {
  const client = getClient();
  if (!client) return;
  const { error } = await client.from("submissions").insert({
    form_type: String(payload.formType ?? "general-contact"),
    name: typeof payload.name === "string" ? payload.name : null,
    email: typeof payload.email === "string" ? payload.email : null,
    company: typeof payload.company === "string" ? payload.company : null,
    subject: typeof payload.subject === "string" ? payload.subject : null,
    payload,
    status: "new",
  });
  if (error) {
    console.error("[recordSubmission] insert failed:", error.message);
  }
}
