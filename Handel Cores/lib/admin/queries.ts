import "server-only";
import { adminSupabase } from "./supabase";

// Admin sees ALL rows regardless of `featured` / `active` / `open` flags.
// These are used in admin list views.

export type ProjectRow = {
  id: string;
  slug: string;
  name: string;
  arm: "Core Studios" | "Core Labs";
  status: "Live" | "Building" | "Completed";
  year: number;
  featured: boolean;
  featured_order: number | null;
  description: string;
  tagline: string | null;
  tech: string[];
  cover_url: string | null;
  cover_alt: string | null;
  hero_url: string | null;
  hero_alt: string | null;
  problem: string | null;
  constraints: string[];
  approach: string | null;
  built: { label: string; body: string }[];
  gallery: { url: string; alt: string }[];
  hard_parts: string | null;
  outcome: string | null;
  metrics: { value: string; label: string }[];
  next_slug: string | null;
  created_at: string;
  updated_at: string;
};

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  status: "Live" | "Building";
  cover_url: string | null;
  cover_alt: string | null;
  case_study_slug: string | null;
  intern_role_description: string[];
  intern_learnings: string[];
  created_at: string;
  updated_at: string;
};

export type RoleRow = {
  id: string;
  slug: string;
  title: string;
  product_slug: string | null;
  stipend: string;
  cohort: string | null;
  description: string | null;
  responsibilities: string[];
  requirements: string[];
  open: boolean;
  created_at: string;
  updated_at: string;
};

export type TeamRow = {
  id: string;
  slug: string;
  name: string;
  role: string;
  order_index: number;
  statement: string | null;
  photo_url: string | null;
  photo_alt: string | null;
  linkedin: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
};

export type SubmissionRow = {
  id: string;
  form_type: "studios-intake" | "programme-apply" | "general-contact";
  name: string | null;
  email: string | null;
  company: string | null;
  subject: string | null;
  payload: Record<string, unknown>;
  status: "new" | "read" | "replied" | "closed";
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export async function listProjects(): Promise<ProjectRow[]> {
  const { data, error } = await adminSupabase()
    .from("projects")
    .select("*")
    .order("year", { ascending: false })
    .order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as ProjectRow[];
}

export async function getProject(slug: string): Promise<ProjectRow | null> {
  const { data, error } = await adminSupabase()
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data ?? null) as ProjectRow | null;
}

export async function listProducts(): Promise<ProductRow[]> {
  const { data, error } = await adminSupabase()
    .from("products")
    .select("*")
    .order("name", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as ProductRow[];
}

export async function getProduct(slug: string): Promise<ProductRow | null> {
  const { data, error } = await adminSupabase()
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data ?? null) as ProductRow | null;
}

export async function listRoles(): Promise<RoleRow[]> {
  const { data, error } = await adminSupabase()
    .from("roles")
    .select("*")
    .order("title", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as RoleRow[];
}

export async function getRole(slug: string): Promise<RoleRow | null> {
  const { data, error } = await adminSupabase()
    .from("roles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data ?? null) as RoleRow | null;
}

export async function listTeam(): Promise<TeamRow[]> {
  const { data, error } = await adminSupabase()
    .from("team")
    .select("*")
    .order("order_index", { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as TeamRow[];
}

export async function getTeamMember(slug: string): Promise<TeamRow | null> {
  const { data, error } = await adminSupabase()
    .from("team")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data ?? null) as TeamRow | null;
}

export async function listSubmissions(): Promise<SubmissionRow[]> {
  const { data, error } = await adminSupabase()
    .from("submissions")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as SubmissionRow[];
}

export async function getSubmission(id: string): Promise<SubmissionRow | null> {
  const { data, error } = await adminSupabase()
    .from("submissions")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data ?? null) as SubmissionRow | null;
}

export async function getDashboardCounts(): Promise<{
  projects: number;
  products: number;
  roles: number;
  team: number;
  submissionsNew: number;
  submissionsTotal: number;
}> {
  const sb = adminSupabase();
  const tables = ["projects", "products", "roles", "team"] as const;
  const results = await Promise.all(
    tables.map((t) =>
      sb.from(t).select("*", { count: "exact", head: true })
    )
  );
  const submissionsTotal = await sb
    .from("submissions")
    .select("*", { count: "exact", head: true });
  const submissionsNew = await sb
    .from("submissions")
    .select("*", { count: "exact", head: true })
    .eq("status", "new");
  return {
    projects: results[0].count ?? 0,
    products: results[1].count ?? 0,
    roles: results[2].count ?? 0,
    team: results[3].count ?? 0,
    submissionsTotal: submissionsTotal.count ?? 0,
    submissionsNew: submissionsNew.count ?? 0,
  };
}
