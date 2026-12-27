export type Stream = "all" | "arts";
export type Grade = 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export const GRADES: Grade[] = [5, 6, 7, 8, 9, 10, 11, 12];

export const GRADE_RULES: Record<Grade, { label: string; stream: Stream; subjects: string[] }> = {
  5: { label: "Class 5", stream: "all", subjects: ["English", "Mathematics", "Science", "Social Studies", "Hindi"] },
  6: { label: "Class 6", stream: "all", subjects: ["English", "Mathematics", "Science", "Social Studies", "Hindi"] },
  7: { label: "Class 7", stream: "all", subjects: ["English", "Mathematics", "Science", "Social Studies", "Hindi"] },
  8: { label: "Class 8", stream: "all", subjects: ["English", "Mathematics", "Science", "Social Studies", "Hindi"] },
  9: { label: "Class 9", stream: "all", subjects: ["English", "Mathematics", "Science", "Social Science", "Hindi"] },
  10: { label: "Class 10", stream: "all", subjects: ["English", "Mathematics", "Science", "Social Science", "Hindi"] },
  11: { label: "Class 11 (Arts)", stream: "arts", subjects: ["History", "Political Science", "Geography", "Economics", "English"] },
  12: { label: "Class 12 (Arts)", stream: "arts", subjects: ["History", "Political Science", "Geography", "Economics", "English"] },
};
