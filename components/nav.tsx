"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = navLinks
      .map((link) => link.href.split("#")[1])
      .filter(Boolean) as string[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const openCommand = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50">
      <div className="container-x pt-3 sm:pt-4">
        <div
          className={cn(
            "flex h-16 items-center justify-between rounded-2xl border px-3 transition-all duration-300 sm:px-4",
            scrolled
              ? "border-line bg-surface/85 shadow-[0_12px_40px_-10px_rgba(79,70,229,0.12)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Ankit Bhalke — home"
            onClick={() => setOpen(false)}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-orange-500 font-mono text-[13px] font-semibold text-white shadow-md shadow-indigo-500/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
              AB
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[13px] font-semibold tracking-[-0.01em] text-ink">
                Ankit Bhalke
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                Software Engineer
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const id = link.href.split("#")[1];
              const isActive = active === id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
                    isActive ? "text-accent" : "text-muted hover:text-ink",
                  )}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-indigo-600 via-violet-500 to-orange-500"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="mr-1 hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400 xl:flex">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              Open to SDE internships
            </span>

            <button
              type="button"
              onClick={openCommand}
              className="hidden items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] text-muted transition-colors hover:border-accent/40 hover:text-ink md:flex"
              aria-label="Open command palette"
            >
              <Command className="size-3" />
              <span>K</span>
            </button>

            <ThemeToggle />

            <Link
              href="/resume"
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 px-4 py-2 text-[12px] font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/30 sm:flex"
            >
              Resume
              <ArrowUpRight className="size-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid size-9 place-items-center rounded-full border border-line bg-surface-2 text-muted transition-colors hover:text-ink lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="container-x lg:hidden"
          >
            <div className="mt-2 rounded-2xl border border-line bg-surface/95 p-4 shadow-2xl backdrop-blur-xl">
              <nav className="flex flex-col" aria-label="Mobile">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line py-3.5 text-lg font-medium tracking-[-0.02em] text-ink last:border-none"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[10px] text-accent">
                      0{index + 1}
                    </span>
                  </Link>
                ))}
              </nav>
              <div className="mt-4 flex items-center justify-between gap-3">
                <Link
                  href="/resume"
                  onClick={() => setOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  Resume
                  <ArrowUpRight className="size-4" />
                </Link>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm font-medium text-ink"
                >
                  GitHub
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                Open to SDE internships
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
