import Link from "next/link";
import { initialAssignments } from "@/data/mockData";

export default function StudentAssignmentsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Assignments</h1>
      <div className="mt-4 space-y-3">
        {initialAssignments.map((a) => (
          <div key={a.id} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{a.title}</p>
              <p className="text-xs text-slate-500">{a.subject} • Due {a.dueDate} • Status: {a.status}</p>
            </div>
            <Link href={`/student/assignments/${a.id}`} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
              Open & Submit
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
