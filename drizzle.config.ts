// drizzle-kit config for Neon (PostgreSQL)
// Run: npx drizzle-kit migrate

export default {
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  driver: "pg",
  dbCredentials: {
    connectionString: process.env.DATABASE_URL!,
  },
};
