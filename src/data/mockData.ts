import type {
  Assignment,
  FeeRecord,
  NoticeItem,
  PyqItem,
  Student,
  TestEntry,
  TimetableSlot,
} from "@/types";

export const initialStudents: Student[] = [
  { id: "s1", name: "Aarav Sharma", grade: 10, stream: "all", batch: "Class 10 Morning", parentPhone: "9811100011" },
  { id: "s2", name: "Priya Verma", grade: 12, stream: "arts", batch: "Class 12 Arts Evening", parentPhone: "9811100012" },
  { id: "s3", name: "Rohan Gupta", grade: 8, stream: "all", batch: "Class 8 Afternoon", parentPhone: "9811100013" },
  { id: "s4", name: "Ananya Singh", grade: 11, stream: "arts", batch: "Class 11 Arts Evening", parentPhone: "9811100014" },
];

export const initialFees: FeeRecord[] = [
  { id: "f1", studentId: "s1", studentName: "Aarav Sharma", grade: 10, month: "December 2026", amount: 1800, parentPhone: "9811100011", status: "pending" },
  { id: "f2", studentId: "s2", studentName: "Priya Verma", grade: 12, month: "December 2026", amount: 2200, parentPhone: "9811100012", status: "paid" },
  { id: "f3", studentId: "s3", studentName: "Rohan Gupta", grade: 8, month: "December 2026", amount: 1500, parentPhone: "9811100013", status: "pending" },
  { id: "f4", studentId: "s4", studentName: "Ananya Singh", grade: 11, month: "December 2026", amount: 2000, parentPhone: "9811100014", status: "paid" },
];

export const initialAssignments: Assignment[] = [
  {
    id: "a1",
    title: "Quadratic Equations Practice Sheet",
    grade: 10,
    subject: "Mathematics",
    dueDate: "2026-12-29",
    description: "Solve Q1 to Q15 from the worksheet and upload a clear photo or PDF.",
    attachmentUrl: "https://example.com/q-equations.pdf",
    status: "pending",
    doubts: [
      { id: "d1", author: "Aarav Sharma", role: "student", text: "In Q12, should we use completing the square?", createdAt: "Today, 4:15 PM" },
      { id: "d2", author: "Sir (Admin)", role: "admin", text: "Either method works, just show all steps clearly.", createdAt: "Today, 4:40 PM" },
    ],
  },
  {
    id: "a2",
    title: "Cold War Era Short Notes",
    grade: 12,
    subject: "Political Science",
    dueDate: "2026-12-30",
    description: "Summarize NAM objectives in 120 words.",
    status: "submitted",
    submissionNote: "Uploaded handwritten notes link in drive.",
    doubts: [],
  },
];

export const initialPyqs: PyqItem[] = [
  { id: "p1", title: "Board Sample & PYQ Set (2022–2025)", grade: 10, subject: "Science", year: "2025", type: "PYQ", url: "https://example.com/class10-science-pyq.pdf" },
  { id: "p2", title: "Harappan Civilization Chapter Notes", grade: 12, subject: "History", year: "2026", type: "Notes", url: "https://example.com/class12-history-notes.pdf" },
  { id: "p3", title: "National Income Numericals Guide", grade: 12, subject: "Economics", year: "2025", type: "Notes", url: "https://example.com/eco-notes.pdf" },
];

export const initialTests: TestEntry[] = [
  {
    id: "t1",
    title: "Weekly Test #4",
    type: "Weekly",
    grade: 10,
    subject: "Mathematics",
    date: "2026-12-22",
    totalMarks: 50,
    results: [
      { studentId: "s1", studentName: "Aarav Sharma", scored: 47, isTopper: true },
      { studentId: "s3", studentName: "Rohan Gupta", scored: 41, isTopper: false },
    ],
  },
  {
    id: "t2",
    title: "Monthly Arts Assessment",
    type: "Monthly",
    grade: 12,
    subject: "Political Science",
    date: "2026-12-20",
    totalMarks: 100,
    results: [
      { studentId: "s2", studentName: "Priya Verma", scored: 94, isTopper: true },
      { studentId: "s4", studentName: "Ananya Singh", scored: 86, isTopper: false },
    ],
  },
];

export const initialNotices: NoticeItem[] = [
  { id: "n1", title: "Admissions Open for 2027 Session", tag: "Admission", date: "2026-12-27", body: "Enrollments open for Classes 5–10 (All Subjects) and Classes 11–12 (Arts only)." },
  { id: "n2", title: "New Year Holiday Schedule", tag: "Holiday", date: "2026-12-26", body: "Coaching will remain closed on Jan 1. Regular batches resume Jan 2." },
];

export const initialTimetable: TimetableSlot[] = [
  { id: "tt1", grade: 10, day: "Mon", time: "07:30 AM – 08:45 AM", subject: "Mathematics", teacher: "R. Verma" },
  { id: "tt2", grade: 10, day: "Mon", time: "08:50 AM – 10:00 AM", subject: "Science", teacher: "S. Nair" },
  { id: "tt3", grade: 12, day: "Mon", time: "04:00 PM – 05:15 PM", subject: "History", teacher: "A. Sharma" },
  { id: "tt4", grade: 12, day: "Mon", time: "05:20 PM – 06:30 PM", subject: "Political Science", teacher: "A. Sharma" },
];
