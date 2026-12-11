"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, GitFork } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";
import type { ProjectWithImages, NavItem } from "@/lib/db/types";

type Filter = string;

interface ProjectsProps {
  projects: ProjectWithImages[];
  nav: NavItem[];
}

export function Projects({ projects }: ProjectsProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<ProjectWithImages | null>(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter, projects],
  );

  return (
    <section id="work" className="relative scroll-mt-24 border-t border-line py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 aura-mesh opacity-40" />

      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="04 — Selected work"
            title={
              <>
                Things I&apos;ve <span className="text-gradient">shipped.</span>
              </>
            }
            description="Not tutorials. Deployed products with auth, databases, realtime transport, and failure states. Open any card for the problem, the build, and the hard part."
          />
          <a
            href="https://github.com/Ankitbhalke137"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 lg:self-end"
          >
            <GitFork className="size-3.5 text-indigo-500" />
            All repositories
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isActive = filter === category;
            const count =
              category === "All"
                ? projects.length
                : projects.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={isActive}
                className={cn(
                  "relative rounded-full border px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors",
                  isActive
                    ? "border-transparent text-white"
                    : "border-line bg-surface text-muted hover:border-indigo-500/30 hover:text-ink",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 shadow-md shadow-indigo-500/20"
                  />
                )}
                {category}
                <span
                  className={cn(
                    "ml-1.5 text-[9px]",
                    isActive ? "text-white/80" : "text-muted-2",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onOpen={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted">
            Nothing in this category yet.
          </p>
        ) : null}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
