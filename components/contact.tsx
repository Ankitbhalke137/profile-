"use client";

import { useState } from "react";
import { z } from "zod";
import Link from "next/link";
import { Mail, ArrowUpRight, GitFork, AtSign, Phone, Send } from "lucide-react";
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

export function Contact({ site, nav }: ContactProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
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

  return (
    <section id="contact" className="relative scroll-mt-24 border-t border-line py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
              04 — Contact
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight">
              Let&apos;s build something together.
            </h2>
          </div>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.16em] text-muted-2">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <GitFork className="size-3.5" />
              GitHub
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <AtSign className="size-3.5" />
              LinkedIn
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <InstagramIcon className="size-3.5" />
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-2">
                Get in touch
              </p>
              <p className="mt-2 text-pretty text-[15px] leading-7 text-muted">
                Open to SDE internships, freelance projects, and
                collaborations. Send me a message or reach out directly.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4 hover:border-accent/40 transition-colors"
              >
                <Mail className="size-4 text-accent" />
                <div>
                  <p className="font-medium">{email}</p>
                  <p className="text-xs text-muted-2">Email me directly</p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4 hover:border-accent/40 transition-colors">
                <MapPinIcon className="size-4 text-accent" />
                <div>
                  <p className="font-medium">{location}</p>
                  <p className="text-xs text-muted-2">Based in Pune, India</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                    className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  required
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  required
                  className="block w-full rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-[#171208] hover:bg-accent-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="size-3.5" />
                {isSubmitting ? "Sending…" : "Send message"}
              </button>
            </form>

            {submitStatus === "success" && (
              <div className="mt-6 rounded-xl border border-green/20 bg-green/5 px-4 py-3 text-sm text-green">
                Message sent! I&apos;ll get back to you soon.
              </div>
            )}
            {submitStatus === "error" && (
              <div className="mt-6 rounded-xl border border-red/20 bg-red/5 px-4 py-3 text-sm text-red">
                Something went wrong. Please email me directly instead.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function MapPinIcon({ className }: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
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
