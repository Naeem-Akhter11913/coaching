import { GRADE_RULES, GRADES } from "@/config/curriculum";

export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Courses & Subjects</h1>
      <p className="text-sm text-slate-600 mt-2">
        Classes 5–10 cover all subjects; Classes 11–12 are dedicated exclusively to Arts.
      </p>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GRADES.map((g) => {
          const rule = GRADE_RULES[g];
          return (
            <div key={g} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">{rule.label}</h2>
                <span className="text-[11px] rounded-full bg-slate-100 px-2 py-0.5 font-medium uppercase">
                  {rule.stream}
                </span>
              </div>
              <ul className="mt-3 space-y-1 text-xs text-slate-600 list-disc list-inside">
                {rule.subjects.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
