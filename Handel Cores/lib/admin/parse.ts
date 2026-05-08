// FormData helpers for admin server actions.
//
// Forms post simple primitives. Arrays of strings come as one-per-line
// textareas. Arrays of objects come as JSON textareas.

export function getString(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export function getOptional(fd: FormData, key: string): string | null {
  const v = getString(fd, key);
  return v === "" ? null : v;
}

export function getNumber(fd: FormData, key: string): number | null {
  const v = getString(fd, key);
  if (v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function getBool(fd: FormData, key: string): boolean {
  const v = fd.get(key);
  return v === "on" || v === "true" || v === "1";
}

// Newline-separated textarea -> string[]
export function getStringArray(fd: FormData, key: string): string[] {
  const v = getString(fd, key);
  if (!v) return [];
  return v
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// JSON textarea -> any. Returns null for empty input. Throws on malformed.
export function getJson<T = unknown>(
  fd: FormData,
  key: string
): T | null {
  const v = getString(fd, key);
  if (!v) return null;
  try {
    return JSON.parse(v) as T;
  } catch (err) {
    throw new Error(
      `${key} is not valid JSON: ${err instanceof Error ? err.message : "parse error"}`
    );
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
