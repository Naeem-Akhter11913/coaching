import { initialTimetable } from "@/data/mockData";

export default function StudentTimetablePage() {
  const slots = initialTimetable.filter((s) => s.grade === 10);
  return (
    <div>
      <h1 className="text-2xl font-bold">My Timetable</h1>
      <div className="mt-4 grid sm:grid-cols-2 gap-3">
        {slots.map((s) => (
          <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-emerald-600">{s.day} • {s.time}</p>
            <p className="font-bold">{s.subject}</p>
            <p className="text-xs text-slate-500">Teacher: {s.teacher}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
