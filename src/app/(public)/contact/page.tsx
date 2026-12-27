"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Admission Inquiry</h1>
      <p className="text-sm text-slate-600 mt-1">Leave student details and our team will call back.</p>
      {sent ? (
        <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800">
          Inquiry submitted! We will contact you shortly.
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6"
        >
          <input required placeholder="Student Name" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <input required placeholder="Parent Phone Number" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <select className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
            <option>Class 5–10 (All Subjects)</option>
            <option>Class 11–12 (Arts Only)</option>
          </select>
          <button className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
            Send Inquiry
          </button>
        </form>
      )}
    </div>
  );
}
