"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { initialAssignments } from "@/data/mockData";
import { DoubtThread } from "@/components/shared/DoubtThread";

export default function StudentAssignmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const item = initialAssignments.find((a) => a.id === id) || initialAssignments[0];
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(item.status !== "pending");
  const [doubts, setDoubts] = useState(item.doubts);

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h1 className="text-xl font-bold">{item.title}</h1>
        <p className="text-sm text-slate-600 mt-1">{item.description}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-4 space-y-3"
        >
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Paste Drive/PDF link or submission note..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
            {submitted ? "Update Submission" : "Submit Assignment"}
          </button>
        </form>
      </div>

      <DoubtThread
        authorName="Aarav Sharma"
        role="student"
        messages={doubts}
        onAddDoubt={(text) =>
          setDoubts((prev) => [
            ...prev,
            { id: `d-${Date.now()}`, author: "Aarav Sharma", role: "student", text, createdAt: "Just now" },
          ])
        }
      />
    </div>
  );
}
