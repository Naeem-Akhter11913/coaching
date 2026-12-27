import type { Grade, Stream } from "@/config/curriculum";

export type Role = "admin" | "student";

export interface Student {
  id: string;
  name: string;
  grade: Grade;
  stream: Stream;
  batch: string;
  parentPhone: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  grade: Grade;
  month: string;
  amount: number;
  parentPhone: string;
  status: "paid" | "pending";
}

export interface DoubtMessage {
  id: string;
  author: string;
  role: Role;
  text: string;
  createdAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  grade: Grade;
  subject: string;
  dueDate: string;
  description: string;
  attachmentUrl?: string;
  submitted?: boolean;
  submissionNote?: string;
  status: "pending" | "submitted" | "checked";
  remark?: string;
  doubts: DoubtMessage[];
}

export interface PyqItem {
  id: string;
  title: string;
  grade: Grade;
  subject: string;
  year: string;
  type: "PYQ" | "Notes";
  url: string;
}

export interface TestEntry {
  id: string;
  title: string;
  type: "Weekly" | "Monthly";
  grade: Grade;
  subject: string;
  date: string;
  totalMarks: number;
  results: {
    studentId: string;
    studentName: string;
    scored: number;
    isTopper?: boolean;
  }[];
}

export interface NoticeItem {
  id: string;
  title: string;
  tag: "Holiday" | "Exam" | "Admission" | "General";
  date: string;
  body: string;
}

export interface TimetableSlot {
  id: string;
  grade: Grade;
  day: "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat";
  time: string;
  subject: string;
  teacher: string;
}
