import { getProjects, getCategories } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import Link from "next/link";
import { GitFork, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([
    getProjects(),
    getCategories(),
  ]);

  return (
    <main className="relative min-h-screen flex flex-col">
      <section id="work" className="relative scroll-mt-24 py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              label="01 — Selected work"
              title={
                <>
                  Things I&apos;ve <span className="text-gradient">shipped.</span>
                </>
              }
              description="Not tutorials. Deployed products with auth, databases, realtime transport, and failure states. Open any card for the problem, the build, and the hard part."
            />
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-line-strong hover:text-ink lg:self-end"
            >
              <GitFork className="size-3.5" />
              All repositories
              <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={category === "All"}
                  className="relative rounded-full border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors border-line bg-surface-2 text-muted hover:border-line-strong hover:text-ink"
                >
                  {category}
                  <span className="ml-1.5 text-[9px] text-muted-2">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="block"
              >
                <ProjectCard project={project} onOpen={() => {}} />
              </Link>
            ))}
          </div>

          {projects.length === 0 ? (
            <p className="py-16 text-center text-sm text-muted">
              Nothing in this category yet.
            </p>
          ) : null}
        </div>
      </section>
    </main>
  );
}
