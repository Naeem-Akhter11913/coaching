"use client";

import { useState } from "react";
import { initialFees } from "@/data/mockData";
import { feeDueMessage } from "@/lib/whatsapp";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import type { FeeRecord } from "@/types";

export default function AdminFeesPage() {
  const [fees, setFees] = useState<FeeRecord[]>(initialFees);
  const [filter, setFilter] = useState<"all" | "pending" | "paid">("all");

  function toggleStatus(id: string) {
    setFees((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: f.status === "paid" ? "pending" : "paid" } : f))
    );
  }

  const visible = fees.filter((f) => (filter === "all" ? true : f.status === filter));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fee Tracking</h1>
          <p className="text-sm text-slate-500">Toggle status and send WhatsApp reminders.</p>
        </div>
        <div className="flex gap-2">
          {(["all", "pending", "paid"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                filter === tab ? "bg-indigo-600 text-white" : "bg-white border border-slate-300 text-slate-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="p-3">Student</th>
              <th className="p-3">Class</th>
              <th className="p-3">Month</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((f) => (
              <tr key={f.id}>
                <td className="p-3 font-medium">{f.studentName}</td>
                <td className="p-3">Class {f.grade}</td>
                <td className="p-3">{f.month}</td>
                <td className="p-3">₹{f.amount}</td>
                <td className="p-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      f.status === "paid" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {f.status}
                  </span>
                </td>
                <td className="p-3 flex items-center gap-2">
                  <button
                    onClick={() => toggleStatus(f.id)}
                    className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-50"
                  >
                    Mark {f.status === "paid" ? "Pending" : "Paid"}
                  </button>
                  {f.status === "pending" && (
                    <WhatsAppButton
                      phone={f.parentPhone}
                      message={feeDueMessage(f.studentName, f.month, f.amount)}
                      label="Remind"
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
