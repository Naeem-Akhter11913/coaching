"use client";

import { CheckCircle2 } from "lucide-react";

export function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 animate-fade-up flex items-center gap-2.5 rounded-xl bg-slate-900 text-white px-4 py-3 text-sm font-medium shadow-2xl border border-white/10">
      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
