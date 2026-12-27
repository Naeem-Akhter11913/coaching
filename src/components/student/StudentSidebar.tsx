"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarClock,
  ClipboardList,
  BookOpen,
  Award,
  IndianRupee,
  LogOut,
} from "lucide-react";
import { studentNav } from "@/config/nav";
import { cn } from "@/lib/cn";

const icons = [Home, CalendarClock, ClipboardList, BookOpen, Award, IndianRupee];

export function StudentSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white flex flex-col justify-between min-h-screen">
      <div>
        <div className="p-5 border-b border-slate-100">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Student Portal</p>
          <h2 className="text-lg font-bold text-slate-900">Class 10 Batch</h2>
        </div>
        <nav className="p-3 space-y-1">
          {studentNav.map((item, idx) => {
            const Icon = icons[idx] || Home;
            const active = pathname === item.href || (item.href !== "/student" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-3 border-t border-slate-100">
        <Link
          href="/login"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          Switch Role / Logout
        </Link>
      </div>
    </aside>
  );
}
