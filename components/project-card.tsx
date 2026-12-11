"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Layers } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ProjectWithImages } from "@/lib/db/types";

type ProjectCardProps = {
  project: ProjectWithImages;
  onOpen: (project: ProjectWithImages) => void;
};

const STACK_PILL_STYLES = [
  "border-indigo-500/20 bg-indigo-500/[0.06] text-indigo-700 dark:text-indigo-300",
  "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-700 dark:text-emerald-300",
  "border-violet-500/20 bg-violet-500/[0.06] text-violet-700 dark:text-violet-300",
  "border-orange-500/20 bg-orange-500/[0.06] text-orange-700 dark:text-orange-300",
];

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const firstImage = project.images[0];

  return (
    <Link href={`/projects/${project.slug}`} className={cn("block", project.span)}>
      <motion.article
        layout
        initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-30px" }}
        exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
        whileHover={reduce ? undefined : { y: -8, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        onClick={(e) => {
          e.preventDefault();
          onOpen(project);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpen(project);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} case study`}
        className="aura-border group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-xs transition-shadow duration-300 hover:shadow-card focus-visible:border-accent"
      >
        {/* Subtle hover sheen sweep */}
        <div className="pointer-events-none absolute -inset-full top-0 z-10 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-700 group-hover:left-[125%] group-hover:opacity-100" />

        {firstImage ? (
          <div className="p-2.5 sm:p-3">
            <div className="relative overflow-hidden rounded-xl border border-line bg-surface-2">
              <img
                src={firstImage.dataUrl}
                alt={firstImage.altText ?? project.title}
                className="h-52 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                loading="lazy"
              />
              <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 font-mono text-[9px] font-semibold text-indigo-600 shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:scale-105 dark:text-indigo-300">
                <Layers className="size-3" />
                Case Study
              </span>
            </div>
          </div>
        ) : (
          <div className="p-2.5 sm:p-3">
            <div className="flex h-52 items-center justify-center overflow-hidden rounded-xl border border-line bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-orange-500/10">
              <span className="font-mono text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
                {project.title}
              </span>
            </div>
          </div>
        )}

        <div className="flex flex-1 flex-col px-5 pb-5 pt-1.5">
          <div className="flex items-center justify-between font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-muted-2">
            <span className="flex items-center gap-2">
              {project.liveUrl ? (
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              ) : null}
              {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <div className="mt-2 flex items-start justify-between gap-4">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400 sm:text-2xl">
              {project.title}
            </h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-md">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          <p className="mt-2 max-w-xl text-pretty text-[13px] leading-6 text-muted">
            {project.tagline}
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
            {project.stack.slice(0, 4).map((tech, idx) => (
              <span
                key={tech}
                className={cn(
                  "rounded-lg border px-2.5 py-1 font-mono text-[9.5px] font-medium transition-transform duration-200 group-hover:-translate-y-0.5",
                  STACK_PILL_STYLES[idx % STACK_PILL_STYLES.length],
                )}
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 ? (
              <span className="rounded-lg border border-line bg-surface-2 px-2 py-1 font-mono text-[9.5px] text-muted-2">
                +{project.stack.length - 4}
              </span>
            ) : null}
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
