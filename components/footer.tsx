import Link from "next/link";
import { ArrowUpRight, GitFork, AtSign, Mail } from "lucide-react";
import type { Site, NavItem } from "@/lib/db/types";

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

interface FooterProps {
  site: Site | null;
  nav: NavItem[];
}

export function Footer({ site, nav }: FooterProps) {
  const githubUrl = site?.github ?? "https://github.com/Ankitbhalke137";
  const linkedinUrl = site?.linkedin ?? "#";
  const instagramUrl = site?.instagram ?? "#";
  const email = site?.email ?? "bhalkeankit@gmail.com";

  return (
    <footer className="no-print relative overflow-hidden border-t border-line bg-surface">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
      <div className="container-x py-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-orange-500 font-mono text-[13px] font-semibold text-white shadow-sm">
                AB
              </span>
              <span className="text-sm font-semibold text-ink">
                {site?.name ?? "Ankit Bhalke"}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Software engineer in Pune, building full-stack products and
              realtime systems. Open to SDE internships.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/resume"
              className="text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              Resume
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-2">
            © {new Date().getFullYear()} {site?.name ?? "Ankit Bhalke"} ·
            Built with Next.js &amp; Motion
          </p>
          <div className="flex items-center gap-2">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid size-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600"
            >
              <GitFork className="size-4" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-all hover:-translate-y-0.5 hover:border-sky-500/40 hover:text-sky-600"
            >
              <AtSign className="size-4" />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid size-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-all hover:-translate-y-0.5 hover:border-orange-500/40 hover:text-orange-600"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              className="grid size-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-600"
            >
              <Mail className="size-4" />
            </a>
            <Link
              href="/resume"
              className="ml-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent transition-colors hover:text-accent-2"
            >
              Resume <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
