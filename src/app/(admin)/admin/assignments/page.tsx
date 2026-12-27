"use client";

import Link from "next/link";
import { useState } from "react";
import { GRADE_RULES, GRADES, type Grade } from "@/config/curriculum";
import { initialAssignments } from "@/data/mockData";
import type { Assignment } from "@/types";

export default function AdminAssignmentsPage() {
  const [list, setList] = useState<Assignment[]>(initialAssignments);
  const [title, setTitle] = useState("");
  const [grade, setGrade] = useState<Grade>(10);
  const [subject, setSubject] = useState("Mathematics");
  const [dueDate, setDueDate] = useState("2026-12-31");

  function createAssignment(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setList((prev) => [
      {
        id: `a-${Date.now()}`,
        title: title.trim(),
        grade,
        subject,
        dueDate,
        description: "Daily homework assigned by teacher.",
        status: "pending",
        doubts: [],
      },
      ...prev,
    ]);
    setTitle("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Daily Assignments & Doubts</h1>
      <form onSubmit={createAssignment} className="mt-5 rounded-xl border border-slate-200 bg-white p-4 grid sm:grid-cols-5 gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Homework title"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={grade}
          onChange={(e) => {
            const g = Number(e.target.value) as Grade;
            setGrade(g);
            setSubject(GRADE_RULES[g].subjects[0]);
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {GRADES.map((g) => (
            <option key={g} value={g}>Class {g}</option>
          ))}
        </select>
        <select value={subject} onChange={(e) => setSubject(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
          {GRADE_RULES[grade].subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
          Post Homework
        </button>
      </form>

      <div className="mt-6 space-y-3">
        {list.map((a) => (
          <div key={a.id} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900">{a.title}</p>
              <p className="text-xs text-slate-500">
                Class {a.grade} • {a.subject} • Due {a.dueDate} • {a.doubts.length} doubts
              </p>
            </div>
            <Link href={`/admin/assignments/${a.id}`} className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50">
              Review & Reply
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
