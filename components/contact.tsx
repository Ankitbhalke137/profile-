"use client";

import { useState } from "react";
import { z } from "zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AtSign,
  CheckCircle2,
  Database,
  GitFork,
  Lock,
  Mail,
  MapPin,
  Play,
  Send,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Site, NavItem } from "@/lib/db/types";

interface ContactProps {
  site: Site | null;
  nav: NavItem[];
}

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(2, "Subject must be at least 2 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact({ site }: ContactProps) {
  const reduce = useReducedMotion();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [simStep, setSimStep] = useState<"idle" | "client" | "auth" | "postgres" | "verified">("idle");
  const [formData, setFormData] = useState<ContactFormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const email = site?.email ?? "bhalkeankit@gmail.com";
  const location = site?.location ?? "Pune, India";
  const githubUrl = site?.github ?? "https://github.com/Ankitbhalke137";
  const linkedinUrl = site?.linkedin ?? "#";
  const instagramUrl = site?.instagram ?? "#";

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const runSimulator = () => {
    if (simStep !== "idle" && simStep !== "verified") return;
    setSimStep("client");
    setTimeout(() => setSimStep("auth"), 450);
    setTimeout(() => setSimStep("postgres"), 900);
    setTimeout(() => setSimStep("verified"), 1400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const parsed = contactSchema.safeParse(formData);
    if (!parsed.success) {
      setSubmitStatus("error");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (res.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isRunning = simStep === "client" || simStep === "auth" || simStep === "postgres";

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-line py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 aura-mesh opacity-55" />

      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
              05 — Playground &amp; Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Let&apos;s build{" "}
              <span className="text-gradient">something together.</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium">
            <motion.a
              whileHover={reduce ? undefined : { y: -3 }}
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-ink shadow-xs transition-colors hover:border-indigo-500/40 hover:text-indigo-600"
            >
              <GitFork className="size-3.5 text-indigo-500" />
              GitHub
            </motion.a>
            <motion.a
              whileHover={reduce ? undefined : { y: -3 }}
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-ink shadow-xs transition-colors hover:border-sky-500/40 hover:text-sky-600"
            >
              <AtSign className="size-3.5 text-sky-500" />
              LinkedIn
            </motion.a>
            <motion.a
              whileHover={reduce ? undefined : { y: -3 }}
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-ink shadow-xs transition-colors hover:border-orange-500/40 hover:text-orange-600"
            >
              <InstagramIcon className="size-3.5 text-orange-500" />
              Instagram
            </motion.a>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Left: Interactive Architecture Simulator + Direct Info */}
          <div className="space-y-6">
            <div className="aura-border rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                    Interactive Simulator
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-ink">
                    Test E2EE + PostgreSQL RLS Flow
                  </h3>
                </div>
                <motion.button
                  whileHover={reduce ? undefined : { scale: 1.05 }}
                  whileTap={reduce ? undefined : { scale: 0.95 }}
                  type="button"
                  onClick={runSimulator}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3.5 py-2 font-mono text-[11px] font-semibold text-white shadow-sm"
                >
                  <Play className="size-3 fill-current" />
                  {isRunning ? "Running..." : simStep === "verified" ? "Re-run Check" : "Run Check"}
                </motion.button>
              </div>

              {/* Animated Step-by-Step Node Pipeline */}
              <div className="mt-6 grid grid-cols-3 items-center gap-2">
                <motion.div
                  animate={
                    simStep === "client"
                      ? { scale: 1.06, borderColor: "rgb(99, 102, 241)" }
                      : { scale: 1 }
                  }
                  className={cn(
                    "rounded-xl border bg-surface-2 p-3 text-center transition-shadow",
                    simStep === "client" ? "border-indigo-500 shadow-md shadow-indigo-500/20" : "border-indigo-500/25",
                  )}
                >
                  <Terminal className="mx-auto size-4 text-indigo-500" />
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-ink">Client</p>
                  <p className="text-[10px] text-muted">WebCrypto</p>
                </motion.div>

                <motion.div
                  animate={
                    simStep === "auth"
                      ? { scale: 1.06, borderColor: "rgb(139, 92, 246)" }
                      : { scale: 1 }
                  }
                  className={cn(
                    "relative rounded-xl border bg-surface-2 p-3 text-center transition-shadow",
                    simStep === "auth" ? "border-violet-500 shadow-md shadow-violet-500/20" : "border-violet-500/25",
                  )}
                >
                  <Lock className="mx-auto size-4 text-violet-500" />
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-ink">Auth</p>
                  <p className="text-[10px] text-muted">JWT + RBAC</p>
                  {isRunning && !reduce && (
                    <motion.span
                      animate={{ x: [-44, 44], opacity: [0, 1, 0] }}
                      transition={{ duration: 0.75, repeat: Infinity }}
                      className="absolute left-1/2 top-1/2 size-3 -translate-y-1/2 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/60"
                    />
                  )}
                </motion.div>

                <motion.div
                  animate={
                    simStep === "postgres" || simStep === "verified"
                      ? { scale: 1.06, borderColor: "rgb(16, 185, 129)" }
                      : { scale: 1 }
                  }
                  className={cn(
                    "rounded-xl border bg-surface-2 p-3 text-center transition-shadow",
                    simStep === "postgres" || simStep === "verified"
                      ? "border-emerald-500 shadow-md shadow-emerald-500/20"
                      : "border-emerald-500/25",
                  )}
                >
                  <Database className="mx-auto size-4 text-emerald-500" />
                  <p className="mt-1.5 font-mono text-[11px] font-semibold text-ink">Postgres</p>
                  <p className="text-[10px] text-muted">RLS Policy</p>
                </motion.div>
              </div>

              {/* Terminal Output */}
              <div className="mt-4 rounded-xl border border-line bg-slate-950 p-3.5 font-mono text-[11px] text-slate-300">
                <div className="text-slate-400">
                  $ verify-pipeline --tenant=org_42 --cipher=aes-gcm
                </div>
                <AnimatePresence mode="wait">
                  {simStep === "idle" && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-1.5 text-slate-400"
                    >
                      Click &quot;Run Check&quot; to simulate handshake &amp; tenant isolation.
                    </motion.div>
                  )}
                  {simStep === "client" && (
                    <motion.div
                      key="client"
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-1.5 text-indigo-400"
                    >
                      [1/3] Deriving ECDH P-256 session key on client...
                    </motion.div>
                  )}
                  {simStep === "auth" && (
                    <motion.div
                      key="auth"
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-1.5 text-violet-400"
                    >
                      [2/3] Verifying JWT signature &amp; RBAC role claims...
                    </motion.div>
                  )}
                  {simStep === "postgres" && (
                    <motion.div
                      key="postgres"
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mt-1.5 text-amber-400"
                    >
                      [3/3] Enforcing SET LOCAL app.tenant_id = &apos;org_42&apos;...
                    </motion.div>
                  )}
                  {simStep === "verified" && (
                    <motion.div
                      key="verified"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-1.5 flex items-center gap-1.5 text-emerald-400"
                    >
                      <CheckCircle2 className="size-3.5 shrink-0" />
                      18ms · E2EE handshake pass · 100% RLS isolation verified
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <motion.a
                whileHover={reduce ? undefined : { y: -3 }}
                href={`mailto:${email}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xs transition-colors hover:border-indigo-500/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Mail className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{email}</p>
                  <p className="text-xs text-muted-2">Email me directly</p>
                </div>
              </motion.a>

              <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xs">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                  <MapPin className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{location}</p>
                  <p className="text-xs text-muted-2">Open to remote &amp; onsite</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Aura Contact Form */}
          <div className="aura-border rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-7">
            <div className="mb-5 flex items-center justify-between">
              <span className="flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Fast reply · usually within 24h
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Alex Rivera"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="block w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-2/60 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    className="block w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-2/60 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="SDE Internship / Full-Stack Role"
                  value={formData.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  required
                  className="block w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-2/60 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me about the team or project..."
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  required
                  className="block w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted-2/60 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                  disabled={isSubmitting}
                />
              </div>

              <motion.button
                whileHover={reduce ? undefined : { scale: 1.02 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-shadow hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="size-4" />
                {isSubmitting ? "Sending…" : "Send message"}
              </motion.button>
            </form>

            {submitStatus === "success" && (
              <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                Message sent! I&apos;ll get back to you soon.
              </div>
            )}
            {submitStatus === "error" && (
              <div className="mt-4 rounded-xl border border-red/25 bg-red/10 px-4 py-3 text-sm text-red">
                Something went wrong. Please email me directly instead.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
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
