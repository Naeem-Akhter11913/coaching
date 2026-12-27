"use client";

import { useState } from "react";
import { initialNotices } from "@/data/mockData";
import type { NoticeItem } from "@/types";

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState<NoticeItem[]>(initialNotices);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function addNotice(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setNotices((prev) => [
      { id: `n-${Date.now()}`, title: title.trim(), tag: "General", date: "2026-12-27", body: body.trim() || "Announcement" },
      ...prev,
    ]);
    setTitle("");
    setBody("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Notices & Updates</h1>
      <form onSubmit={addNotice} className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-4 max-w-xl">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Notice title" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Details..." className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" rows={3} />
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Publish Notice</button>
      </form>
      <div className="mt-6 space-y-2 max-w-xl">
        {notices.map((n) => (
          <div key={n.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-sm">{n.title}</p>
            <p className="text-xs text-slate-600 mt-1">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
