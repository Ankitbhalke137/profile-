# Content Management System Plan — ankitbhalke Portfolio

**Owner:** Ankit Bhalke  
**Repo:** `ankitbhalke137/profile-`  
**Stack:** Next.js 16 + React 19 + Tailwind 4 + TypeScript  
**Deployment:** Vercel (auto-deploys on push to `main`)  
**Branch:** `feature/content-cms-plan`  
**Status:** Proposed

---

## 1. Problem

All portfolio content is **hardcoded** in `lib/data.ts`:

- Projects, skills, experience, education, stats, nav links, site meta
- To change a project, you must edit TypeScript, run `next build`, and redeploy
- No validation — a typo in a URL or a missing field ships to production
- No way to add a project case-study page without touching components

This is not a CMS. It is a static data file disguised as one.

---

## 2. Goal

Turn `lib/data.ts` into a **proper content management system** where:

1. Content lives in **version-controlled files** (`content/`) — JSON for structured data, MDX for long-form case studies
2. Content is **typed and validated** with Zod at build time — invalid content fails the build, never reaches production
3. Components are **dumb consumers** — they receive content from a loader, they do not own it
4. Editing content = editing a file + `git push` — no admin UI, no database, no CMS subscription, no API keys
5. A **QA gate** runs before every deploy: type check → content validation → build → link check → Lighthouse → accessibility

---

## 3. Architecture decision

### Recommended: "Content-as-Code" CMS (Git-based)

| Layer | Choice | Reason |
|---|---|---|
| Storage | `content/` folder in Git | Version-controlled, free, editable via GitHub web UI, no external service |
| Structured content | JSON (`content/projects/*.json`, `content/skills.json`, etc.) | Simple, language-agnostic, diff-friendly |
| Long-form content | MDX (`content/projects/*/case-study.mdx`) | Markdown + React components for case-study pages |
| Schema & validation | Zod (`lib/content/schemas.ts`) | Type-safe, fails build on invalid content, already a dependency |
| Content loader | `lib/content/loader.ts` | Single source of truth, cached, typed exports |
| Dynamic routes | `app/projects/[slug]/page.tsx` with `generateStaticParams` | One page per project, built at build time from content files |
| Deploy trigger | `git push` → Vercel | Zero config, instant preview on PRs |

### Not recommended for now

- **Headless CMS (Sanity/Strapi/Contentful):** Adds API keys, hosted service cost, auth, and a build-time fetch step. Overkill for a single-person portfolio.
- **Custom DB-backed admin UI:** Requires database, auth, API routes, and hosting. Not worth it for editing ~6 projects.

**Migration path:** If you later want a real admin dashboard, you can swap the loader to fetch from Sanity/Strapi without changing components — the content layer is abstracted.

---

## 4. Directory structure after implementation

```
/content
  site.json            # name, role, email, location, social links
  nav.json             # navigation links
  skills.json          # skill groups
  experience.json      # work experience
  education.json       # education history
  stats.json           # headline stats
  projects/
    index.json         # list of project slugs + featured flags
    classforge.json
    voicecall.json
    eduspear.json
    ...
    classforge/
      case-study.mdx   # long-form project write-up
    voicecall/
      case-study.mdx
/lib
  content/
    schemas.ts         # Zod schemas for every content type
    loader.ts          # loaders + cache + typed exports
    index.ts           # re-exports
  data.ts              # thin re-export shim (backwards compat)
app
  page.tsx             # consumes loader, no hardcoded data
  projects/
    [slug]/
      page.tsx         # dynamic case-study page from content
    page.tsx           # projects listing from content
```

---

## 5. Execution plan (phases)

### Phase 1 — Content layer & schemas (foundation)

**Goal:** Content lives in files, validated by Zod, loaded through a single API.

1. Create `content/site.json`, `content/nav.json`, `content/skills.json`, `content/experience.json`, `content/education.json`, `content/stats.json` — migrated from `lib/data.ts`
2. Create `content/projects/index.json` + one JSON file per project (`classforge.json`, `voicecall.json`, etc.)
3. Create `lib/content/schemas.ts` — strict Zod schemas:
   - `SiteSchema`, `NavSchema`, `SkillGroupSchema`, `ExperienceSchema`, `EducationSchema`, `StatsSchema`
   - `ProjectSchema` (slug, title, tagline, description, year, category, stack[], highlights[], challenge, links{live?, source}, visual, span, featured?)
   - Use `.parse()` (not `.safeParse()`) so invalid content **fails the build**
4. Create `lib/content/loader.ts`:
   - Import all JSON files at build time
   - Validate each against its schema
   - In-memory cache (loaded once per serverless invocation)
   - Typed exports: `getSite()`, `getNav()`, `getSkills()`, `getExperience()`, `getEducation()`, `getStats()`, `getProjects()`, `getProject(slug)`, `getProjectCaseStudy(slug)`
5. Update `lib/data.ts` to re-export from the loader (backwards-compatible shim so existing imports don't break during migration)

**Exit criteria:** `tsc --noEmit` passes; `next build` passes; content is identical to current hardcoded data.

---

### Phase 2 — Wire components to the loader (consumption)

**Goal:** No component owns data anymore.

1. `app/page.tsx` → calls `getSite()`, `getNav()`, `getSkills()`, etc.
2. `components/hero.tsx`, `components/about.tsx`, `components/skills.tsx`, `components/experience.tsx`, `components/footer.tsx` → consume loader instead of importing from `lib/data.ts`
3. `components/projects.tsx` → listing from `getProjects()`, filtering/categorization client-side
4. Create `app/projects/[slug]/page.tsx`:
   - `generateStaticParams()` from `getProjects()` slugs
   - Page fetches project JSON + MDX case study via loader
   - Renders project metadata + case-study body
5. Create `app/projects/page.tsx` → all projects listing with filter/search
6. Remove hardcoded `projects` array from `lib/data.ts` once all consumers are migrated

**Exit criteria:** Every page renders identical content to before; clicking a project opens its case-study page at `/projects/[slug]`.

---

### Phase 3 — Admin editing workflow (the "CMS" feel)

**Goal:** You can add/edit content without touching React code.

1. Document the content authoring workflow in `CONTRIBUTING.md` or a `README` inside `content/`:
   - To add a project: copy `content/projects/classforge.json` → `content/projects/new-project.json`, edit fields, add `content/projects/new-project/case-study.mdx` (optional), push to Git
   - To edit a project: open `content/projects/X.json` on GitHub, edit, commit
   - To reorder/feature: edit `content/projects/index.json`
2. Add a JSON schema comment / example file (`content/projects/_example.json`) showing every required and optional field
3. Optional: add a VS Code workspace setting that associates `content/projects/*.json` with the project schema for autocomplete

**Exit criteria:** You can add a new project by editing only JSON/MDX files; no `.tsx` or `.ts` file changes required.

---

### Phase 4 — Check everything (QA gate)

**Goal:** Nothing deploys unless content, types, build, links, accessibility, and performance all pass.

Run this checklist before every merge to `main` (can be automated in GitHub Actions later):

| # | Check | Command / Tool | Pass condition |
|---|---|---|---|
| 1 | Type check | `npx tsc --noEmit` | Exit code 0 |
| 2 | Content validation | `next build` (Zod `.parse()` inside loader) | Build succeeds — invalid JSON/MDX fails build |
| 3 | Production build | `next build` | No errors, no warnings related to content |
| 4 | Link check | Verify all `links.live` and `links.source` URLs resolve | No 404s, no broken external links |
| 5 | Lighthouse | Lighthouse CI / PageSpeed Insights | Perf ≥ 95, Accessibility = 100, SEO = 100 |
| 6 | Accessibility | axe / manual keyboard nav | Focus visible, aria-labels on icons, skip link works, alt text on images |
| 7 | Responsive | 360px, 768px, 1440px; iOS Safari + Chrome | No layout breakage, horizontal scroll, or overlap |
| 8 | Console errors | Browser DevTools on load + navigation | Zero errors/warnings |
| 9 | Deploy preview | Vercel preview URL from PR | Page renders, case-study links work |

**Optional automation:** Add `.github/workflows/deploy.yml` that runs steps 1–5 on every PR and blocks merge on failure.

---

## 6. Zod schema sketch (what goes in `lib/content/schemas.ts`)

```ts
import { z } from "zod";

export const LinkSchema = z.object({
  live: z.string().url().optional(),
  source: z.string().url(),
});

export const ProjectSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(100),
  tagline: z.string().min(1).max(160),
  description: z.string().min(1),
  year: z.string().min(4).max(4),
  category: z.enum(["Full-stack", "Realtime", "Security", "Frontend", "Database"]),
  stack: z.array(z.string()).min(1),
  highlights: z.array(z.string()).min(1),
  challenge: z.string().min(1),
  links: LinkSchema,
  visual: z.string().min(1),
  span: z.string().optional(),
  featured: z.boolean().optional().default(false),
});

export type Project = z.infer<typeof ProjectSchema>;
```

All other content types follow the same pattern. The loader calls `ProjectSchema.parse(projectJSON)` — any missing or mistyped field throws at build time.

---

## 7. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Forgetting to validate a field | Use Zod `.parse()` (strict) in loader; build fails loudly |
| Large content slowing builds | Portfolio content is tiny (< 100 KB JSON); negligible |
| Accidentally committing invalid JSON | Zod schema + `next build` in CI catches it before merge |
| MDX case studies breaking | MDX is optional; projects render fine without a case-study file |
| Content drift between environments | Single source of truth in Git; Vercel deploys exactly what's committed |

---

## 8. Open decisions (need your confirmation)

1. **CMS approach:** Git-based content files (recommended) vs. headless CMS (Sanity/Strapi) with admin dashboard?
2. **Content format:** JSON + MDX (recommended) vs. all-JSON?
3. **Admin UI:** Editing JSON files in Git acceptable, or do you want a browser-based admin to edit content without Git?
4. **QA automation:** Add GitHub Actions to run the QA gate on PRs, or manual checklist for now?

---

## 9. Definition of done

- [ ] All content moved from `lib/data.ts` to `content/` files
- [ ] Zod schemas validate all content at build time
- [ ] Loader (`lib/content/loader.ts`) is the single source of truth
- [ ] All components consume the loader, not hardcoded data
- [ ] Dynamic project case-study pages at `/projects/[slug]`
- [ ] `tsc --noEmit` and `next build` pass with content files
- [ ] QA checklist (type check → build → links → Lighthouse → a11y) passes
- [ ] Documented authoring workflow so future edits need zero code changes

---

**Next step:** Confirm the open decisions in §8, then implement Phase 1–2.