const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");
const { Client } = require("pg");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing in apps/api/.env");
  }

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();
  console.log("Connected to Supabase PostgreSQL!");

  const sql = fs.readFileSync(path.resolve(__dirname, "init-schema.sql"), "utf8");
  await client.query(sql);
  console.log("Schema + RLS + Indexes + Seed + Storage Buckets applied successfully!");

  const tables = await client.query(
    "SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename",
  );
  console.log(`Public tables (${tables.rows.length}):`);
  console.table(tables.rows);

  const buckets = await client.query("SELECT id, public FROM storage.buckets ORDER BY id");
  console.log(`Storage buckets (${buckets.rows.length}):`);
  console.table(buckets.rows);

  const svc = await client.query('SELECT count(*) FROM public."Service"');
  const ind = await client.query('SELECT count(*) FROM public."Industry"');
  console.log(`Seeded Services: ${svc.rows[0].count} | Seeded Industries: ${ind.rows[0].count}`);

  await client.end();
}

main().catch((err) => {
  console.error("Migration error:", err.message);
  process.exit(1);
});
