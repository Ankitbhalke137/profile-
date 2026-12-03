-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Content tables
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  tagline VARCHAR(300) NOT NULL,
  description TEXT NOT NULL,
  year VARCHAR(4) NOT NULL,
  category VARCHAR(50) NOT NULL,
  stack JSONB NOT NULL DEFAULT '[]',
  highlights JSONB NOT NULL DEFAULT '[]',
  challenge TEXT NOT NULL,
  live_url VARCHAR(500),
  source_url VARCHAR(500) NOT NULL,
  visual VARCHAR(50),
  span VARCHAR(50),
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  id SERIAL PRIMARY KEY,
  key VARCHAR(100) NOT NULL UNIQUE,
  value JSONB NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS skill_groups (
  id SERIAL PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  icon VARCHAR(50) NOT NULL,
  skills JSONB NOT NULL DEFAULT '[]',
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS experience (
  id SERIAL PRIMARY KEY,
  role VARCHAR(200) NOT NULL,
  company VARCHAR(200) NOT NULL,
  location VARCHAR(200) NOT NULL,
  period VARCHAR(100) NOT NULL,
  summary TEXT NOT NULL,
  points JSONB NOT NULL DEFAULT '[]',
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS education (
  id SERIAL PRIMARY KEY,
  school VARCHAR(200) NOT NULL,
  degree VARCHAR(200) NOT NULL,
  period VARCHAR(100) NOT NULL,
  location VARCHAR(100) NOT NULL,
  detail TEXT NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS stats (
  id SERIAL PRIMARY KEY,
  value VARCHAR(50) NOT NULL,
  label VARCHAR(100) NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS nav_links (
  id SERIAL PRIMARY KEY,
  label VARCHAR(100) NOT NULL,
  href VARCHAR(200) NOT NULL,
  "order" INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS linkedin_posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  linkedin_url VARCHAR(500),
  posted_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS github_sync_log (
  id SERIAL PRIMARY KEY,
  synced_at TIMESTAMP NOT NULL DEFAULT NOW(),
  repos_found INTEGER NOT NULL DEFAULT 0,
  repos_inserted INTEGER NOT NULL DEFAULT 0,
  status VARCHAR(50) NOT NULL
);

-- Images table (stored as base64 text in Neon)
CREATE TABLE IF NOT EXISTS images (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  size INTEGER NOT NULL,
  data TEXT NOT NULL,
  alt_text VARCHAR(255),
  project_id INTEGER REFERENCES projects(id) ON DELETE CASCADE,
  uploaded_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_images_project_id ON images(project_id);
CREATE INDEX IF NOT EXISTS idx_linkedin_posts_posted_at ON linkedin_posts(posted_at);
CREATE INDEX IF NOT EXISTS idx_skill_groups_order ON skill_groups("order");
CREATE INDEX IF NOT EXISTS idx_experience_order ON experience("order");
CREATE INDEX IF NOT EXISTS idx_education_order ON education("order");
CREATE INDEX IF NOT EXISTS idx_stats_order ON stats("order");
CREATE INDEX IF NOT EXISTS idx_nav_links_order ON nav_links("order");

SELECT 'Tables created successfully!' as message;
