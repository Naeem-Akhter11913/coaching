import { initialTests } from "@/data/mockData";

export default function StudentTestsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Tests & Results</h1>
      <div className="mt-4 space-y-3">
        {initialTests.map((t) => (
          <div key={t.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold">{t.title} ({t.type})</p>
            <p className="text-xs text-slate-500">{t.subject} • {t.date}</p>
            <p className="text-sm font-bold text-emerald-700 mt-2">
              Score: {t.results[0].scored}/{t.totalMarks}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
