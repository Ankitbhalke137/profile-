"use client";

import { getSite } from "@/lib/db/queries";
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

function InstagramIcon({ className }: { className: string }) {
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
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 11.37 16H4.25" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function AdminSettingsPage() {
  const [site, setSite] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getSite().then((s) => {
      if (mounted) {
        setSite(s);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const initialValues = site || {
    name: "Ankit Bhalke",
    role: "Software Engineer",
    email: "bhalkeankit@gmail.com",
    location: "Pune, India",
    github: "https://github.com/Ankitbhalke137",
    linkedin: "https://www.linkedin.com/in/ankit-bhalke",
    instagram: "https://www.instagram.com/ankit.bhalke",
    siteUrl: "https://ankitbhalke.vercel.app",
  };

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
      </nav>

      <div className="container-x px-4 pb-12 max-w-2xl">
        {loading ? (
          <div className="flex flex-col items-center gap-4 text-muted py-20">
            <span className="flex size-8 items-center rounded-full border border-line p-2 text-accent animate-spin">
              <PlusIcon className="size-4" />
            </span>
            <p>Loading…</p>
          </div>
        ) : (
          <>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2 mb-6">
              Site Settings
            </h2>

            <form
              action="/api/site-settings"
              method="POST"
              className="space-y-6 rounded-2xl border border-line bg-surface p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    defaultValue={initialValues.name}
                    required
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Role
                  </label>
                  <input
                    name="role"
                    type="text"
                    defaultValue={initialValues.role}
                    required
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    defaultValue={initialValues.email}
                    required
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Location
                  </label>
                  <input
                    name="location"
                    type="text"
                    defaultValue={initialValues.location}
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    GitHub URL
                  </label>
                  <input
                    name="github"
                    type="url"
                    defaultValue={initialValues.github}
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    LinkedIn URL
                  </label>
                  <input
                    name="linkedin"
                    type="url"
                    defaultValue={initialValues.linkedin}
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Instagram URL
                  </label>
                  <input
                    name="instagram"
                    type="url"
                    defaultValue={initialValues.instagram}
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Site URL
                  </label>
                  <input
                    name="siteUrl"
                    type="url"
                    defaultValue={initialValues.siteUrl}
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-[#171208] hover:bg-accent-2 transition-colors"
                >
                  <SaveIcon className="size-3.5" />
                  Save Settings
                </button>
                <Link
                  href="/admin"
                  className="rounded-full border border-line bg-surface-2 px-5 py-3 text-xs font-medium text-muted hover:border-accent/40 transition-colors"
                >
                  <XIcon className="size-3.5" /> Cancel
                </Link>
              </div>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
