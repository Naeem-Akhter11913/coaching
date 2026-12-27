import crypto from "crypto";
import type { Grade, Stream } from "@/config/curriculum";
import { GRADE_RULES } from "@/config/curriculum";

export type Role = "student" | "teacher";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  grade?: Grade;
  stream?: Stream;
  parentPhone?: string;
  subject?: string;
}

export interface StudentRecord {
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

export interface AssignmentRecord {
  id: string;
  title: string;
  grade: Grade;
  subject: string;
  dueDate: string;
  description: string;
  status: "pending" | "submitted" | "checked";
}

export interface TestRecord {
  id: string;
  title: string;
  type: "Weekly" | "Monthly";
  grade: Grade;
  subject: string;
  date: string;
  totalMarks: number;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

const globalStore = globalThis as typeof globalThis & {
  __coachingStore?: {
    users: UserRecord[];
    students: StudentRecord[];
    fees: FeeRecord[];
    assignments: AssignmentRecord[];
    tests: TestRecord[];
  };
};

if (!globalStore.__coachingStore) {
  globalStore.__coachingStore = {
    users: [
      {
        id: "u-teacher-1",
        name: "Brother (Teacher)",
        email: "teacher@coaching.local",
        passwordHash: hashPassword("Teacher@123"),
        role: "teacher",
        subject: "Mathematics",
      },
      {
        id: "u-student-1",
        name: "Aarav Sharma",
        email: "aarav@student.local",
        passwordHash: hashPassword("Student@123"),
        role: "student",
        grade: 10,
        stream: "all",
        parentPhone: "9811100011",
      },
    ],
    students: [
      {
        id: "s1",
        name: "Aarav Sharma",
        grade: 10,
        stream: "all",
        batch: "Class 10 Morning",
        parentPhone: "9811100011",
      },
      {
        id: "s2",
        name: "Priya Verma",
        grade: 12,
        stream: "arts",
        batch: "Class 12 Arts Evening",
        parentPhone: "9811100012",
      },
    ],
    fees: [
      {
        id: "f1",
        studentId: "s1",
        studentName: "Aarav Sharma",
        grade: 10,
        month: "December 2026",
        amount: 1800,
        parentPhone: "9811100011",
        status: "pending",
      },
      {
        id: "f2",
        studentId: "s2",
        studentName: "Priya Verma",
        grade: 12,
        month: "December 2026",
        amount: 2200,
        parentPhone: "9811100012",
        status: "paid",
      },
    ],
    assignments: [
      {
        id: "a1",
        title: "Quadratic Equations Practice Sheet",
        grade: 10,
        subject: "Mathematics",
        dueDate: "2026-12-29",
        description: "Solve Q1–Q15 and upload photo/PDF.",
        status: "pending",
      },
    ],
    tests: [
      {
        id: "t1",
        title: "Weekly Test #4",
        type: "Weekly",
        grade: 10,
        subject: "Mathematics",
        date: "2026-12-22",
        totalMarks: 50,
      },
    ],
  };
}

export const db = globalStore.__coachingStore;

export function resolveGradeStream(grade: number): { grade: Grade; stream: Stream } {
  const clamped = Math.min(12, Math.max(5, Number(grade) || 10)) as Grade;
  return { grade: clamped, stream: GRADE_RULES[clamped].stream };
}
