"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarClock,
  IndianRupee,
  ClipboardList,
  BookOpen,
  Award,
  Megaphone,
  LogOut,
} from "lucide-react";
import { adminNav } from "@/config/nav";
import { cn } from "@/lib/cn";

const icons = [
  LayoutDashboard,
  Users,
  CalendarClock,
  IndianRupee,
  ClipboardList,
  BookOpen,
  Award,
  Megaphone,
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white flex flex-col justify-between min-h-screen">
      <div>
        <div className="p-5 border-b border-slate-100">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Coaching Admin</p>
          <h2 className="text-lg font-bold text-slate-900">ScholarDesk</h2>
        </div>
        <nav className="p-3 space-y-1">
          {adminNav.map((item, idx) => {
            const Icon = icons[idx] || LayoutDashboard;
            const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  active
                    ? "bg-indigo-50 text-indigo-700"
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
      <div className="p-3 border-t border-slate-100 space-y-1">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          View Public Site
        </Link>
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
