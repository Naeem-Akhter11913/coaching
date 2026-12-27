"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { initialTests } from "@/data/mockData";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { testResultMessage } from "@/lib/whatsapp";

export default function AdminTestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const test = initialTests.find((t) => t.id === id) || initialTests[0];
  const [results, setResults] = useState(test.results);

  const ranked = [...results].sort((a, b) => b.scored - a.scored);

  function toggleTopper(studentId: string) {
    setResults((prev) =>
      prev.map((r) => (r.studentId === studentId ? { ...r, isTopper: !r.isTopper } : r))
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">{test.title} — Ranks & Toppers</h1>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b text-xs uppercase text-slate-500">
            <tr>
              <th className="p-3">Rank</th>
              <th className="p-3">Student</th>
              <th className="p-3">Score</th>
              <th className="p-3">Public Topper</th>
              <th className="p-3">Share</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ranked.map((r, idx) => (
              <tr key={r.studentId}>
                <td className="p-3 font-bold">#{idx + 1}</td>
                <td className="p-3">{r.studentName}</td>
                <td className="p-3">{r.scored}/{test.totalMarks}</td>
                <td className="p-3">
                  <button
                    onClick={() => toggleTopper(r.studentId)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      r.isTopper ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {r.isTopper ? "Featured" : "Toggle"}
                  </button>
                </td>
                <td className="p-3">
                  <WhatsAppButton
                    phone="9811100011"
                    message={testResultMessage(r.studentName, test.title, r.scored, test.totalMarks, idx + 1)}
                    label="Share Result"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
