import Link from "next/link";
import { ArrowRight, Award, BookOpen, CheckCircle2 } from "lucide-react";
import { initialNotices, initialTests } from "@/data/mockData";

export default function HomePage() {
  const toppers = initialTests.flatMap((t) =>
    t.results
      .filter((r) => r.isTopper)
      .map((r) => ({ ...r, testTitle: t.title, total: t.totalMarks, grade: t.grade }))
  );

  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white py-20 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-block rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 text-xs font-medium text-indigo-200">
            Admissions Open • Focused Batch Coaching
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight">
            Strong Foundations for Class 5–10 & Dedicated Arts for 11–12
          </h1>
          <p className="mt-4 text-slate-300 max-w-2xl mx-auto text-base">
            Daily assignments, PYQs, weekly & monthly tests, doubt support, and transparent fee tracking—all in one simple place.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
            >
              Explore Courses <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Student & Admin Login
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 p-6 bg-white">
          <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm">
            <BookOpen className="h-4 w-4" /> Classes 5 to 10
          </div>
          <h2 className="mt-2 text-xl font-bold">All Subjects Mastery</h2>
          <p className="mt-2 text-sm text-slate-600">
            Mathematics, Science, Social Studies/Science, English, and Hindi with daily homework and weekly tests.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 p-6 bg-white">
          <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
            <CheckCircle2 className="h-4 w-4" /> Classes 11 to 12 (Arts Only)
          </div>
          <h2 className="mt-2 text-xl font-bold">Humanities & Board Prep</h2>
          <p className="mt-2 text-sm text-slate-600">
            History, Political Science, Geography, Economics, and English with PYQ drills and monthly assessments.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
            <Award className="h-5 w-5 text-amber-500" /> Recent Toppers
          </h3>
          <div className="space-y-3">
            {toppers.map((tp, i) => (
              <div key={i} className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{tp.studentName}</p>
                  <p className="text-xs text-slate-600">Class {tp.grade} • {tp.testTitle}</p>
                </div>
                <span className="rounded-lg bg-amber-500 px-3 py-1 text-xs font-bold text-white">
                  {tp.scored}/{tp.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-4">Latest Notices</h3>
          <div className="space-y-3">
            {initialNotices.map((n) => (
              <div key={n.id} className="rounded-xl border border-slate-200 p-4 bg-white">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="rounded bg-indigo-50 text-indigo-700 px-2 py-0.5 font-medium">{n.tag}</span>
                  <span className="text-slate-400">{n.date}</span>
                </div>
                <p className="font-semibold text-sm">{n.title}</p>
                <p className="text-xs text-slate-600 mt-1">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
