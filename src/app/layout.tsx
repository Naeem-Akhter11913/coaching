import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScholarDesk Coaching | Classes 5–10 & 11–12 Arts",
  description:
    "Interactive coaching portal for Classes 5–10 (all subjects) and Classes 11–12 (Arts) with daily assignments, PYQs, tests, and fee tracking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
