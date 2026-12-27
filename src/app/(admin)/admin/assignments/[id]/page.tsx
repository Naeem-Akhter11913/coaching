"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { initialAssignments } from "@/data/mockData";
import { DoubtThread } from "@/components/shared/DoubtThread";

export default function AdminAssignmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const initial = initialAssignments.find((a) => a.id === id) || initialAssignments[0];
  const [status, setStatus] = useState(initial.status);
  const [remark, setRemark] = useState(initial.remark || "");
  const [doubts, setDoubts] = useState(initial.doubts);

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h1 className="text-xl font-bold">{initial.title}</h1>
        <p className="text-sm text-slate-600 mt-1">{initial.description}</p>
        <div className="mt-4 flex flex-wrap gap-3 items-center">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as typeof status)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="pending">Pending</option>
            <option value="submitted">Submitted</option>
            <option value="checked">Checked</option>
          </select>
          <input
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="Teacher remark..."
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <DoubtThread
        authorName="Sir (Admin)"
        role="admin"
        messages={doubts}
        onAddDoubt={(text) =>
          setDoubts((prev) => [
            ...prev,
            { id: `d-${Date.now()}`, author: "Sir (Admin)", role: "admin", text, createdAt: "Just now" },
          ])
        }
      />
    </div>
  );
}
