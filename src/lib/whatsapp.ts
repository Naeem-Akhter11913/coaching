export function buildWhatsAppLink(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const fullNumber = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}

export function feeDueMessage(studentName: string, month: string, amount: number): string {
  return `Hello, this is a gentle reminder that ${studentName}'s coaching fee of ₹${amount} for ${month} is pending. Thank you!`;
}

export function testResultMessage(
  studentName: string,
  testName: string,
  scored: number,
  total: number,
  rank?: number
): string {
  const rankText = rank ? ` (Rank: #${rank})` : "";
  return `Hello, ${studentName} scored ${scored}/${total} in ${testName}${rankText}. Keep up the good work!`;
}
