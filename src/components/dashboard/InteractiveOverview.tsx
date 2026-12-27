"use client";

import { useState } from "react";
import { ArrowUpRight, Flame, Sparkles, TrendingUp } from "lucide-react";
import { BentoCard } from "@/components/ui/BentoCard";

const WEEKLY_SCORES = [
  { label: "W1", val: 72 },
  { label: "W2", val: 79 },
  { label: "W3", val: 84 },
  { label: "W4", val: 91 },
];

export function InteractiveOverview({ variant }: { variant: "admin" | "student" }) {
  const [selectedBatch, setSelectedBatch] = useState<"all" | "5-10" | "11-12-arts">("all");

  const stats =
    variant === "admin"
      ? [
          { label: "Active Students", value: "128", delta: "+12%" },
          { label: "Assignments Checked", value: "94%", delta: "+6%" },
          { label: "Fee Collection", value: "₹1.42L", delta: "On track" },
          { label: "Doubts Resolved", value: "38", delta: "Today" },
        ]
      : [
          { label: "Homework Streak", value: "9 Days", delta: "Best!" },
          { label: "Avg Test Score", value: "88%", delta: "+7%" },
          { label: "Pending Tasks", value: "2", delta: "Due soon" },
          { label: "Class Rank", value: "#3", delta: "Top 10%" },
        ];

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Bento Workspace
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
            {variant === "admin" ? "Teacher Command Center" : "My Learning Hub"}
          </h1>
        </div>

        <div className="flex gap-1.5 rounded-xl bg-slate-100 p-1">
          {(
            [
              { id: "all", label: "All Batches" },
              { id: "5-10", label: "5–10 All" },
              { id: "11-12-arts", label: "11–12 Arts" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedBatch(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedBatch === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <BentoCard key={s.label}>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{s.label}</span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 font-semibold">
                {s.delta} <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
            <p className="text-3xl font-extrabold text-slate-900 mt-3">{s.value}</p>
          </BentoCard>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <BentoCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-indigo-600" /> Weekly Test Momentum ({selectedBatch})
            </h2>
            <span className="text-xs text-slate-400">Hover bars</span>
          </div>
          <div className="grid grid-cols-4 gap-4 items-end h-44 pt-4">
            {WEEKLY_SCORES.map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-2 h-full justify-end">
                <div className="w-full rounded-t-xl bg-slate-100 h-full flex items-end overflow-hidden p-1">
                  <div
                    style={{ height: `${bar.val}%` }}
                    className="w-full rounded-lg bg-gradient-to-t from-indigo-600 to-indigo-400 transition-all duration-500 hover:from-emerald-600 hover:to-emerald-400"
                    title={`${bar.label}: ${bar.val}%`}
                  />
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  {bar.label} • {bar.val}%
                </span>
              </div>
            ))}
          </div>
        </BentoCard>

        <BentoCard className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white border-slate-800">
          <Flame className="h-6 w-6 text-amber-400" />
          <h3 className="text-lg font-bold mt-3">Focus Tip</h3>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Keep Classes 5–10 daily homework short and review Class 11–12 Arts PYQ answers every Sunday for maximum board retention.
          </p>
        </BentoCard>
      </div>
    </div>
  );
}
