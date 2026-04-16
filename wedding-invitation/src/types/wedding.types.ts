/** 계좌 정보 */
export interface Account {
  /** 은행명 (예: 국민은행) */
  bank: string;
  /** 계좌번호 */
  accountNumber: string;
  /** 예금주명 */
  accountHolder: string;
}

/** 신랑 또는 신부 정보 */
export interface Person {
  /** 이름 */
  name: string;
  /** 영문 이름 */
  nameEn: string;
  /** 부친 성함 */
  fatherName: string;
  /** 모친 성함 */
  motherName: string;
  /** 연락처 */
  phone: string;
  /** 계좌 정보 */
  account: Account;
}

/** 교통편 정보 */
export interface Transport {
  /** 자가용 안내 */
  car: string;
  /** 대중교통 안내 */
  public: string;
  /** 주차 안내 */
  parking: string;
}

/** 예식 정보 */
export interface Ceremony {
  /** 예식 날짜 (ISO 8601, 예: "2026-05-16") */
  date: string;
  /** 예식 시각 (예: "오후 2시") */
  time: string;
  /** 예식장 이름 */
  venue: string;
  /** 예식장 주소 */
  address: string;
  /** 교통편 상세 안내 */
  transport: Transport;
}

/** 청첩장 전체 설정 */
export interface WeddingConfig {
  /** 신랑 정보 */
  groom: Person;
  /** 신부 정보 */
  bride: Person;
  /** 예식 정보 */
  ceremony: Ceremony;
  /** 인사말 */
  greetingMessage: string;
  /** 갤러리 이미지 경로 배열 */
  gallery: string[];
  /** 클로징 메시지 */
  closingMessage: string;
}
