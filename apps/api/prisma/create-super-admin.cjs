/**
 * One-time trusted server-side script to promote an existing Supabase Auth user
 * to SUPER_ADMIN inside public."Profile".
 *
 * Usage:
 *   node apps/api/prisma/create-super-admin.cjs <AUTH_USER_UUID> <EMAIL> "<FULL_NAME>"
 */
const path = require("path");
const dotenv = require("dotenv");
const { Client } = require("pg");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

async function main() {
  const [userId, email, fullName] = process.argv.slice(2);
  if (!userId || !email || !fullName) {
    console.error('Usage: node create-super-admin.cjs <AUTH_USER_UUID> <EMAIL> "<FULL_NAME>"');
    process.exit(1);
  }

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();
  await client.query(
    `INSERT INTO public."Profile" (id, "fullName", email, role, active)
     VALUES ($1, $2, $3, 'SUPER_ADMIN', true)
     ON CONFLICT (id) DO UPDATE
     SET role = 'SUPER_ADMIN', active = true, "fullName" = EXCLUDED."fullName", "updatedAt" = now()`,
    [userId, fullName, email],
  );
  console.log(`SUPER_ADMIN profile ready for ${email}`);
  await client.end();
}

main().catch((err) => {
  console.error("Failed to create super admin:", err.message);
  process.exit(1);
});
