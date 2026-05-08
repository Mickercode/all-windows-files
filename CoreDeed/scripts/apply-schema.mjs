// One-shot schema applier for the hosted Supabase project.
// Reads supabase/schema.sql and runs it against the direct Postgres
// connection. Credentials come from env vars to keep them out of source.
//
//   Usage (PowerShell):
//     $env:PGHOST="db.<ref>.supabase.co"; $env:PGPASSWORD="***"; node scripts/apply-schema.mjs
//
//   Usage (bash):
//     PGHOST=db.<ref>.supabase.co PGPASSWORD=*** node scripts/apply-schema.mjs
//
// Requires: `npm install pg` (already in devDependencies).

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import pg from "pg";

const { Client } = pg;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.join(__dirname, "..", "supabase", "schema.sql");

const host = process.env.PGHOST;
const password = process.env.PGPASSWORD;
const port = Number(process.env.PGPORT ?? 5432);
const user = process.env.PGUSER ?? "postgres";
const database = process.env.PGDATABASE ?? "postgres";

if (!host || !password) {
  console.error(
    "Missing PGHOST or PGPASSWORD in the environment. Refusing to run.",
  );
  process.exit(1);
}

const sql = await readFile(schemaPath, "utf-8");
console.log(`Read ${sql.length.toLocaleString()} bytes from ${schemaPath}`);

const client = new Client({
  host,
  port,
  user,
  password,
  database,
  ssl: { rejectUnauthorized: false },
});

const started = Date.now();
try {
  await client.connect();
  console.log(`Connected to ${host}:${port}/${database} as ${user}`);
  await client.query(sql);
  console.log(`Schema applied in ${((Date.now() - started) / 1000).toFixed(1)}s`);

  // Verify: count tables in public schema.
  const { rows } = await client.query(
    "select count(*)::int as n from information_schema.tables where table_schema = 'public'",
  );
  console.log(`public schema now has ${rows[0].n} tables`);

  const seed = await client.query(
    "select id, name from developers where id = $1",
    ["11111111-1111-1111-1111-111111111111"],
  );
  console.log(
    seed.rows.length
      ? `Seed developer present: ${seed.rows[0].name}`
      : "Seed developer NOT found — investigate.",
  );
} catch (err) {
  console.error("Apply failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
} finally {
  await client.end();
}
