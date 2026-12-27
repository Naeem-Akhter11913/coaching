"use client";

import { useState } from "react";
import { initialTimetable } from "@/data/mockData";
import type { TimetableSlot } from "@/types";

export default function AdminTimetablePage() {
  const [slots, setSlots] = useState<TimetableSlot[]>(initialTimetable);
  const [subject, setSubject] = useState("");
  const [time, setTime] = useState("06:00 PM – 07:00 PM");

  function addSlot(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim()) return;
    setSlots((prev) => [
      ...prev,
      { id: `tt-${Date.now()}`, grade: 10, day: "Tue", time, subject: subject.trim(), teacher: "Admin" },
    ]);
    setSubject("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Batch Timetable</h1>
      <form onSubmit={addSlot} className="mt-4 flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <input value={time} onChange={(e) => setTime(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Add Slot</button>
      </form>
      <div className="mt-6 grid sm:grid-cols-2 gap-3">
        {slots.map((s) => (
          <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-indigo-600">Class {s.grade} • {s.day}</p>
            <p className="font-bold text-slate-900">{s.subject}</p>
            <p className="text-xs text-slate-500">{s.time} • {s.teacher}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
