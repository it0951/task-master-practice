import type { Person, Ceremony, WeddingConfig } from "@/types/wedding.types";

/** 전화번호를 표시용 형식으로 반환 (예: 010-1234-5678) */
export function formatPhoneNumber(phone: string): string {
  return phone.replace(/[^0-9]/g, "").replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3");
}

/** ISO 날짜 문자열을 한국어 표기로 변환 (예: 2026년 5월 16일 토요일) */
export function formatDateKo(isoDate: string): string {
  const date = new Date(isoDate);
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayOfWeek = days[date.getDay()];
  return `${year}년 ${month}월 ${day}일 ${dayOfWeek}요일`;
}

/** D-Day 계산 (양수: 남은 일, 음수: 지난 일, 0: 당일) */
export function calculateDDay(isoDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(isoDate);
  target.setHours(0, 0, 0, 0);
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

/** D-Day 문자열 반환 (예: "D-30", "D+5", "D-DAY") */
export function formatDDay(isoDate: string): string {
  const diff = calculateDDay(isoDate);
  if (diff === 0) return "D-DAY";
  if (diff > 0) return `D-${diff}`;
  return `D+${Math.abs(diff)}`;
}

/** 신랑/신부 정보에서 표시용 이름 문자열 반환 */
export function getPersonDisplayName(person: Person): string {
  return `${person.fatherName} · ${person.motherName}의 ${person.name}`;
}

/** 예식 정보 요약 문자열 반환 */
export function getCeremonyDisplay(ceremony: Ceremony): string {
  return `${formatDateKo(ceremony.date)} ${ceremony.time}\n${ceremony.venue}`;
}

/** 계좌번호 복사용 문자열 반환 */
export function getAccountCopyText(person: Person): string {
  const { bank, accountNumber, accountHolder } = person.account;
  return `${bank} ${accountNumber} (${accountHolder})`;
}

/** WeddingConfig 타입 가드 */
export function isWeddingConfig(value: unknown): value is WeddingConfig {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.groom === "object" &&
    typeof obj.bride === "object" &&
    typeof obj.ceremony === "object" &&
    typeof obj.greetingMessage === "string" &&
    Array.isArray(obj.gallery)
  );
}
