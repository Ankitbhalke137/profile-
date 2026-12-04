"use client";

import { getProjects } from "@/lib/db/queries";
import Link from "next/link";
import { useEffect, useState } from "react";

function PlusIcon({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" x2="12" y1="5" y2="19" />
      <line x1="5" x2="19" y1="12" y2="12" />
    </svg>
  );
}

function Trash2Icon({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </svg>
  );
}

function Edit3Icon({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4L16.5 5.5a2.121 2.121 0 0 1 3 3z" />
    </svg>
  );
}

function ArrowUpRightIcon({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 2H6a2 2 0 0 0-2 2v4h4" />
      <polyline points="18 6 22 2 18 10" />
      <line x1="22" x2="6" y1="6" y2="6" />
    </svg>
  );
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getProjects().then((ps) => {
      if (mounted) setProjects(ps);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-bg text-ink">
        <div className="flex items-center justify-center h-screen">
          <div className="flex flex-col items-center gap-4 text-muted">
            <span className="flex size-8 items-center rounded-full border border-line p-2 text-accent animate-spin">
              <PlusIcon className="size-4" />
            </span>
            <p>Loading…</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg text-ink">
      <nav className="container-x px-4 py-6 flex items-center justify-between">
        <Link
          href="/admin"
          className="flex items-center gap-2 font-mono font-semibold text-accent"
        >
          <ArrowUpRightIcon className="size-4" />
          Back to dashboard
        </Link>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] text-muted hover:border-accent/40 hover:text-accent transition-colors"
        >
          <PlusIcon className="size-3.5" /> New project
        </Link>
      </nav>

      <div className="container-x px-4 pb-12">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2 mb-6">
          Projects
        </h2>

        <div className="space-y-3">
          {projects.length === 0 ? (
            <p className="text-xs text-muted-2 py-8 text-center">
              No projects yet. Create your first one.
            </p>
          ) : (
            projects.map((project: any) => (
              <div
                key={project.slug}
                className="rounded-xl border border-line bg-surface p-6 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-10 items-center rounded-lg border border-line bg-surface-2 px-2">
                    <span className="font-mono text-[10px] text-muted-2">
                      {project.category}
                    </span>
                  </div>
                  <div>
                    <Link
                      href={`/admin/projects/${project.slug}`}
                      className="text-lg font-semibold hover:text-accent transition-colors"
                    >
                      {project.title}
                    </Link>
                    <p className="text-xs text-muted-2">
                      {project.slug} · {project.year} · {project.featured ? "Featured" : "Standard"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    href={`/projects/${project.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-line p-1.5 text-muted hover:text-accent transition-colors"
                    aria-label="View project"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13 2H6a2 2 0 0 0-2 2v4h4" />
                      <polyline points="18 6 22 2 18 10" />
                      <line x1="22" x2="6" y1="6" y2="6" />
                    </svg>
                  </Link>
                  <Link
                    href={`/admin/projects/${project.slug}`}
                    className="rounded-md border border-line p-1.5 text-muted hover:text-accent transition-colors"
                    aria-label="Edit project"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4L16.5 5.5a2.121 2.121 0 0 1 3 3z" />
                    </svg>
                  </Link>
                  <button
                    className="rounded-md border border-line p-1.5 text-muted hover:text-red transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      if (confirm("Delete this project?")) {
                        fetch("/api/projects/" + project.id, {
                          method: "DELETE",
                        }).then(() => window.location.reload());
                      }
                    }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" x2="10" y1="11" y2="17" />
                      <line x1="14" x2="14" y1="11" y2="17" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
