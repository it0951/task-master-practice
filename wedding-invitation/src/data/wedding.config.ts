import type { WeddingConfig } from "@/types/wedding.types";

export const weddingConfig: WeddingConfig = {
  groom: {
    name: "박준혁",
    nameEn: "Junhyeok Park",
    fatherName: "박성민",
    motherName: "이순영",
    phone: "010-1234-5678",
    account: {
      bank: "국민은행",
      accountNumber: "123-456-789012",
      accountHolder: "박준혁",
    },
  },

  bride: {
    name: "김지원",
    nameEn: "Jiwon Kim",
    fatherName: "김태호",
    motherName: "최미경",
    phone: "010-9876-5432",
    account: {
      bank: "신한은행",
      accountNumber: "110-987-654321",
      accountHolder: "김지원",
    },
  },

  ceremony: {
    date: "2026-05-16",
    time: "오후 2시",
    venue: "더 파크뷰 웨딩홀",
    address: "서울특별시 강남구 테헤란로 123, 파크뷰빌딩 5층",
    transport: {
      car:
        "네비게이션 '더 파크뷰 웨딩홀' 검색 후 지하 주차장 이용 (3시간 무료)",
      public:
        "지하철 2호선 강남역 3번 출구에서 도보 5분 / 버스 146, 341, 360 강남역 정류장 하차",
      parking: "건물 지하 1~3층 주차 가능 (예식 당일 무료 제공)",
    },
  },

  greetingMessage: `서로가 마주보며 다져온 사랑을
이제 함께 한 곳을 바라보며
걸어가고자 합니다.

저희 두 사람이 사랑으로 만나
인생의 동반자가 되려 합니다.

오셔서 축복해 주시면
더없는 기쁨이겠습니다.`,

  gallery: [
    "/images/photo1.svg",
    "/images/photo2.svg",
    "/images/photo3.svg",
    "/images/photo4.svg",
  ],

  closingMessage: `두 사람의 새로운 시작을
함께 축하해 주셔서 감사합니다.
앞으로도 변함없는 사랑으로
행복한 가정을 이루겠습니다.`,
};
