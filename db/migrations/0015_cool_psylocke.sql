ALTER TYPE "public"."goal_category" ADD VALUE 'visit';--> statement-breakpoint
ALTER TABLE "goals" ADD COLUMN "traveller_user_id" text;