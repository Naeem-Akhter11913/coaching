import Link from "next/link";
import { initialTests } from "@/data/mockData";

export default function AdminTestsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Weekly & Monthly Tests</h1>
      <div className="mt-6 space-y-3">
        {initialTests.map((t) => (
          <div key={t.id} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{t.title} ({t.type})</p>
              <p className="text-xs text-slate-500">Class {t.grade} • {t.subject} • Max: {t.totalMarks}</p>
            </div>
            <Link href={`/admin/tests/${t.id}`} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">
              Marks & Toppers
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
