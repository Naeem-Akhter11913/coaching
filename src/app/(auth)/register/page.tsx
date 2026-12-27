"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
import { GRADE_RULES, GRADES, type Grade } from "@/config/curriculum";
import { registerDemoUser, setSessionUser } from "@/lib/auth";
import { Toast } from "@/components/ui/Toast";

export default function StudentRegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [grade, setGrade] = useState<Grade>(10);
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const rule = GRADE_RULES[grade];
  const strength = Math.min(
    4,
    (password.length >= 6 ? 1 : 0) +
      (password.length >= 10 ? 1 : 0) +
      (/[A-Z]/.test(password) ? 1 : 0) +
      (/[0-9]/.test(password) ? 1 : 0)
  );

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setLoading(true);
    const user = {
      name: name.trim(),
      email: email.trim(),
      role: "student" as const,
      grade,
    };

    registerDemoUser(user);
    setSessionUser(user);
    setToast(`Student account created for ${user.name}! Opening dashboard...`);

    setTimeout(() => {
      router.push("/student");
    }, 600);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex items-center justify-center p-4">
      {/* Ambient Animated Orbs (matches login) */}
      <div className="pointer-events-none absolute -top-28 -left-28 h-96 w-96 rounded-full bg-indigo-600/25 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl animate-float-slow" />

      <div className="w-full max-w-5xl grid lg:grid-cols-2 rounded-3xl border border-white/10 bg-slate-900/70 backdrop-blur-xl shadow-2xl overflow-hidden animate-fade-up">
        {/* Left Brand Panel (matches login) */}
        <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-indigo-600/25 via-slate-900 to-emerald-600/15 border-r border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-emerald-200">
              <Sparkles className="h-3.5 w-3.5" /> Student Enrollment
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight leading-tight">
              Join Your Batch.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-indigo-300">
                Learn Every Day.
              </span>
            </h1>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Registration is exclusively for <strong>students</strong>. Select your class (5–10 for all
              subjects, or 11–12 for Arts) and get instant access to daily homework, doubts, PYQs,
              tests, and fees.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
              <p className="text-xs font-semibold text-emerald-300">Classes 5–10</p>
              <p className="text-xs text-slate-300 mt-0.5">
                All subjects included with daily assignments and weekly tests.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
              <p className="text-xs font-semibold text-indigo-300">Classes 11–12 (Arts Only)</p>
              <p className="text-xs text-slate-300 mt-0.5">
                History, Political Science, Geography, Economics, and English.
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Panel (matches login) */}
        <div className="p-8 sm:p-10 bg-white text-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 px-2.5 py-0.5 text-[11px] font-semibold mb-1.5">
                <GraduationCap className="h-3.5 w-3.5" /> Student Registration
              </div>
              <h2 className="text-2xl font-bold">Create Student Account</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Teachers are added by admin — students register here
              </p>
            </div>
            <Link href="/" className="text-xs font-semibold text-indigo-600 hover:underline">
              Public Site
            </Link>
          </div>

          <form onSubmit={handleRegister} className="mt-6 space-y-3.5">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Student Name
                </label>
                <div className="relative">
                  <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Sharma"
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Parent WhatsApp
                </label>
                <div className="relative">
                  <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="9811100011"
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student Email
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-slate-800">Class (5–12)</label>
                <span className="rounded-full bg-emerald-600 text-white px-2.5 py-0.5 text-[11px] font-semibold uppercase">
                  {rule.stream === "arts" ? "Arts Only" : "All Subjects"}
                </span>
              </div>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value) as Grade)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {GRADE_RULES[g].label}
                  </option>
                ))}
              </select>
              <div className="flex flex-wrap gap-1.5">
                {rule.subjects.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2 py-0.5 text-[11px] text-slate-700"
                  >
                    <Check className="h-3 w-3 text-emerald-600" /> {sub}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  required
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password (min 6 chars)"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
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
              <div className="mt-2 flex gap-1.5">
                {[1, 2, 3, 4].map((bar) => (
                  <div
                    key={bar}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      strength >= bar ? "bg-emerald-600" : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-3 text-sm font-semibold text-white transition-all active:scale-[0.99] animate-pulse-ring"
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create Student Account & Continue
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-indigo-600 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      <Toast message={toast} />
    </div>
  );
}
