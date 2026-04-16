import { weddingConfig } from "@/data/wedding.config";
import { formatDateKo, formatDDay } from "@/utils/wedding.utils";
import AnimatedText from "@/components/ui/AnimatedText";

export default function DateSection() {
  const { ceremony } = weddingConfig;
  const date = new Date(ceremony.date);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const dday = formatDDay(ceremony.date);

  return (
    <section className="py-20 px-8 text-center" style={{ backgroundColor: "#F5F0EB" }}>
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase mb-10"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          Date
        </p>
      </AnimatedText>

      {/* 대형 날짜 타이포그래피 */}
      <AnimatedText delay={100}>
        <p
          className="text-7xl leading-none tracking-tight"
          style={{ fontFamily: "var(--font-serif-en)", color: "var(--color-text)" }}
        >
          {month}.{day}
        </p>
        <p
          className="text-2xl mt-2"
          style={{ fontFamily: "var(--font-serif-en)", color: "var(--color-text)", opacity: 0.5 }}
        >
          {year}
        </p>
      </AnimatedText>

      {/* 구분선 */}
      <div className="w-12 h-px mx-auto my-8" style={{ backgroundColor: "var(--color-accent)" }} />

      {/* 날짜 한글 표기 */}
      <AnimatedText delay={200}>
        <p
          className="text-sm tracking-wider"
          style={{ fontFamily: "var(--font-sans-ko)", color: "var(--color-text)", opacity: 0.7 }}
        >
          {formatDateKo(ceremony.date)}
        </p>
        <p
          className="text-sm mt-1"
          style={{ fontFamily: "var(--font-sans-ko)", color: "var(--color-text)", opacity: 0.7 }}
        >
          {ceremony.time}
        </p>
      </AnimatedText>

      {/* D-Day */}
      <AnimatedText delay={300}>
        <div
          className="inline-block mt-8 px-6 py-2 rounded-full text-sm tracking-widest"
          style={{
            border: "1px solid var(--color-accent)",
            color: "var(--color-accent)",
            fontFamily: "var(--font-serif-en)",
          }}
        >
          {dday}
        </div>
      </AnimatedText>
    </section>
  );
}
