import { getProject, getProjects } from "@/lib/content";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { ProjectVisual } from "@/components/project-visual";
import Link from "next/link";
import { ArrowUpRight, Mail, GitFork } from "lucide-react";
import { site } from "@/lib/data";

export async function generateStaticParams() {
  const allProjects = await getProjects();
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative min-h-screen flex flex-col">
      <section className="relative scroll-mt-24 py-20 sm:py-28">
        <div className="container-x">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent hover:text-accent/80"
          >
            <ArrowUpRight className="size-3" />
            Back to work
          </Link>

          <div className="mt-8 lg:mt-12 grid gap-8 lg:grid-cols-[1fr_0.5fr]">
            <div>
              <div className="flex items-center justify-between gap-4">
                <SectionHeading
                  label="Case study"
                  title={<span>{project.title}</span>}
                  description={project.tagline}
                />
                <div className="flex items-center gap-2">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="grid size-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-colors hover:border-line-strong hover:text-ink"
                      aria-label="Live demo"
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                  <a
                    href={project.links.source}
                    target="_blank"
                    rel="noreferrer"
                    className="grid size-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-colors hover:border-line-strong hover:text-ink"
                    aria-label="Source code"
                  >
                    <GitFork className="size-4" />
                  </a>
                </div>
              </div>

              <div className="mt-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-2">
                  {project.links.live ? (
                    <span className="size-1.5 rounded-full bg-green" />
                  ) : null}
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
              </div>

              <p className="mt-6 text-pretty text-[15px] leading-7 text-muted">
                {project.description}
              </p>

              <div className="mt-8">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-2">
                  The challenge
                </h3>
                <p className="mt-2 text-pretty text-[14px] leading-7 text-muted">
                  {project.challenge}
                </p>
              </div>

              <div className="mt-8">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-2">
                  Key features
                </h3>
                <ul className="mt-3 space-y-2 text-[13px] leading-6 text-muted-2">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-[7px] size-1 shrink-0 rounded-full bg-accent/50" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-2">
                  Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[9px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24">
              <div className="h-full rounded-2xl border border-line bg-surface p-5 sm:p-7">
                <div className="overflow-hidden rounded-xl transition-transform duration-700 ease-out">
                  <ProjectVisual kind={project.visual as any} />
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-2">
                      Links
                    </p>
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 block text-sm text-ink hover:text-accent transition-colors"
                        aria-label="Live demo"
                      >
                        Live demo <ArrowUpRight className="size-3.5 inline ml-1" />
                      </a>
                    )}
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 block text-sm text-ink hover:text-accent transition-colors"
                      aria-label="Source code"
                    >
                      Source <ArrowUpRight className="size-3.5 inline ml-1" />
                    </a>
                  </div>

                  <div className="pt-4 border-t border-line">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-2">
                      Contact
                    </p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-1.5 block text-sm text-ink hover:text-accent transition-colors"
                    >
                      <Mail className="size-3.5 inline mr-1.5" />
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
