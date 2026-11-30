import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema.js";

declare const process: { env: { DB_URL: string } };

export const db = drizzle(neon(process.env.DB_URL!), { schema });
