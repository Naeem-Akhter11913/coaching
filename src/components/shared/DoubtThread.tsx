"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import type { DoubtMessage, Role } from "@/types";

export function DoubtThread({
  authorName,
  role,
  messages,
  onAddDoubt,
}: {
  authorName: string;
  role: Role;
  messages: DoubtMessage[];
  onAddDoubt: (text: string) => void;
}) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    onAddDoubt(text.trim());
    setText("");
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-slate-900 mb-3">Doubts & Q&A</h3>
      <div className="space-y-2.5 max-h-64 overflow-y-auto mb-3">
        {messages.length === 0 ? (
          <p className="text-xs text-slate-500">No doubts asked yet.</p>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-lg p-3 text-xs ${
                m.role === "admin"
                  ? "bg-indigo-50 border border-indigo-100 text-slate-800"
                  : "bg-slate-50 border border-slate-200 text-slate-800"
              }`}
            >
              <div className="flex items-center justify-between font-medium mb-1">
                <span>{m.author}</span>
                <span className="text-[11px] text-slate-400">{m.createdAt}</span>
              </div>
              <p>{m.text}</p>
            </div>
          ))
        )}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Ask as ${authorName}...`}
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-700"
        >
          <Send className="h-3.5 w-3.5" />
          Post
        </button>
      </form>
    </div>
  );
}
