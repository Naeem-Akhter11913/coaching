import Link from "next/link";
import { publicNav } from "@/config/nav";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold text-indigo-600">
            ScholarDesk Coaching
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {publicNav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-indigo-600 transition">
                {n.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/login"
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Portal Login
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 bg-slate-50 py-8 text-center text-xs text-slate-500">
        Classes 5–10 (All Subjects) • Classes 11–12 (Arts Only) • ScholarDesk Coaching
      </footer>
    </div>
  );
}
