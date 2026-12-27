"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import { getRegisteredUsers, setSessionUser, type UserRole } from "@/lib/auth";
import { Toast } from "@/components/ui/Toast";

export default function UnifiedLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // TODO: Replace this block with your real backend call:
      // const res = await fetch("/api/auth/login", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ identifier: identifier.trim(), password }),
      // });
      // if (!res.ok) throw new Error("Invalid email/roll number or password");
      // const user = await res.json(); // { name, email, role: "student" | "teacher", grade?, subject? }

      // Temporary demo lookup from registered users
      const saved = getRegisteredUsers().find(
        (u) => u.email.toLowerCase() === identifier.trim().toLowerCase()
      );

      if (!saved) {
        setError("Account not found. Please register or check your email.");
        setLoading(false);
        return;
      }

      const resolvedRole: UserRole = saved.role;

      setSessionUser({
        name: saved.name,
        email: saved.email,
        role: resolvedRole,
        grade: saved.grade,
        subject: saved.subject,
      });

      setToast(`Welcome back, ${saved.name}! Opening dashboard...`);
      setTimeout(() => {
        router.push(resolvedRole === "teacher" ? "/admin" : "/student");
      }, 550);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex items-center justify-center p-4">
      {/* Ambient Animated Orbs */}
      <div className="pointer-events-none absolute -top-28 -left-28 h-96 w-96 rounded-full bg-indigo-600/25 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl animate-float-slow" />

      <div className="w-full max-w-5xl grid lg:grid-cols-2 rounded-3xl border border-white/10 bg-slate-900/70 backdrop-blur-xl shadow-2xl overflow-hidden animate-fade-up">
        {/* Left Interactive Brand Panel */}
        <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-indigo-600/25 via-slate-900 to-emerald-600/15 border-r border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" /> Unified Role-Based Portal
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight leading-tight">
              One Login.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-emerald-300">
                Smart Redirect.
              </span>
            </h1>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Sign in with your email or roll number. Your account role automatically opens your{" "}
              <strong>Student</strong> or <strong>Teacher / Admin</strong> dashboard.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
              <p className="text-xs font-semibold text-emerald-300">Student Access</p>
              <p className="text-xs text-slate-300 mt-0.5">
                Submit daily homework, ask doubts, download PYQs, check test rank & fees.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
              <p className="text-xs font-semibold text-indigo-300">Teacher / Admin Access</p>
              <p className="text-xs text-slate-300 mt-0.5">
                Manage 5–10 & 11–12 Arts batches, grade assignments, toggle toppers & send WhatsApp alerts.
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-10 bg-white text-slate-900 flex flex-col justify-center">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Sign In</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                You will be redirected automatically based on your role
              </p>
            </div>
            <Link href="/" className="text-xs font-semibold text-indigo-600 hover:underline">
              Public Site
            </Link>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email or Roll Number
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter email or roll number"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  required
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 py-3 text-sm font-semibold text-white transition-all active:scale-[0.99] animate-pulse-ring disabled:opacity-60"
            >
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            New student?{" "}
            <Link href="/register" className="font-semibold text-indigo-600 hover:underline">
              Create Student Account
            </Link>
          </p>
        </div>
      </div>

      <Toast message={toast} />
    </div>
  );
}