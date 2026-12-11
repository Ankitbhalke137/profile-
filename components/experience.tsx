"use client";

import { useRef } from "react";
import { ArrowUpRight, Briefcase, GitCommitHorizontal, GraduationCap, MapPin } from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import type { Experience as ExperienceType, Education, NavItem } from "@/lib/db/types";

interface ExperienceProps {
  experience: ExperienceType[];
  education: Education[];
  nav: NavItem[];
}

export function Experience({ experience, education }: ExperienceProps) {
  const reduce = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-line py-20 sm:py-28"
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="03 — Experience"
            title={
              <>
                Where I&apos;ve <span className="text-gradient">worked.</span>
              </>
            }
            description="Internships and the education behind them. For the full timeline, open the resume."
          />
          <Link
            href="/resume"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 lg:self-end"
          >
            Full resume
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-10">
          <Reveal>
            <div className="space-y-5 lg:sticky lg:top-28">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                  Work history
                </p>
                <p className="mt-2.5 max-w-xs text-[13px] leading-6 text-muted">
                  Internships focused on shipping real product surface area,
                  multi-tenant reliability, and clean APIs.
                </p>
              </div>

              {/* Engineering Velocity Sparkline Card */}
              <motion.div
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="aura-border rounded-2xl border border-line bg-surface p-5 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                    Shipping Velocity
                  </span>
                  <GitCommitHorizontal className="size-4 text-indigo-500" />
                </div>

                <svg
                  viewBox="0 0 240 68"
                  className="mt-4 h-16 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="sparkStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#4f46e5" />
                      <stop offset="50%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 54 C24 50, 38 36, 62 39 C86 42, 102 22, 128 28 C152 34, 174 12, 198 16 C214 19, 228 8, 240 6 L240 68 L0 68 Z"
                    fill="url(#sparkFill)"
                  />
                  <motion.path
                    d="M0 54 C24 50, 38 36, 62 39 C86 42, 102 22, 128 28 C152 34, 174 12, 198 16 C214 19, 228 8, 240 6"
                    fill="none"
                    stroke="url(#sparkStroke)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={reduce ? undefined : { pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                  <motion.circle
                    cx="240"
                    cy="6"
                    r="4"
                    fill="#f97316"
                    animate={reduce ? undefined : { r: [4, 6.5, 4], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </svg>

                <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[10px] text-muted">
                  <span>Consistent weekly shipping</span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    2027 Ready
                  </span>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Scroll-Drawn Timeline */}
          <div ref={timelineRef} className="relative">
            <div className="absolute left-[6px] top-2 h-[calc(100%-1rem)] w-[2px] rounded-full bg-line sm:left-[8px]" />
            <motion.div
              style={reduce ? undefined : { scaleY: railScaleY }}
              className="absolute left-[6px] top-2 h-[calc(100%-1rem)] w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-orange-500 sm:left-[8px]"
            />

            <div className="space-y-6">
              {experience.map((job, index) => (
                <Reveal key={job.id} delay={index * 0.08}>
                  <motion.div
                    whileHover={reduce ? undefined : { x: 6 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="relative pl-8 sm:pl-11"
                  >
                    <motion.span
                      initial={reduce ? false : { scale: 0 }}
                      whileInView={reduce ? undefined : { scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 400, damping: 18, delay: index * 0.08 }}
                      className="absolute left-0 top-5 grid size-[14px] place-items-center rounded-full border-2 border-indigo-500 bg-surface shadow-sm sm:size-[18px]"
                    >
                      <span className="size-1.5 rounded-full bg-indigo-500" />
                    </motion.span>

                    <div className="rounded-2xl border border-line bg-surface p-5 shadow-xs transition-all hover:border-indigo-500/35 hover:shadow-card sm:p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                          {job.role}
                        </h3>
                        <span className="rounded-full border border-indigo-500/20 bg-indigo-500/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-medium text-indigo-600 dark:text-indigo-300">
                          {job.period}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]">
                        <span className="flex items-center gap-1.5 font-medium text-violet-600 dark:text-violet-400">
                          <Briefcase className="size-3.5" />
                          {job.company}
                        </span>
                        <span className="flex items-center gap-1.5 text-muted-2">
                          <MapPin className="size-3" />
                          {job.location}
                        </span>
                      </div>

                      <p className="mt-3 max-w-2xl text-[13px] leading-6 text-muted">
                        {job.summary}
                      </p>

                      <ul className="mt-3 space-y-1.5">
                        {job.points.map((point) => (
                          <li
                            key={point}
                            className="flex gap-2.5 text-[12px] leading-5 text-muted"
                          >
                            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-500 to-orange-500" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {education.length > 0 && (
          <div className="mt-16 border-t border-line pt-10">
            <Reveal>
              <div className="flex items-center gap-2">
                <GraduationCap className="size-4 text-indigo-500" />
                <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-2">
                  Education
                </h3>
              </div>
            </Reveal>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {education.map((school) => (
                <Reveal key={school.id} delay={0.05}>
                  <div className="h-full rounded-2xl border border-line bg-surface p-5 shadow-xs transition-colors hover:border-indigo-500/30">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-[14px] font-semibold text-ink">{school.school}</h4>
                        <p className="mt-1 text-[12px] font-medium text-indigo-600 dark:text-indigo-400">
                          {school.degree}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-2">
                        {school.period}
                      </span>
                    </div>
                    <p className="mt-3 text-[12px] leading-5 text-muted">
                      {school.detail}
                    </p>
                    <p className="mt-3 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-2">
                      <MapPin className="size-3" />
                      {school.location}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
