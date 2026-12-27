"use client";

import { useState } from "react";
import { initialPyqs } from "@/data/mockData";
import type { PyqItem } from "@/types";

export default function AdminPyqsPage() {
  const [items, setItems] = useState<PyqItem[]>(initialPyqs);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  function addItem(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    setItems((prev) => [
      { id: `p-${Date.now()}`, title: title.trim(), grade: 10, subject: "Science", year: "2026", type: "PYQ", url: url.trim() },
      ...prev,
    ]);
    setTitle("");
    setUrl("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">PYQs & Notes</h1>
      <form onSubmit={addItem} className="mt-4 flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="PDF / Drive Link" className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Add</button>
      </form>
      <div className="mt-6 space-y-2">
        {items.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">{p.title}</p>
              <p className="text-xs text-slate-500">Class {p.grade} • {p.subject} • {p.type}</p>
            </div>
            <a href={p.url} target="_blank" className="text-xs font-semibold text-indigo-600 hover:underline">Open</a>
          </div>
        ))}
      </div>
    </div>
  );
}
