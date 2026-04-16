import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Noto_Serif_KR,
  Noto_Sans_KR,
} from "next/font/google";
import "./globals.css";

/* 영문 세리프 — 제목/이름 */
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

/* 영문 세리프 — 강조 제목 */
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

/* 한글 세리프 */
const notoSerifKR = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap",
});

/* 한글 산세리프 */
const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "소중한 분들을 초대합니다",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${cormorantGaramond.variable} ${playfairDisplay.variable} ${notoSerifKR.variable} ${notoSansKR.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
