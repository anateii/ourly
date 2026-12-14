import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Dev: `vercel env pull` writes .env.local (.env still works).
// Prod: `npm run db:migrate:prod` sets DB_TARGET and reads .env.production.local
// (`npx vercel env pull .env.production.local --environment=production`).
const production = process.env.DB_TARGET === "production";
config({
  path: production ? [".env.production.local"] : [".env.local", ".env"],
  quiet: true,
});

// Migrations should skip Neon's connection pooler when an unpooled URL exists.
const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
if (production && !url) {
  throw new Error(
    "No DATABASE_URL in .env.production.local. Run: npx vercel env pull .env.production.local --environment=production",
  );
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dbCredentials: { url: url! },
});
