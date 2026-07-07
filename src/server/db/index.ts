import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

// Reuse the client across HMR reloads in dev and keep it serverless-friendly:
// `prepare: false` is required behind transaction-mode poolers (PgBouncer,
// Supabase/Neon pooled URLs) that Vercel deployments commonly use.
const globalForDb = globalThis as unknown as {
  client?: ReturnType<typeof postgres>;
};

const client =
  globalForDb.client ??
  postgres(process.env.DATABASE_URL!, { prepare: false });

if (process.env.NODE_ENV !== "production") {
  globalForDb.client = client;
}

export const db = drizzle(client, { schema });
