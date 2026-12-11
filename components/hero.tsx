"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  GitFork,
  Lock,
  MapPin,
  Radio,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Site, Stat, NavItem } from "@/lib/db/types";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const MARQUEE_STACK = [
  "TypeScript",
  "Next.js 16",
  "React 19",
  "Node.js",
  "PostgreSQL RLS",
  "Prisma",
  "WebRTC",
  "Socket.io",
  "Web Crypto E2EE",
  "Docker",
  "Tailwind CSS",
  "Redis",
];

const CODE_TABS = [
  {
    id: "rls",
    label: "rls-policy.ts",
    footer: "24ms latency · 100% tenant isolation verified",
    lines: [
      { n: "01", text: "// ClassForge — Multi-tenant Row-Level Security", tone: "muted" },
      { n: "02", text: "import { db } from '@/lib/db/prisma';", tone: "indigo" },
      { n: "03", text: "", tone: "plain" },
      { n: "04", text: "export async function withTenant<T>(", tone: "violet" },
      { n: "05", text: "  tenantId: string, userId: string,", tone: "plain" },
      { n: "06", text: "  query: (tx: TenantTx) => Promise<T>", tone: "plain" },
      { n: "07", text: "): Promise<T> {", tone: "plain" },
      { n: "08", text: "  return db.$transaction(async (tx) => {", tone: "indigo" },
      { n: "09", text: "    await tx.$executeRaw`SET LOCAL app.tenant_id = ${tenantId}`;", tone: "emerald" },
      { n: "10", text: "    await verifyRBAC(tx, tenantId, userId);", tone: "coral" },
      { n: "11", text: "    return query(tx);", tone: "plain" },
      { n: "12", text: "  });", tone: "plain" },
      { n: "13", text: "}", tone: "plain" },
    ],
  },
  {
    id: "webrtc",
    label: "webrtc-fsm.ts",
    footer: "ICE restart + reconnect · 0 dropped audio frames",
    lines: [
      { n: "01", text: "// VoiceCall PWA — Resilient Call State Machine", tone: "muted" },
      { n: "02", text: "type CallState = 'idle' | 'ringing' | 'connected' | 'reconnecting';", tone: "indigo" },
      { n: "03", text: "", tone: "plain" },
      { n: "04", text: "export function handleIceState(peer: RTCPeerConnection) {", tone: "violet" },
      { n: "05", text: "  peer.oniceconnectionstatechange = async () => {", tone: "plain" },
      { n: "06", text: "    if (peer.iceConnectionState === 'disconnected') {", tone: "coral" },
      { n: "07", text: "      const offer = await peer.createOffer({ iceRestart: true });", tone: "emerald" },
      { n: "08", text: "      await peer.setLocalDescription(offer);", tone: "plain" },
      { n: "09", text: "      signal.emit('webrtc:offer', { offer });", tone: "indigo" },
      { n: "10", text: "    }", tone: "plain" },
      { n: "11", text: "  };", tone: "plain" },
      { n: "12", text: "}", tone: "plain" },
    ],
  },
  {
    id: "e2ee",
    label: "e2ee.ts",
    footer: "ECDH P-256 + AES-256-GCM · zero-knowledge server",
    lines: [
      { n: "01", text: "// Eduspear — Client-Side Web Crypto Encryption", tone: "muted" },
      { n: "02", text: "export async function encryptPayload(", tone: "violet" },
      { n: "03", text: "  sharedKey: CryptoKey, plaintext: string", tone: "plain" },
      { n: "04", text: ") {", tone: "plain" },
      { n: "05", text: "  const iv = crypto.getRandomValues(new Uint8Array(12));", tone: "emerald" },
      { n: "06", text: "  const encoded = new TextEncoder().encode(plaintext);", tone: "plain" },
      { n: "07", text: "  const cipher = await crypto.subtle.encrypt(", tone: "indigo" },
      { n: "08", text: "    { name: 'AES-GCM', iv }, sharedKey, encoded", tone: "coral" },
      { n: "09", text: "  );", tone: "plain" },
      { n: "10", text: "  return { iv, cipher: new Uint8Array(cipher) };", tone: "plain" },
      { n: "11", text: "}", tone: "plain" },
    ],
  },
] as const;

const toneClass: Record<string, string> = {
  muted: "text-slate-400 italic",
  indigo: "text-indigo-600 dark:text-indigo-400",
  violet: "text-violet-600 dark:text-violet-400 font-medium",
  emerald: "text-emerald-600 dark:text-emerald-400",
  coral: "text-orange-600 dark:text-orange-400",
  plain: "text-slate-700 dark:text-slate-200",
};

interface HeroProps {
  site: Site | null;
  stats: Stat[];
  nav: NavItem[];
}

export function Hero({ site, stats }: HeroProps) {
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 20,
  });

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const githubUrl = site?.github ?? "https://github.com/Ankitbhalke137";
  const location = site?.location ?? "Pune, India";
  const instagramUrl = site?.instagram ?? "#";
  const currentTab = CODE_TABS[activeTab];

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_15%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-0 hero-glow" />

      {/* Drifting Animated Aura Orbs */}
      {!reduce && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 45, -25, 0], y: [0, -30, 20, 0], scale: [1, 1.12, 0.96, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[8%] top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -40, 30, 0], y: [0, 35, -20, 0], scale: [1, 0.94, 1.1, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[22%] top-56 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, 30, -20, 0], y: [0, 25, -35, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[10%] top-32 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl"
          />
        </div>
      )}

      <div className="container-x relative">
        <div className="grid items-center gap-14 pb-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12 lg:pb-16">
          <motion.div
            variants={container}
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "show"}
          >
            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Open to SDE internships
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted shadow-xs">
                <MapPin className="size-3 text-indigo-500" />
                {location}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-balance text-[2.55rem] font-bold leading-[1.04] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.15rem]"
            >
              I build{" "}
              <span className="text-gradient">full-stack products</span> that
              hold up under real users.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-pretty text-[15px] leading-7 text-muted sm:text-base"
            >
              CS student at PW Institute of Innovation. I&apos;ve shipped a
              multi-tenant school ERP, a WebRTC calling PWA, and an
              end-to-end encrypted collaboration platform — engineered from
              schema to UI.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  href="/#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-shadow hover:shadow-xl hover:shadow-indigo-500/35"
                >
                  View selected work
                  <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </Link>
              </motion.div>
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: 0.97 }}>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink shadow-xs transition-colors hover:border-indigo-500/40"
                >
                  <FileText className="size-4 text-indigo-500" />
                  Resume
                </Link>
              </motion.div>
              <motion.a
                whileHover={reduce ? undefined : { y: -3, rotate: -6 }}
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid size-11 place-items-center rounded-full border border-line bg-surface text-muted shadow-xs transition-colors hover:border-indigo-500/40 hover:text-indigo-600"
              >
                <GitFork className="size-4" />
              </motion.a>
              <motion.a
                whileHover={reduce ? undefined : { y: -3, rotate: 6 }}
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full border border-line bg-surface text-muted shadow-xs transition-colors hover:border-orange-500/40 hover:text-orange-600"
              >
                <InstagramIcon className="size-4" />
              </motion.a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + idx * 0.1, duration: 0.45 }}
                >
                  <p className="font-mono text-xl font-bold tracking-tight text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-2">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
              <Link
                href="/#contact"
                className="group ml-auto flex items-center gap-1.5 self-end font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent transition-colors hover:text-accent-2"
              >
                Let&apos;s talk
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </motion.div>

          {/* 3D Interactive Tilt IDE + Floating Badges Showcase */}
          <motion.div
            ref={cardRef}
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.95 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={reduce ? undefined : { perspective: 1100 }}
            className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none"
          >
            <motion.div
              style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="aura-border relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card"
            >
              {/* Editor Chrome + Tabs */}
              <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-rose-400" />
                  <span className="size-2.5 rounded-full bg-amber-400" />
                  <span className="size-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="ml-2 flex flex-1 items-center gap-1 overflow-x-auto">
                  {CODE_TABS.map((tab, i) => {
                    const active = i === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(i)}
                        className={cn(
                          "relative rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors whitespace-nowrap",
                          active
                            ? "bg-surface font-semibold text-indigo-600 dark:text-indigo-400 shadow-xs"
                            : "text-muted hover:text-ink",
                        )}
                      >
                        {tab.label}
                        {active && (
                          <motion.span
                            layoutId="hero-code-tab"
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            className="absolute inset-x-1.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-orange-500"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Code Body */}
              <div className="relative min-h-[268px] bg-surface p-4 font-mono text-[11.5px] leading-6 sm:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={reduce ? false : { opacity: 0, x: 10 }}
                    animate={reduce ? undefined : { opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-0.5 overflow-x-auto"
                  >
                    {currentTab.lines.map((line, lineIdx) => (
                      <motion.div
                        key={line.n}
                        initial={reduce ? false : { opacity: 0, x: -6 }}
                        animate={reduce ? undefined : { opacity: 1, x: 0 }}
                        transition={{ delay: lineIdx * 0.025, duration: 0.25 }}
                        className="flex gap-3 whitespace-pre"
                      >
                        <span className="select-none text-muted-2/60">{line.n}</span>
                        <span className={toneClass[line.tone]}>{line.text}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Live Validation Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px]">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-3.5" />
                  {currentTab.footer}
                </span>
                <span className="flex items-center gap-1 rounded-md bg-indigo-500/10 px-2 py-0.5 text-indigo-600 dark:text-indigo-300">
                  <Sparkles className="size-2.5" />
                  Interactive 3D
                </span>
              </div>
            </motion.div>

            {/* Floating Aura Proof Pills */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0], rotate: [0, 1.5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-3 top-14 hidden items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-surface/95 px-3 py-1.5 font-mono text-[10px] font-semibold text-emerald-700 shadow-lg backdrop-blur-md dark:text-emerald-300 sm:flex"
            >
              <ShieldCheck className="size-3.5 text-emerald-500" />
              Sub-50ms RLS
            </motion.div>

            <motion.div
              animate={reduce ? undefined : { y: [0, 8, 0], rotate: [0, -1.5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-2 bottom-24 hidden items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-surface/95 px-3 py-1.5 font-mono text-[10px] font-semibold text-indigo-700 shadow-lg backdrop-blur-md dark:text-indigo-300 sm:flex"
            >
              <Radio className="size-3.5 text-indigo-500" />
              WebRTC P2P
            </motion.div>

            <motion.div
              animate={reduce ? undefined : { y: [0, -7, 0], rotate: [0, -1, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-3 bottom-12 hidden items-center gap-1.5 rounded-xl border border-orange-500/30 bg-surface/95 px-3 py-1.5 font-mono text-[10px] font-semibold text-orange-700 shadow-lg backdrop-blur-md dark:text-orange-300 sm:flex"
            >
              <Lock className="size-3.5 text-orange-500" />
              E2EE Crypto
            </motion.div>
          </motion.div>
        </div>

        {/* Continuous Smooth Tech Marquee */}
        <div className="marquee border-t border-line py-5">
          <div className="marquee-track flex items-center gap-4">
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] font-medium text-muted shadow-xs"
              >
                <span className="size-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-orange-500" />
                {tech}
              </span>
            ))}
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
