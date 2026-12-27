import Link from "next/link";
import { initialAssignments, initialFees, initialNotices, initialTests } from "@/data/mockData";

export default function StudentHomePage() {
  const myFee = initialFees[0];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome, Aarav</h1>
        <p className="text-sm text-slate-500">Class 10 • All Subjects Batch</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Pending Assignments</p>
          <p className="text-2xl font-bold mt-1">{initialAssignments.filter((a) => a.status === "pending").length}</p>
          <Link href="/student/assignments" className="text-xs text-emerald-600 font-medium mt-2 inline-block">
            Submit homework →
          </Link>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Latest Test Score</p>
          <p className="text-2xl font-bold mt-1">{initialTests[0].results[0].scored}/{initialTests[0].totalMarks}</p>
          <Link href="/student/tests" className="text-xs text-emerald-600 font-medium mt-2 inline-block">
            View ranks →
          </Link>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Fee Status ({myFee.month})</p>
          <p className="text-2xl font-bold text-rose-600 mt-1 capitalize">{myFee.status}</p>
          <Link href="/student/fees" className="text-xs text-emerald-600 font-medium mt-2 inline-block">
            Fee details →
          </Link>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-bold text-sm mb-3">Latest Notices</h2>
        <div className="space-y-2">
          {initialNotices.map((n) => (
            <div key={n.id} className="text-xs border-b border-slate-100 pb-2 last:border-none">
              <span className="font-semibold text-slate-900">{n.title}</span> — <span className="text-slate-600">{n.body}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
