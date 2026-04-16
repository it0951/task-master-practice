import { ChevronDown } from "lucide-react";
import { weddingConfig } from "@/data/wedding.config";
import { formatDateKo } from "@/utils/wedding.utils";

export default function HeroSection() {
  const { groom, bride, ceremony } = weddingConfig;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* 배경 그라디언트 */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to bottom, #E8DDD0 0%, #F0E8DE 40%, #FAFAF8 100%)",
        }}
        aria-hidden="true"
      />

      {/* 콘텐츠 */}
      <div className="relative z-10 flex flex-col items-center gap-6 text-center px-8">
        <p
          className="text-xs tracking-[0.3em] uppercase"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          We&apos;re getting married
        </p>

        <h1
          className="text-5xl leading-tight"
          style={{ fontFamily: "var(--font-serif-en)", color: "var(--color-text)" }}
        >
          {groom.nameEn}
          <span className="block text-3xl my-2" style={{ color: "var(--color-accent)" }}>
            &amp;
          </span>
          {bride.nameEn}
        </h1>

        <p
          className="text-2xl tracking-widest"
          style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
        >
          {groom.name} · {bride.name}
        </p>

        <p
          className="text-sm tracking-wider mt-2"
          style={{ color: "var(--color-text)", fontFamily: "var(--font-sans-ko)", opacity: 0.7 }}
        >
          {formatDateKo(ceremony.date)} {ceremony.time}
        </p>

        <p
          className="text-sm"
          style={{ color: "var(--color-text)", fontFamily: "var(--font-sans-ko)", opacity: 0.6 }}
        >
          {ceremony.venue}
        </p>
      </div>

      {/* 스크롤 유도 아이콘 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <ChevronDown size={28} style={{ color: "var(--color-accent)" }} aria-label="스크롤 내리기" />
      </div>
    </section>
  );
}
