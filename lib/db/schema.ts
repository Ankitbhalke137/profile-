import {
  varchar,
  text,
  timestamp,
  pgTable,
  jsonb,
  boolean,
  integer,
  serial,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

/* ------------------------------------------------------------------ */
/*  Content tables                                                    */
/* ------------------------------------------------------------------ */

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  tagline: varchar("tagline", { length: 300 }).notNull(),
  description: text("description").notNull(),
  year: varchar("year", { length: 4 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  stack: jsonb("stack").$type<string[]>().notNull().default([]),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  challenge: text("challenge").notNull(),
  liveUrl: varchar("live_url", { length: 500 }),
  sourceUrl: varchar("source_url", { length: 500 }).notNull(),
  visual: varchar("visual", { length: 50 }),
  span: varchar("span", { length: 50 }),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const skillGroups = pgTable("skill_groups", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  icon: varchar("icon", { length: 50 }).notNull(),
  skills: jsonb("skills").$type<string[]>().notNull().default([]),
  order: integer("order").notNull().default(0),
});

export const experience = pgTable("experience", {
  id: serial("id").primaryKey(),
  role: varchar("role", { length: 200 }).notNull(),
  company: varchar("company", { length: 200 }).notNull(),
  location: varchar("location", { length: 200 }).notNull(),
  period: varchar("period", { length: 100 }).notNull(),
  summary: text("summary").notNull(),
  points: jsonb("points").$type<string[]>().notNull().default([]),
  order: integer("order").notNull().default(0),
});

export const education = pgTable("education", {
  id: serial("id").primaryKey(),
  school: varchar("school", { length: 200 }).notNull(),
  degree: varchar("degree", { length: 200 }).notNull(),
  period: varchar("period", { length: 100 }).notNull(),
  location: varchar("location", { length: 100 }).notNull(),
  detail: text("detail").notNull(),
  order: integer("order").notNull().default(0),
});

export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  value: varchar("value", { length: 50 }).notNull(),
  label: varchar("label", { length: 100 }).notNull(),
  order: integer("order").notNull().default(0),
});

export const navLinks = pgTable("nav_links", {
  id: serial("id").primaryKey(),
  label: varchar("label", { length: 100 }).notNull(),
  href: varchar("href", { length: 200 }).notNull(),
  order: integer("order").notNull().default(0),
});

export const linkedinPosts = pgTable("linkedin_posts", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  content: text("content").notNull(),
  linkedinUrl: varchar("linkedin_url", { length: 500 }),
  postedAt: timestamp("posted_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const githubSyncLog = pgTable("github_sync_log", {
  id: serial("id").primaryKey(),
  syncedAt: timestamp("synced_at").defaultNow().notNull(),
  reposFound: integer("repos_found").notNull().default(0),
  reposInserted: integer("repos_inserted").notNull().default(0),
  status: varchar("status", { length: 50 }).notNull(),
});

/* ------------------------------------------------------------------ */
/*  Images (stored in Neon as bytea)                                  */
/* ------------------------------------------------------------------ */

export const images = pgTable("images", {
  id: serial("id").primaryKey(),
  filename: varchar("filename", { length: 255 }).notNull(),
  mimeType: varchar("mime_type", { length: 100 }).notNull(),
  size: integer("size").notNull(),
  data: text("data").notNull(),
  altText: varchar("alt_text", { length: 255 }),
  projectId: integer("project_id").references(() => projects.id, {
    onDelete: "cascade",
  }),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

/* ------------------------------------------------------------------ */
/*  Relations                                                         */
/* ------------------------------------------------------------------ */

export const projectRelations = relations(projects, ({ many }) => ({
  images: many(images),
}));

export const imageRelations = relations(images, ({ one }) => ({
  project: one(projects, {
    fields: [images.projectId],
    references: [projects.id],
  }),
}));
