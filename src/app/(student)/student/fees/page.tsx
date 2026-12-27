import { initialFees } from "@/data/mockData";

export default function StudentFeesPage() {
  const myFees = initialFees.filter((f) => f.studentId === "s1");
  return (
    <div>
      <h1 className="text-2xl font-bold">My Fees</h1>
      <div className="mt-4 space-y-2">
        {myFees.map((f) => (
          <div key={f.id} className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold">{f.month}</p>
              <p className="text-xs text-slate-500">Amount: ₹{f.amount}</p>
            </div>
            <span className="rounded-full bg-rose-100 text-rose-800 px-3 py-1 text-xs font-semibold capitalize">
              {f.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
