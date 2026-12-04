"use client";

import { getSite, getStats, getNav, getLinkedInPosts, getGitHubSyncLog } from "@/lib/db/queries";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  PlusIcon,
  GitForkIcon,
  AtSignIcon,
  MailIcon as MailIconComponent,
  ArrowUpRightIcon,
  DatabaseIcon,
  UsersIcon,
  LogOutIcon,
} from "@/components/icons";

export default async function AdminPage() {
  const [site, setSite] = useState<any>(null);
  const [stats, setStats] = useState<any[]>([]);
  const [nav, setNav] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [syncLog, setSyncLog] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      getSite(),
      getStats(),
      getNav(),
      getLinkedInPosts(),
      getGitHubSyncLog(),
    ]).then(([s, st, n, p, sl]) => {
      if (mounted) {
        setSite(s);
        setStats(st);
        setNav(n);
        setPosts(p);
        setSyncLog(sl);
        setLoaded(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!loaded) {
    return (
      <main className="min-h-screen bg-bg text-ink">
        <div className="container-x px-4 py-6">
          <div className="flex flex-col items-center gap-4 text-muted py-20">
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
          href="/"
          className="flex items-center gap-2 font-mono font-semibold text-accent"
        >
          <ArrowUpRightIcon className="size-4" />
          Back to portfolio
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-2">
            <MailIconComponent className="size-3.5" />
            <span>{site?.email}</span>
          </div>
          <Link
            href="/api/auth/logout"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] text-red hover:border-red hover:text-red transition-colors"
          >
            <LogOutIcon className="size-3.5" /> Sign out
          </Link>
        </div>
      </nav>

      <div className="container-x px-4 pb-12">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-2 mb-6">
          Dashboard
        </h2>

        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
              Projects
            </p>
            <p className="mt-2 text-2xl font-semibold">{stats?.[0]?.value ?? "6+"}</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
              Skills
            </p>
            <p className="mt-2 text-2xl font-semibold">{stats?.[2]?.value ?? "15+"}</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
              Experience
            </p>
            <p className="mt-2 text-2xl font-semibold">{stats?.[1]?.value ?? "2"}</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
              LinkedIn Posts
            </p>
            <p className="mt-2 text-2xl font-semibold">{posts.length}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="col-span-1 lg:col-span-2">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2 mb-4">
                Recent GitHub Syncs
              </h3>
              <div className="space-y-3">
                {syncLog.length > 0 ? (
                  syncLog.map((log: any) => (
                    <div key={log.id} className="flex items-center justify-between text-sm">
                      <span className="text-muted-2">
                        {log.status} · {log.reposInserted} inserted / {log.reposFound} found
                      </span>
                      <span className="text-xs text-muted-2">
                        {new Date(log.syncedAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-muted-2 text-center py-4">
                    No syncs yet. Use the GitHub Sync button in Projects admin.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="col-span-1 lg:col-span-1">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link
                  href="/admin/projects"
                  className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-ink hover:border-accent/40 transition-colors"
                >
                  <PlusIcon className="size-3.5" />
                  Manage Projects
                </Link>
                <Link
                  href="/admin/skills"
                  className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-ink hover:border-accent/40 transition-colors"
                  key="skills"
                >
                  <DatabaseIcon className="size-3.5" />
                  Manage Skills
                </Link>
                <Link
                  href="/admin/experience"
                  className="flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm text-ink hover:border-accent/40 transition-colors"
                  key="experience"
                >
                  <UsersIcon className="size-3.5" />
                  Manage Experience
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
