export type UserRole = "student" | "teacher";

export interface DemoUser {
  name: string;
  email: string;
  role: UserRole;
  grade?: number;
  subject?: string;
}

const STORAGE_KEY = "scholardesk_users_v1";
const SESSION_KEY = "scholardesk_session_v1";

export function getRegisteredUsers(): DemoUser[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function registerDemoUser(user: DemoUser) {
  const existing = getRegisteredUsers().filter((u) => u.email !== user.email);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([user, ...existing]));
}

export function setSessionUser(user: DemoUser) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  document.cookie = `demo_role=${user.role === "teacher" ? "admin" : "student"}; path=/; max-age=86400`;
}

export function getSessionUser(): DemoUser | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}
