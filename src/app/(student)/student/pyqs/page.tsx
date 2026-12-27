import { initialPyqs } from "@/data/mockData";

export default function StudentPyqsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">PYQs & Notes</h1>
      <div className="mt-4 space-y-2">
        {initialPyqs.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">{p.title}</p>
              <p className="text-xs text-slate-500">Class {p.grade} • {p.subject} • {p.type}</p>
            </div>
            <a href={p.url} target="_blank" className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
              Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
