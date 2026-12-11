"use client";

import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import type { Site, Experience, NavItem } from "@/lib/db/types";

interface AboutProps {
  site: Site | null;
  experience: Experience[];
  nav: NavItem[];
}

const PRINCIPLE_ACCENTS = [
  "border-indigo-500/20 bg-indigo-500/[0.04] hover:border-indigo-500/40",
  "border-emerald-500/20 bg-emerald-500/[0.04] hover:border-emerald-500/40",
  "border-orange-500/20 bg-orange-500/[0.04] hover:border-orange-500/40",
];

const PRINCIPLE_ICON_COLORS = [
  "text-indigo-500",
  "text-emerald-500",
  "text-orange-500",
];

export function About({ site, experience }: AboutProps) {
  const reduce = useReducedMotion();
  const facts = [
    {
      icon: MapPin,
      label: "Location",
      value: site?.location ?? "Pune, India",
    },
    {
      icon: Sparkles,
      label: "Focus",
      value: "Full-stack + realtime",
    },
    {
      icon: Briefcase,
      label: "Currently",
      value: experience[0]?.role ?? "Intern @ nwo",
    },
    {
      icon: GraduationCap,
      label: "Education",
      value: "PWIOI × MSU · 2029",
    },
  ];

  const currentJob = experience[0];

  return (
    <section id="about" className="relative scroll-mt-24 border-t border-line py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <div className="aura-border noise relative overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-7">
              <div className="pointer-events-none absolute inset-0 aura-mesh opacity-70" />

              <p className="relative font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
                01 — About
              </p>

              <div className="relative mt-8 flex items-end gap-4">
                <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-orange-500 shadow-lg shadow-indigo-500/25">
                  <span className="font-mono text-3xl font-bold text-white">
                    AB
                  </span>
                </div>
                <div className="pb-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-2">
                    {site?.name ?? "Ankit Bhalke"}
                  </p>
                  <p className="mt-1 text-xl font-bold tracking-[-0.02em] text-ink">
                    {site?.role ?? "Software Engineer"}
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-muted">
                    Full-stack · realtime · security
                  </p>
                </div>
              </div>

              <p className="relative mt-6 text-[13px] leading-6 text-muted">
                I like the part of engineering where the product, the data
                model, and the failure modes all have to agree.
              </p>

              <div className="relative mt-6 space-y-2.5 border-t border-line pt-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 text-[12px]"
                  >
                    <span className="flex items-center gap-2 text-muted-2">
                      <Icon className="size-3.5 text-indigo-500" />
                      {label}
                    </span>
                    <span className="text-right font-medium text-ink">{value}</span>
                  </div>
                ))}
              </div>

              <div className="relative mt-6 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5">
                <span className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Open to SDE internships
                </span>
                <Link
                  href="/#contact"
                  className="text-emerald-600 transition-transform hover:-translate-y-0.5 dark:text-emerald-400"
                  aria-label="Contact Ankit"
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-2">
              <span>{site?.location ?? "Pune"} · IST</span>
              <span>{site?.email ?? ""}</span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              label="The longer version"
              title={
                <>
                  Curious about the parts that{" "}
                  <span className="text-gradient">break.</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-6 space-y-4 text-pretty text-[15px] leading-7 text-muted">
            <Reveal delay={0.05}>
              <p>
                I&apos;m Ankit, a computer science student at PW Institute of
                Innovation in Pune. Most of what I build starts as a question
                I can&apos;t answer from a tutorial: how does a school ERP keep
                tenants apart? How does a call survive a dropped connection?
                How do you encrypt a chat without trusting the server?
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                So far that has meant a multi-tenant school ERP on Next.js and
                PostgreSQL, a WebRTC calling PWA with push notifications, and
                an end-to-end encrypted collaboration platform. I care about
                the unglamorous parts too — auth, tenant isolation, rate
                limits, empty states, and what the UI does when the network
                disappears.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                Right now I&apos;m a {currentJob?.role ?? "Full Stack Developer"} Intern at{" "}
                {currentJob?.company ?? "nwo"}, shipping real product surface
                area. I&apos;m looking for SDE internships where I can own real
                surface area and learn from people who have shipped at scale.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                {
                  title: "Ship the whole slice",
                  body: "Schema, API, auth, UI, deploy. Understanding the edges makes the middle better.",
                },
                {
                  title: "Make failure states real",
                  body: "Loading, empty, offline, and error paths are part of the product, not polish.",
                },
                {
                  title: "Write it down",
                  body: "If I can't explain the tradeoff, I don't understand the system yet.",
                },
              ].map((principle, idx) => (
                <motion.div
                  key={principle.title}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className={`rounded-2xl border p-4 transition-colors ${PRINCIPLE_ACCENTS[idx % PRINCIPLE_ACCENTS.length]}`}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className={`size-4 ${PRINCIPLE_ICON_COLORS[idx % PRINCIPLE_ICON_COLORS.length]}`} />
                    <h3 className="text-[13px] font-semibold text-ink">{principle.title}</h3>
                  </div>
                  <p className="mt-2 text-[12px] leading-5 text-muted">
                    {principle.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-2">
                  Currently
                </p>
                <p className="mt-1 text-[13px] font-medium text-ink">
                  {currentJob?.role ?? "Developer"} ·{" "}
                  {currentJob?.company ?? "Company"}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-2">
                  Studying
                </p>
                <p className="mt-1 text-[13px] font-medium text-ink">B.Tech CS &amp; AI</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
