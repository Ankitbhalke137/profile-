"use client";

import { getProject } from "@/lib/db/queries";
import Link from "next/link";
import { SaveIcon, XIcon, ArrowUpRightIcon } from "@/components/icons";
import { useState } from "react";

export default async function AdminProjectEditPage({
  params,
}: {
  params: { slug: string };
}) {
  const isNew = params.slug === "new";
  const project = isNew ? null : await getProject(params.slug);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const initialValues = project || {
    slug: "",
    title: "",
    tagline: "",
    description: "",
    year: new Date().getFullYear().toString(),
    category: "Frontend",
    stack: [],
    highlights: [],
    challenge: "",
    liveUrl: "",
    sourceUrl: "",
    visual: "",
    span: "",
    featured: false,
  };

  return (
    <main className="min-h-screen bg-bg text-ink">
      <nav className="container-x px-4 py-6 flex items-center justify-between">
        <Link
          href="/admin/projects"
          className="flex items-center gap-2 font-mono font-semibold text-accent"
        >
          <ArrowUpRightIcon className="size-4" />
          Back to projects
        </Link>
      </nav>

      <div className="container-x px-4 pb-12 max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2 mb-6">
          {isNew ? "Create Project" : "Edit Project"}
        </h2>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            const isNewProject = params.slug === "new";

            try {
              const res = await fetch(
                isNewProject ? "/api/projects" : "/api/projects/" + project!.id,
                {
                  method: isNewProject ? "POST" : "PUT",
                  body: formData,
                }
              );
              if (res.ok) {
                window.location.href = "/admin/projects";
              } else {
                alert("Failed to save project");
              }
            } catch (err) {
              alert("Error: " + err);
            }
          }}
          className="space-y-6"
        >
          <input
            type="hidden"
            name="id"
            defaultValue={project?.id?.toString() ?? ""}
          />
          <input
            type="hidden"
            name="slug"
            defaultValue={initialValues.slug}
          />

          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Title
                </label>
                <input
                  name="title"
                  type="text"
                  defaultValue={initialValues.title}
                  required
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Tagline
                </label>
                <input
                  name="tagline"
                  type="text"
                  defaultValue={initialValues.tagline}
                  required
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Year
                </label>
                <input
                  name="year"
                  type="text"
                  defaultValue={initialValues.year}
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Category
                </label>
                <select
                  name="category"
                  defaultValue={initialValues.category}
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                >
                  <option value="Full-stack">Full-stack</option>
                  <option value="Realtime">Realtime</option>
                  <option value="Security">Security</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Database">Database</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={4}
                  defaultValue={initialValues.description}
                  required
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Challenge
                </label>
                <textarea
                  name="challenge"
                  rows={4}
                  defaultValue={initialValues.challenge}
                  required
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Live URL
                  </label>
                  <input
                    name="liveUrl"
                    type="url"
                    defaultValue={initialValues.liveUrl ?? ""}
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Source URL
                  </label>
                  <input
                    name="sourceUrl"
                    type="url"
                    defaultValue={initialValues.sourceUrl}
                    required
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Visual key
                  </label>
                  <input
                    name="visual"
                    type="text"
                    defaultValue={initialValues.visual ?? ""}
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                  <p className="mt-1 text-xs text-muted-2">
                    Matches a key in project-visual.tsx (e.g. classforge)
                  </p>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Span
                  </label>
                  <input
                    name="span"
                    type="text"
                    defaultValue={initialValues.span ?? ""}
                    placeholder="lg:col-span-7"
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-line bg-surface p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2 mb-4">
                Stack (comma-separated)
              </h3>
              <input
                name="stack"
                type="text"
                defaultValue={initialValues.stack.join(",")}
                className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
              />
              <p className="mt-1 text-xs text-muted-2">
                e.g. Next.js, TypeScript, PostgreSQL
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-line bg-surface p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2 mb-4">
                Highlights (one per line)
              </h3>
              <textarea
                name="highlights"
                rows={5}
                defaultValue={initialValues.highlights.join("\n")}
                className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
              />
            </div>

            <div className="mt-6 rounded-xl border border-line bg-surface p-6">
              <div className="flex items-center gap-4 mb-4">
                <input
                  type="file"
                  name="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setUploading(true);
                      const formData = new FormData();
                      formData.append("file", file);
                      formData.append("altText", initialValues.title);
                      fetch("/api/projects/upload-image", {
                        method: "POST",
                        body: formData,
                      })
                        .then((res) => res.json())
                        .then((result) => {
                          if (result.ok) {
                            setImageDataUrl(result.data.dataUrl);
                          }
                          setUploading(false);
                        });
                    }
                  }}
                  className="block w-full text-sm text-muted-2 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent file:text-[#171208] hover:file:bg-accent-2"
                />
                {uploading ? (
                  <span className="text-xs text-muted-2 animate-pulse">Uploading...</span>
                ) : imageDataUrl ? (
                  <div className="flex items-center gap-2">
                    <img
                      src={imageDataUrl}
                      alt="Preview"
                      className="size-12 rounded-lg object-cover"
                    />
                    <span className="text-xs text-green">Uploaded</span>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={initialValues.featured === true}
                className="rounded border-line bg-surface-2 text-accent focus:ring-accent"
              />
              <label className="text-[10px] text-muted-2 cursor-pointer">
                Featured on homepage
              </label>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-[#171208] hover:bg-accent-2 transition-colors"
              >
                <SaveIcon className="size-3.5" />
                {isNew ? "Create Project" : "Save Changes"}
              </button>
              <Link
                href="/admin/projects"
                className="rounded-full border border-line bg-surface-2 px-5 py-3 text-xs font-medium text-muted hover:border-accent/40 transition-colors"
              >
                <XIcon className="size-3.5" /> Cancel
              </Link>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
