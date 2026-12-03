"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, AlertCircle, User } from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  [error];
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to create account");
        setLoading(false);
        return;
      }

      setLoading(false);
      router.push("/login");
      router.refresh();
    } catch (err) {
      setError("Something went wrong. Try again.");
      setLoading(false);
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-bg">
      <div className="w-full max-w-md space-y-6 p-4 sm:p-8">
        <div className="flex flex-col items-center">
          <div className="size-16 rounded-full border border-accent/30 bg-accent-soft grid place-items-center mb-4">
            <span className="text-[24px] font-bold text-accent">AB</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
          <p className="text-muted text-sm">
            Set up your CMS Admin access
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          {error && (
            <div className="mb-4 rounded-lg border border-red/20 bg-red/5 px-3 py-2 text-sm text-red flex items-center gap-2">
              <AlertCircle className="size-4" />
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                Full name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 size-4 text-muted-2" />
                <input
                  type="text"
                  name="name"
                  placeholder="Ankit Bhalke"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="block w-full pl-9 rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 size-4 text-muted-2" />
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="block w-full pl-9 rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-2 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 size-4 text-muted-2" />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="block w-full pl-9 rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-sm focus:border-accent focus:outline-none transition-colors disabled:opacity-50"
                  disabled={loading}
                />
              </div>
              <p className="mt-1 text-xs text-muted-2">
                Minimum 6 characters
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-[#171208] hover:bg-accent-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin size-4" viewBox="0 0 24 24">
                    <circle
                      className="text-[#171208]"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      strokeDasharray="60 20"
                      strokeDashoffset="0"
                    />
                  </svg>
                  Creating…
                </span>
              ) : (
                <span>Create account</span>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-muted-2">
          Already have an account?{" "}
          <Link href="/login" className="text-accent hover:text-accent/80">
            Sign in
          </Link>
        </p>

        <p className="text-center text-xs text-muted-2">
          <Link href="/" className="text-accent hover:text-accent/80">
            ← Back to portfolio
          </Link>
        </p>
      </div>
    </main>
  );
}
