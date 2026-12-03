"use client";

import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, GitFork, X } from "lucide-react";
import Link from "next/link";
import type { ProjectWithImages } from "@/lib/db/types";

type ProjectModalProps = {
  project: ProjectWithImages | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion();

  if (!project) return null;

  const modalContent = (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, scale: 0.95 } as any}
      animate={reduce ? undefined : { opacity: 1, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.95 } as any}
      className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-line bg-surface shadow-card"
    >
      <div className="flex items-center justify-between p-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
            Case study · {project.category}
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            {project.title}
          </h2>
          <p className="mt-2 text-pretty text-[14px] leading-7 text-muted">
            {project.tagline}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="grid size-10 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-colors hover:text-ink"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl">
            {project.images.length > 0 ? (
              <img
                src={project.images[0].dataUrl}
                alt={project.images[0].altText ?? project.title}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            ) : (
              <div className="h-64 bg-surface-2 flex items-center justify-center rounded-xl">
                <span className="font-mono text-[10px] text-muted-2">
                  No image
                </span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
                The challenge
              </h3>
              <p className="mt-2 text-pretty text-[14px] leading-7 text-muted">
                {project.challenge}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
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

            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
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

            <div className="flex items-center justify-between gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#171208] hover:bg-accent-2 transition-colors"
                >
                  Live demo
                  <ArrowUpRight className="size-4" />
                </a>
              )}
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-5 py-3 text-sm font-semibold text-ink hover:border-line-strong transition-colors"
              >
                Source
                <GitFork className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
        exit={reduce ? undefined : "hidden"}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        {typeof document !== "undefined" ? createPortal(modalContent, document.body) : null}
      </motion.div>
    </AnimatePresence>
  );
}
