import Link from "next/link";
import { initialAssignments, initialFees, initialStudents, initialTests } from "@/data/mockData";

export default function AdminOverviewPage() {
  const pendingFees = initialFees.filter((f) => f.status === "pending").length;
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Admin Overview</h1>
      <p className="text-sm text-slate-500 mt-1">Quick snapshot of your coaching center.</p>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Total Students</p>
          <p className="text-2xl font-bold mt-1">{initialStudents.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Pending Fee Dues</p>
          <p className="text-2xl font-bold text-rose-600 mt-1">{pendingFees}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Active Assignments</p>
          <p className="text-2xl font-bold mt-1">{initialAssignments.length}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs text-slate-500">Tests Recorded</p>
          <p className="text-2xl font-bold mt-1">{initialTests.length}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/students" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Add Student
        </Link>
        <Link href="/admin/assignments" className="rounded-lg bg-white border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
          Post Daily Assignment
        </Link>
        <Link href="/admin/fees" className="rounded-lg bg-white border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
          Share Fee Reminders
        </Link>
      </div>
    </div>
  );
}
