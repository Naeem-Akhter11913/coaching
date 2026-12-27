import { initialNotices } from "@/data/mockData";

export default function NoticesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Notices & Announcements</h1>
      <div className="mt-6 space-y-4">
        {initialNotices.map((n) => (
          <div key={n.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="rounded bg-indigo-50 text-indigo-700 px-2 py-0.5 font-semibold">{n.tag}</span>
              <span className="text-slate-400">{n.date}</span>
            </div>
            <h2 className="font-bold text-base mt-2">{n.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
