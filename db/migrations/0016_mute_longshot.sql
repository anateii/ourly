ALTER TABLE "goals" ADD COLUMN "started_at" timestamp with time zone;--> statement-breakpoint
-- The goal on Home today counts as started.
UPDATE "goals" SET "started_at" = now() WHERE "featured";
