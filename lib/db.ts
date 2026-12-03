import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/lib/db/schema";

let _db: ReturnType<typeof drizzle> | null = null;
let _dbError: Error | null = null;

export function db() {
  if (!_db && !_dbError) {
    if (
      !process.env.DATABASE_URL ||
      process.env.DATABASE_URL.includes("your_neon")
    ) {
      _dbError = new Error("DATABASE_URL not configured");
      throw _dbError;
    }
    try {
      const sql = neon(process.env.DATABASE_URL);
      _db = drizzle(sql, { schema });
    } catch (err) {
      _dbError =
        err instanceof Error ? err : new Error("Database connection failed");
      throw _dbError;
    }
  }
  if (_dbError) throw _dbError;
  return _db!;
}

export async function runMigrations() {
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("your_neon")) {
    console.warn("Skipping migrations: DATABASE_URL not set");
    return;
  }
}
