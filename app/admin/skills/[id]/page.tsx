"use client";

import { getSkills } from "@/lib/db/queries";
import Link from "next/link";
import { SaveIcon, XIcon, ArrowUpRightIcon } from "@/components/icons";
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

export default async function AdminSkillEditPage({
  params,
}: {
  params: { id: string };
}) {
  const isNew = params.id === "new";
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getSkills().then((s) => {
      if (mounted) setSkills(s);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const group = isNew ? null : skills.find((s) => s.id === parseInt(params.id, 10));
  const initialValues = group || {
    title: "",
    icon: "",
    skills: [],
    order: 0,
  };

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
          href="/admin/skills"
          className="flex items-center gap-2 font-mono font-semibold text-accent"
        >
          <ArrowUpRightIcon className="size-4" />
          Back to skills
        </Link>
      </nav>

      <div className="container-x px-4 pb-12 max-w-2xl">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2 mb-6">
          {isNew ? "Create Skill Group" : "Edit Skill Group"}
        </h2>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            const isNewProject = params.id === "new";

            try {
              const res = await fetch(
                isNewProject ? "/api/skills" : "/api/skills/" + group!.id,
                {
                  method: isNewProject ? "POST" : "PUT",
                  body: formData,
                }
              );
              if (res.ok) {
                window.location.href = "/admin/skills";
              } else {
                alert("Failed to save");
              }
            } catch (err) {
              alert("Error: " + err);
            }
          }}
          className="space-y-6 rounded-2xl border border-line bg-surface p-6"
        >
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
              Icon
            </label>
            <input
              name="icon"
              type="text"
              defaultValue={initialValues.icon}
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
            <p className="mt-1 text-xs text-muted-2">
              Lucide icon name (e.g. code, layout, server, shield, wrench, book)
            </p>
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              Skills (comma-separated)
            </label>
            <input
              name="skills"
              type="text"
              defaultValue={initialValues.skills.join(", ")}
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
              Order
            </label>
            <input
              name="order"
              type="number"
              defaultValue={initialValues.order.toString()}
              className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-[#171208] hover:bg-accent-2 transition-colors"
            >
              <SaveIcon className="size-3.5" />
              {isNew ? "Create" : "Save"}
            </button>
            <Link
              href="/admin/skills"
              className="rounded-full border border-line bg-surface-2 px-5 py-3 text-xs font-medium text-muted hover:border-accent/40 transition-colors"
            >
              <XIcon className="size-3.5" /> Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
