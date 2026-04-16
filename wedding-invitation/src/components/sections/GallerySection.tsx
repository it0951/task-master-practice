import AnimatedText from "@/components/ui/AnimatedText";

/* 플레이스홀더 그라디언트 — 실제 사진으로 교체 시 src 사용 */
const placeholderGradients = [
  "linear-gradient(135deg, #E8DDD0 0%, #D4B8A0 100%)",
  "linear-gradient(135deg, #D4C4B0 0%, #C9A96E 100%)",
  "linear-gradient(135deg, #E0D4C8 0%, #C4B098 100%)",
  "linear-gradient(135deg, #CBBDA8 0%, #B8956A 100%)",
];

const labels = ["♡", "∞", "✦", "♡"];

export default function GallerySection() {
  return (
    <section className="py-20" style={{ backgroundColor: "var(--color-bg)" }}>
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase text-center mb-8 px-6"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          Gallery
        </p>
      </AnimatedText>

      {/* 2×2 그리드 */}
      <div className="grid grid-cols-2 gap-1">
        {placeholderGradients.map((gradient, index) => (
          <AnimatedText key={index} delay={index * 80}>
            {/* aspect-[2/3] = 세로형 2:3 비율 */}
            <div
              className="w-full flex items-center justify-center"
              style={{
                background: gradient,
                aspectRatio: "2 / 3",
              }}
            >
              <span
                className="text-3xl opacity-40"
                style={{ color: "white" }}
              >
                {labels[index]}
              </span>
            </div>
          </AnimatedText>
        ))}
      </div>
    </section>
  );
}
