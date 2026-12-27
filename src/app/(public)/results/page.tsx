import { initialTests } from "@/data/mockData";

export default function ResultsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Toppers & Test Highlights</h1>
      <div className="mt-6 space-y-4">
        {initialTests.map((test) => (
          <div key={test.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">{test.title} — Class {test.grade}</h2>
              <span className="text-xs text-slate-500">{test.subject} • {test.date}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {test.results
                .filter((r) => r.isTopper)
                .map((r) => (
                  <span key={r.studentId} className="rounded-lg bg-amber-100 text-amber-900 px-3 py-1 text-xs font-semibold">
                    {r.studentName}: {r.scored}/{test.totalMarks}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
