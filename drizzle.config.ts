import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// `vercel env pull` writes .env.local; .env still works if that's what you have.
config({ path: [".env.local", ".env"], quiet: true });

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dbCredentials: { url: process.env.DATABASE_URL! },
});
