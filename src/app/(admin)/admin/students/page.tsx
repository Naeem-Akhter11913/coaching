"use client";

import { useState } from "react";
import { GRADE_RULES, GRADES, type Grade } from "@/config/curriculum";
import { initialStudents } from "@/data/mockData";
import type { Student } from "@/types";

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState<Grade>(10);
  const [batch, setBatch] = useState("Class 10 Morning");
  const [parentPhone, setParentPhone] = useState("");

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const rule = GRADE_RULES[grade];
    setStudents((prev) => [
      {
        id: `s-${Date.now()}`,
        name: name.trim(),
        grade,
        stream: rule.stream,
        batch,
        parentPhone: parentPhone.trim() || "9811100000",
      },
      ...prev,
    ]);
    setName("");
    setParentPhone("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Students & Batches</h1>
      <p className="text-sm text-slate-500 mt-1">Classes 5–10 lock to All Subjects; 11–12 lock to Arts.</p>

      <form onSubmit={handleAdd} className="mt-6 rounded-xl border border-slate-200 bg-white p-4 grid sm:grid-cols-5 gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={grade}
          onChange={(e) => setGrade(Number(e.target.value) as Grade)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {GRADES.map((g) => (
            <option key={g} value={g}>
              {GRADE_RULES[g].label}
            </option>
          ))}
        </select>
        <input
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
          placeholder="Batch name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          value={parentPhone}
          onChange={(e) => setParentPhone(e.target.value)}
          placeholder="Parent WhatsApp"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
          Add Student
        </button>
      </form>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Class</th>
              <th className="p-3">Stream</th>
              <th className="p-3">Batch</th>
              <th className="p-3">Parent Phone</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((s) => (
              <tr key={s.id}>
                <td className="p-3 font-medium">{s.name}</td>
                <td className="p-3">Class {s.grade}</td>
                <td className="p-3 uppercase text-xs font-semibold text-indigo-700">{s.stream}</td>
                <td className="p-3">{s.batch}</td>
                <td className="p-3">{s.parentPhone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
