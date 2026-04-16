import { weddingConfig } from "@/data/wedding.config";
import AnimatedText from "@/components/ui/AnimatedText";

export default function GreetingSection() {
  const { groom, bride, greetingMessage } = weddingConfig;

  return (
    <section className="py-20 px-8 text-center" style={{ backgroundColor: "var(--color-bg)" }}>
      {/* 섹션 제목 */}
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          Greeting
        </p>
      </AnimatedText>

      {/* 인사말 본문 */}
      <AnimatedText delay={100}>
        <p
          className="text-base leading-loose whitespace-pre-line"
          style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
        >
          {greetingMessage}
        </p>
      </AnimatedText>

      {/* 구분선 */}
      <AnimatedText delay={200}>
        <div
          className="w-12 h-px mx-auto my-10"
          style={{ backgroundColor: "var(--color-accent)" }}
        />
      </AnimatedText>

      {/* 서명 */}
      <AnimatedText delay={300}>
        <p
          className="text-lg tracking-widest"
          style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
        >
          {groom.fatherName} · {groom.motherName}의 아들{" "}
          <span style={{ color: "var(--color-accent)" }}>{groom.name}</span>
        </p>
        <p
          className="text-lg tracking-widest mt-2"
          style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
        >
          {bride.fatherName} · {bride.motherName}의 딸{" "}
          <span style={{ color: "var(--color-accent)" }}>{bride.name}</span>
        </p>
      </AnimatedText>
    </section>
  );
}
