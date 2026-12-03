"use client";

import { useState, useEffect, useCallback } from "react";
import { useFormState } from "react-dom";
import { useRouter } from "next/navigation";
import {
  getProjects,
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
  type Project,
  type ActionResult,
} from "@/lib/content";
import Link from "next/link";
import { Plus, Trash2, Edit3, Save, X, ArrowLeft, LogOut, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Full-stack",
  "Realtime",
  "Security",
  "Frontend",
  "Database",
] as const;

type FormActionResult = ActionResult<Project> | ActionResult<void>;

function ProjectForm({
  mode,
  selected,
  onSuccess,
}: {
  mode: "create" | "edit";
  selected: Project | null;
  onSuccess: (result: Project | null) => void;
}) {
  const action = mode === "create" ? createProjectAction : updateProjectAction;
  const [state, formAction, isPending] = useFormState(action, null as FormActionResult | null);

  if (state?.ok) {
    onSuccess(state.data as Project | null);
  }

  return (
    <form action={formAction} className="space-y-4">
      <input
        type="hidden"
        name="slug"
        defaultValue={selected?.slug ?? ""}
      />

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Title
        </label>
        <input
          name="title"
          type="text"
          defaultValue={selected?.title ?? ""}
          required
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Tagline
        </label>
        <input
          name="tagline"
          type="text"
          defaultValue={selected?.tagline ?? ""}
          required
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Description
        </label>
        <textarea
          name="description"
          rows={4}
          defaultValue={selected?.description ?? ""}
          required
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Year
        </label>
        <input
          name="year"
          type="text"
          defaultValue={selected?.year ?? new Date().getFullYear().toString()}
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Category
        </label>
        <select
          name="category"
          defaultValue={selected?.category ?? "Frontend"}
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Stack (comma-separated)
        </label>
        <input
          name="stack"
          type="text"
          defaultValue={selected?.stack.join(",") ?? ""}
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
        <p className="mt-1 text-xs text-muted-2">
          e.g. Next.js, TypeScript, PostgreSQL
        </p>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Highlights (one per line)
        </label>
        <textarea
          name="highlights"
          rows={4}
          defaultValue={selected?.highlights.join("\n") ?? ""}
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Challenge
        </label>
        <textarea
          name="challenge"
          rows={4}
          defaultValue={selected?.challenge ?? ""}
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
            Live URL
          </label>
          <input
            name="live"
            type="url"
            defaultValue={selected?.links.live ?? ""}
            className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
            disabled={isPending}
          />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
            Source URL
          </label>
          <input
            name="source"
            type="url"
            defaultValue={selected?.links.source ?? ""}
            required
            className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
            disabled={isPending}
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-1">
          Visual key
        </label>
        <input
          name="visual"
          type="text"
          defaultValue={selected?.visual ?? ""}
          className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
          disabled={isPending}
        />
        <p className="mt-1 text-xs text-muted-2">
          Matches a key in project-visual.tsx (e.g. classforge)
        </p>
      </div>

      <div className="flex items-center gap-2 pt-2">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={selected?.featured === true}
          className="rounded border-line bg-surface-2 text-accent focus:ring-accent disabled:opacity-50"
          disabled={isPending}
        />
        <label className="text-[10px] text-muted-2 cursor-pointer">
          Featured on homepage
        </label>
      </div>

      <div className="mt-8 flex items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-[#171208] hover:bg-accent-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isPending}
        >
          <Save className="size-3.5" />
          {mode === "create" ? "Create project" : "Save changes"}
        </button>
      </div>

      {state && !state.ok && (
        <div className="mt-4 rounded-xl border border-red/20 bg-red/5 px-4 py-3 text-sm text-red">
          {state.error}
        </div>
      )}
    </form>
  );
}

export default function AdminPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [createSuccess, setCreateSuccess] = useState<string | null>(null);
  const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);
  const [deletePending, setDeletePending] = useState(false);
  const [session, setSession] = useState<{ id: string; email: string; name?: string | null } | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);

  // Check session on mount
  useEffect(() => {
    let mounted = true;
    fetch("/api/session", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data: any) => {
        if (!mounted) return;
        if (data.authenticated) {
          setSession({
            id: "admin",
            email: data.email,
            name: data.email,
          });
        } else {
          router.push("/login");
        }
        setSessionChecked(true);
      })
      .catch(() => {
        if (!mounted) return;
        router.push("/login");
        setSessionChecked(true);
      });
    return () => {
      mounted = false;
    };
  }, [router]);

  // Load projects (only after session is checked)
  useEffect(() => {
    if (!sessionChecked) return;
    let mounted = true;
    getProjects().then((ps) => {
      if (mounted) setProjects(ps);
    });
    return () => {
      mounted = false;
    };
  }, [sessionChecked]);

  // Clear messages when selection changes
  useEffect(() => {
    setCreateSuccess(null);
    setUpdateSuccess(null);
  }, [selected]);

  // Callbacks (must be before any conditional return)
  const resetForm = useCallback(() => {
    setMode("create");
    setSelected(null);
  }, []);

  const selectProject = useCallback((project: Project) => {
    setMode("edit");
    setSelected(project);
  }, []);

  const handleCreateSuccess = (result: Project | null) => {
    if (result) {
      setCreateSuccess(`Project "${result.title}" created.`);
      setProjects((prev) => [...prev, result]);
      resetForm();
    }
  };

  const handleUpdateSuccess = (result: Project | null) => {
    if (result) {
      setUpdateSuccess(`Project "${result.title}" updated.`);
      setProjects((prev) =>
        prev.map((p) => (p.slug === result.slug ? result : p))
      );
      setSelected(result);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
      });
    } catch {
      // ignore errors
    }
    router.push("/login");
    router.refresh();
  };

  const handleDelete = async (formData: FormData) => {
    setDeletePending(true);
    try {
      const result = await deleteProjectAction(undefined, formData);
      if (result.ok) {
        const slug = formData.get("slug") as string;
        setProjects((prev) => prev.filter((p) => p.slug !== slug));
        if (selected?.slug === slug) setSelected(null);
      }
    } finally {
      setDeletePending(false);
    }
  };

  if (!sessionChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-bg">
        <div className="flex flex-col items-center gap-4 text-muted">
          <span className="flex size-8 items-center rounded-full border border-line p-2 text-accent animate-spin">
            <Plus className="size-4" />
          </span>
          <p>Loading session…</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg text-ink">
      <nav className="container-x px-4 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono font-semibold text-accent"
        >
          <ArrowLeft className="size-4" />
          Back to portfolio
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-2">
            <Mail className="size-3.5" />
            <span>{session?.email}</span>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] text-red hover:border-red hover:text-red transition-colors"
          >
            <LogOut className="size-3.5" /> Sign out
          </button>
        </div>
      </nav>

      <div className="container-x px-4 pb-12">
        {createSuccess && (
          <div className="mb-6 rounded-xl border border-green/20 bg-green/5 px-4 py-3 text-sm text-green">
            {createSuccess}
          </div>
        )}
        {updateSuccess && (
          <div className="mb-6 rounded-xl border border-green/20 bg-green/5 px-4 py-3 text-sm text-green">
            {updateSuccess}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
          {/* Project list */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2">
                  Projects
                </h2>
                <p className="text-xs text-muted-2">
                  {projects.length} projects in content manager
                </p>
              </div>
              <button
                onClick={resetForm}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] text-muted hover:border-accent/40 hover:text-accent transition-colors disabled:opacity-50"
                disabled={deletePending}
              >
                <Plus className="size-3.5" /> New project
              </button>
            </div>

            <div className="space-y-2">
              {projects.length === 0 ? (
                <p className="text-xs text-muted-2 py-8 text-center">
                  No projects yet. Create your first one.
                </p>
              ) : (
                projects.map((project) => (
                  <div
                    key={project.slug}
                    onClick={() => selectProject(project)}
                    className={cn(
                      "group cursor-pointer flex items-center justify-between rounded-xl border px-4 py-3 transition-colors",
                      selected?.slug === project.slug
                        ? "border-accent/40 bg-accent-soft text-accent"
                        : "border-line bg-surface-2 text-ink hover:border-line-strong",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center rounded-lg border border-line bg-surface-3 px-2 text-[10px] font-mono text-muted">
                        {project.category}
                      </div>
                      <div>
                        <p className="font-medium">{project.title}</p>
                        <p className="text-xs text-muted-2">
                          {project.slug} ·
                          {project.featured ? "Featured" : "Standard"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          selectProject(project);
                        }}
                        className="rounded-md border border-line p-1.5 text-muted hover:text-accent transition-colors disabled:opacity-50"
                        aria-label="Edit project"
                        disabled={deletePending}
                      >
                        <Edit3 className="size-3.5" />
                      </button>
                      <form action={handleDelete}>
                        <input type="hidden" name="slug" value={project.slug} />
                        <button
                          className="rounded-md border border-line p-1.5 text-muted hover:text-red transition-colors disabled:opacity-50"
                          aria-label="Delete project"
                          disabled={deletePending}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </form>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Editor */}
          <section className="col-span-1 lg:col-span-1">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2">
                  {mode === "create" ? "Create project" : "Edit project"}
                </h2>
                {mode === "edit" && (
                  <button
                    onClick={resetForm}
                    className="rounded-md border border-line p-1.5 text-muted hover:text-accent transition-colors disabled:opacity-50"
                    aria-label="Cancel"
                    disabled={deletePending}
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              <ProjectForm
                mode={mode}
                selected={selected}
                onSuccess={
                  mode === "create" ? handleCreateSuccess : handleUpdateSuccess
                }
              />
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
