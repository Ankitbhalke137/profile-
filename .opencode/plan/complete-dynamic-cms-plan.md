# Complete Dynamic CMS Plan — ankitbhalke Portfolio

**Owner:** Ankit Bhalke  
**Repo:** `ankitbhalke137/profile-`  
**Stack:** Next.js 16 + React 19 + Tailwind 4 + TypeScript  
**Database:** Neon (PostgreSQL via `@neondatabase/serverless` + Drizzle ORM)  
**Auth:** Better Auth  
**Deployment:** Vercel  
**Branch:** `feature/content-cms-plan`  
**Status:** Implementing

---

## 1. Architecture Overview

Every piece of content is now **dynamic** — nothing is hardcoded in JSON or TypeScript files.

```
┌─────────────────────────────────────────────────────────────┐
│                      Next.js 16 (App Router)                │
│  Server Components → fetch from Neon via Drizzle ORM        │
│  Server Actions → write to Neon (auth-protected)            │
└─────────────────────────────────────────────────────────────┘
                              │
          ┌──────────────────┴──────────────────┐
          │                                     │
   ┌──────▼───────┐                   ┌────────▼────────┐
   │   Neon DB    │                   │   Neon DB       │
   │ (PostgreSQL) │                   │ (Images bytea)  │
   └──────┬───────┘                   └─────────────────┘
          │
   ┌──────▼───────┐                   ┌────────▼────────┐
   │  GitHub API  │                   │  LinkedIn API   │
   │ auto-sync    │                   │ (manual/webhook)│
   └──────────────┘                   └─────────────────┘
```

### Content stored in Neon DB (all dynamic):
- Projects (title, description, stack, highlights, links, featured, order)
- Skills (groups + individual skills)
- Experience & Education
- Stats, nav links, site settings
- **Images/photos** stored as `bytea` (base64) in Neon with metadata

### Auto-fetch:
- **GitHub repos** — public API, auto-syncs repositories, stars, languages, descriptions
- **LinkedIn** — API is restricted; manual entry + optional webhook endpoint provided

---

## 2. Complete Phase Plan

### Phase 0 — Infrastructure & Auth (Database + Better Auth)
- [ ] Install `better-auth`, `@neondatabase/serverless`, `drizzle-orm`, `dotenv`
- [ ] Create `lib/db.ts` — Neon connection with lazy init (build-safe without DATABASE_URL)
- [ ] Create `lib/db/schema.ts` — Drizzle schema: projects, skills, experience, education, stats, navLinks, siteSettings, images
- [ ] Create `lib/auth.ts` — Better Auth with Neon adapter, email/password, session
- [ ] Create `middleware.ts` — protect `/admin` and `/login` routes
- [ ] Create `app/api/auth/[...all]/route.ts` — Better Auth handlers
- [ ] Create `app/login/page.tsx` — login page
- [ ] Update `.env.local` and `.env.example` with new vars
- [ ] `tsc --noEmit` passes; `next build` passes (without DATABASE_URL for now)

### Phase 1 — Database Content Layer (Replace JSON files)
- [ ] Create `lib/db/queries.ts` — all read queries (getProjects, getSite, getSkills, etc.)
- [ ] Create `lib/db/mutations.ts` — all write operations (createProject, updateProject, etc.)
- [ ] Image storage: `images` table with `bytea` data + metadata (filename, mimeType, size, alt, projectId)
- [ ] Create Server Actions: `createProjectAction`, `updateProjectAction`, `deleteProjectAction`, `uploadImageAction`
- [ ] All Server Actions require auth (check session cookie)
- [ ] Delete `/content/` JSON files and `lib/content/` layer
- [ ] Update `lib/data.ts` to re-export from DB queries (backwards compat)
- [ ] `tsc --noEmit` passes; `next build` passes

### Phase 2 — Dynamic Pages (Server Components fetch from DB)
- [ ] `app/page.tsx` — Home: fetches site, skills, experience, projects, stats from DB
- [ ] `app/projects/page.tsx` — Projects listing: dynamic from DB, filter by category
- [ ] `app/projects/[slug]/page.tsx` — Dynamic project case-study page from DB
- [ ] `app/resume/page.tsx` — Resume: fetches education + experience from DB
- [ ] All components (`Hero`, `About`, `Skills`, `Experience`, `Projects`, `Footer`) fetch from DB via Server Components
- [ ] No more `"use client"` just for data fetching — components receive props from server

### Phase 3 — GitHub Auto-Sync
- [ ] Create `app/api/github/sync/route.ts` — POST endpoint to sync repos from GitHub API
- [ ] Fetch `https://api.github.com/users/Ankitbhalke137/repos?per_page=100`
- [ ] Map GitHub repo fields → project fields:
  - `name` → title, `description` → tagline/description, `html_url` → sourceUrl
  - `homepage` → liveUrl, `language` → stack (primary), `stargazers_count` → stats
  - `updated_at` → updatedAt, `topics` → category/tags
- [ ] Cache GitHub API responses in Neon (`github_sync_log` table) to respect rate limits
- [ ] Create `app/api/github/sync` with auth protection (only admin can trigger)
- [ ] Add "Sync from GitHub" button in admin UI

### Phase 4 — LinkedIn Integration
- [ ] Create `app/api/linkedin/sync/route.ts` — webhook endpoint for LinkedIn posts
- [ ] **Reality check:** LinkedIn's API requires partnership approval for user posts. Personal access is extremely limited.
- [ ] Provide manual post entry in admin UI (title, content, date, LinkedIn URL)
- [ ] Create `linkedinPosts` table in Neon
- [ ] Add LinkedIn posts section in admin UI (CRUD for posts)
- [ ] Document that auto-fetch requires LinkedIn Partner API approval

### Phase 5 — Image Management in Neon
- [ ] `images` table: id, filename, mimeType, size, data (bytea), altText, projectId, uploadedAt
- [ ] `uploadImageAction` — Server Action accepts FormData with file, converts to base64/bytea, stores in Neon
- [ ] `getImage(slug)` — returns image data as base64 data URI for `` src
- [ ] Delete images when project is deleted (cascade or manual cleanup)
- [ ] Admin UI: image upload per project, image gallery

### Phase 6 — Admin UI (Full CMS)
- [ ] `/admin` dashboard: project list with stats, recent activity
- [ ] `/admin/projects/new` — create project with image upload
- [ ] `/admin/projects/[slug]/edit` — edit project
- [ ] `/admin/skills` — manage skill groups
- [ ] `/admin/experience` — manage experience/education
- [ ] `/admin/linkedin` — manage LinkedIn posts
- [ ] `/admin/github-sync` — trigger GitHub sync, view sync history
- [ ] All forms are Server Actions with auth checks
- [ ] Loading states, error messages, success toasts

### Phase 7 — QA Gate & Deployment
- [ ] Type check: `tsc --noEmit`
- [ ] Build: `next build` (works without DATABASE_URL via lazy init)
- [ ] Runtime check: with DATABASE_URL, all pages load from DB
- [ ] Auth check: `/admin` redirects to `/login` when unauthenticated
- [ ] GitHub sync: repos appear in admin after sync
- [ ] Image upload: photo appears on project page
- [ ] Deploy to Vercel with environment variables

---

## 3. Environment Variables

| Variable | Purpose | Required for |
|---|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string | DB read/write |
| `BETTER_AUTH_SECRET` | Better Auth signing secret (32+ chars) | Auth |
| `BETTER_AUTH_URL` | App URL (e.g. `http://localhost:3000`) | Auth callbacks |
| `GITHUB_TOKEN` | Optional GitHub API token (higher rate limit) | GitHub sync |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL | SEO/metadata |

---

## 4. Database Schema (Drizzle)

### Content tables (all in Neon):

```sql
-- Projects (core content)
projects: id, slug, title, tagline, description, year, category,
          stack (jsonb[]), highlights (jsonb[]), challenge,
          liveUrl, sourceUrl, visual, span, featured, createdAt, updatedAt

-- Skills
skillGroups: id, title, icon, skills (jsonb[]), order
experience: id, role, company, location, period, summary, points (jsonb[]), order
education: id, school, degree, period, location, detail, order
stats: id, value, label, order
navLinks: id, label, href, order
siteSettings: id, key, value (jsonb), updatedAt

-- Images (stored in Neon as bytea)
images: id, filename, mimeType, size, data (bytea), altText, projectId, uploadedAt

-- GitHub sync tracking
githubSyncLog: id, syncedAt, reposFound, reposInserted, status

-- LinkedIn posts (manual entry + webhook)
linkedinPosts: id, title, content, linkedinUrl, postedAt, createdAt
```

---

## 5. LinkedIn Reality Check

LinkedIn's API is **highly restricted**:
- Personal profile posts require **LinkedIn Partner Program** approval
- No public read API for user posts without auth
- `r_liteprofile` and `r_emailaddress` are the only easily-available scopes

**Approach:**
1. Manual LinkedIn post entry in admin UI (title, content, date, URL)
2. Webhook endpoint ready if you get LinkedIn API access later
3. Display LinkedIn posts dynamically from Neon on the portfolio

---

## 6. Definition of Done

- [ ] No JSON files in `/content/` — all content in Neon DB
- [ ] No hardcoded content in `lib/data.ts` — all from DB queries
- [ ] `/admin` protected by Better Auth (redirects to `/login` if unauthenticated)
- [ ] GitHub sync populates projects from `api.github.com/users/Ankitbhalke137/repos`
- [ ] Images uploaded via admin stored in Neon `bytea`, render on project pages
- [ ] All pages are Server Components fetching dynamically from DB
- [ ] `tsc --noEmit` and `next build` pass
- [ ] Deploy to Vercel with `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
