"use client";

import {
  BookOpen,
  Code,
  Cpu,
  Database,
  LayoutPanelTop,
  Radio,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import type { SkillGroup, NavItem } from "@/lib/db/types";

const iconMap: Record<string, LucideIcon> = {
  code: Code,
  layout: LayoutPanelTop,
  server: Server,
  shield: ShieldCheck,
  wrench: Wrench,
  book: BookOpen,
};

const GROUP_THEMES = [
  {
    card: "border-indigo-500/20 hover:border-indigo-500/45",
    iconBox: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    chip: "border-indigo-500/20 bg-indigo-500/[0.06] text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/15",
  },
  {
    card: "border-emerald-500/20 hover:border-emerald-500/45",
    iconBox: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    chip: "border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15",
  },
  {
    card: "border-violet-500/20 hover:border-violet-500/45",
    iconBox: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
    chip: "border-violet-500/20 bg-violet-500/[0.06] text-violet-700 dark:text-violet-300 hover:bg-violet-500/15",
  },
  {
    card: "border-orange-500/20 hover:border-orange-500/45",
    iconBox: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    chip: "border-orange-500/20 bg-orange-500/[0.06] text-orange-700 dark:text-orange-300 hover:bg-orange-500/15",
  },
  {
    card: "border-sky-500/20 hover:border-sky-500/45",
    iconBox: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    chip: "border-sky-500/20 bg-sky-500/[0.06] text-sky-700 dark:text-sky-300 hover:bg-sky-500/15",
  },
  {
    card: "border-rose-500/20 hover:border-rose-500/45",
    iconBox: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    chip: "border-rose-500/20 bg-rose-500/[0.06] text-rose-700 dark:text-rose-300 hover:bg-rose-500/15",
  },
];

interface SkillsProps {
  skillGroups: SkillGroup[];
  nav: NavItem[];
}

export function Skills({ skillGroups }: SkillsProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-t border-line py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 aura-mesh opacity-60" />

      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label="02 — Engineering Stack"
            title={
              <>
                Skills backed by{" "}
                <span className="text-gradient">shipped systems.</span>
              </>
            }
            description="Grouped by where each tool sits in production. No percentage bars — live architecture, strict types, and deployed products are the evidence."
          />
          <p className="max-w-xs font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-muted-2 lg:text-right">
            TypeScript-first
            <br />
            PostgreSQL when it matters
            <br />
            realtime when it fits
          </p>
        </div>

        {/* Top Creative Bento Row: Live Animated System Architecture + Engineering Impact */}
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {/* System Architecture Flow Card */}
          <Reveal className="lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-2xl border border-indigo-500/20 bg-surface p-6 shadow-card">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.06] via-transparent to-violet-500/[0.06]" />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
                    System Architecture
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">
                    Live Request &amp; Realtime Flow
                  </h3>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live Edge
                </span>
              </div>

              {/* Animated Node Flow with Traveling Data Packets */}
              <div className="relative mt-7 grid gap-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-2">
                <motion.div
                  whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
                  className="rounded-xl border border-indigo-500/30 bg-surface-2 p-3.5 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                    <Cpu className="size-4" />
                    <span className="font-mono text-xs font-semibold">Next.js Edge</span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted">SSR · App Router · Auth</p>
                </motion.div>

                <div className="relative hidden h-1 w-10 overflow-hidden rounded-full bg-indigo-500/20 sm:block">
                  {!reduce && (
                    <motion.span
                      animate={{ x: ["-100%", "220%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-y-0 w-5 rounded-full bg-gradient-to-r from-transparent via-indigo-500 to-violet-500"
                    />
                  )}
                </div>

                <motion.div
                  whileHover={reduce ? undefined : { y: -4, scale: 1.02 }}
                  className="rounded-xl border border-violet-500/30 bg-surface-2 p-3.5 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
                    <Server className="size-4" />
                    <span className="font-mono text-xs font-semibold">Node API</span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted">Rate Limit · Zod · JWT</p>
                </motion.div>

                <div className="relative hidden h-1 w-10 overflow-hidden rounded-full bg-violet-500/20 sm:block">
                  {!reduce && (
                    <motion.span
                      animate={{ x: ["-100%", "220%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.45 }}
                      className="absolute inset-y-0 w-5 rounded-full bg-gradient-to-r from-transparent via-violet-500 to-emerald-500"
                    />
                  )}
                </div>

                <div className="space-y-2.5">
                  <motion.div
                    whileHover={reduce ? undefined : { x: 4 }}
                    className="rounded-xl border border-emerald-500/30 bg-surface-2 p-3 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                      <Database className="size-3.5" />
                      <span className="font-mono text-[11px] font-semibold">PostgreSQL RLS</span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted">Tenant Isolation · Prisma</p>
                  </motion.div>
                  <motion.div
                    whileHover={reduce ? undefined : { x: 4 }}
                    className="rounded-xl border border-orange-500/30 bg-surface-2 p-3 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400">
                      <Radio className="size-3.5" />
                      <span className="font-mono text-[11px] font-semibold">WebRTC / Socket.io</span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-muted">P2P Audio · E2EE Sync</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Engineering Impact Card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-2xl border border-emerald-500/20 bg-surface p-6 shadow-card">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/[0.06] via-transparent to-teal-500/[0.05]" />
              <div className="relative">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
                  Engineering Impact
                </p>
                <h3 className="mt-1 text-lg font-semibold text-ink">
                  Production-Grade Craft
                </h3>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: Rocket,
                      title: "3+ Live Apps",
                      sub: "Production SaaS & PWAs",
                      color: "text-indigo-500",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Multi-Tenant",
                      sub: "Postgres RLS & RBAC",
                      color: "text-emerald-500",
                    },
                    {
                      icon: Zap,
                      title: "Real-Time P2P",
                      sub: "WebRTC & WebSockets",
                      color: "text-orange-500",
                    },
                    {
                      icon: Terminal,
                      title: "Strict TS",
                      sub: "End-to-end type safety",
                      color: "text-violet-500",
                    },
                  ].map((tile) => (
                    <motion.div
                      key={tile.title}
                      whileHover={reduce ? undefined : { scale: 1.05, y: -2 }}
                      transition={{ type: "spring", stiffness: 360, damping: 20 }}
                      className="rounded-xl border border-line bg-surface-2 p-3 transition-colors hover:border-emerald-500/35"
                    >
                      <tile.icon className={`size-4 ${tile.color}`} />
                      <p className="mt-2 text-xs font-semibold text-ink">{tile.title}</p>
                      <p className="mt-0.5 text-[11px] text-muted">{tile.sub}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Categorized Stack Grid */}
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => {
            const Icon = iconMap[group.icon] ?? Code;
            const theme = GROUP_THEMES[groupIndex % GROUP_THEMES.length];
            return (
              <Reveal key={group.title} delay={groupIndex * 0.05}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -5 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className={`group h-full rounded-2xl border bg-surface p-5 shadow-xs transition-all duration-300 hover:shadow-card ${theme.card}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`grid size-9 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${theme.iconBox}`}>
                      <Icon className="size-4" />
                    </span>
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-2">
                      0{groupIndex + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-semibold text-ink">{group.title}</h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {group.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                        whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                        whileHover={reduce ? undefined : { y: -2, scale: 1.06 }}
                        viewport={{ once: true }}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 20,
                          delay: skillIndex * 0.025,
                        }}
                        className={`cursor-default rounded-lg border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors ${theme.chip}`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
