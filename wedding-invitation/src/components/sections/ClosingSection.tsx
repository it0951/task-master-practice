"use client";

import { useState, useCallback } from "react";
import { Share2 } from "lucide-react";
import { weddingConfig } from "@/data/wedding.config";
import { copyToClipboard } from "@/utils/clipboard";
import AnimatedText from "@/components/ui/AnimatedText";
import Toast from "@/components/ui/Toast";

export default function ClosingSection() {
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleShare = useCallback(async () => {
    const url = window.location.href;
    const success = await copyToClipboard(url);
    setToast(
      success
        ? { message: "청첩장 링크가 복사되었습니다", type: "success" }
        : { message: "복사에 실패했습니다", type: "error" }
    );
  }, []);

  return (
    <section
      className="py-24 px-8 text-center relative"
      style={{ backgroundColor: "#F5F0EB" }}
    >
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase mb-8"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          Thank You
        </p>
      </AnimatedText>

      {/* 클로징 메시지 */}
      <AnimatedText delay={100}>
        <p
          className="text-base leading-loose whitespace-pre-line mb-10"
          style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
        >
          {weddingConfig.closingMessage}
        </p>
      </AnimatedText>

      {/* 구분선 */}
      <AnimatedText delay={200}>
        <div className="w-12 h-px mx-auto mb-10" style={{ backgroundColor: "var(--color-accent)" }} />
      </AnimatedText>

      {/* 신랑 & 신부 */}
      <AnimatedText delay={250}>
        <p
          className="text-2xl tracking-widest mb-10"
          style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
        >
          {weddingConfig.groom.name} · {weddingConfig.bride.name}
        </p>
      </AnimatedText>

      {/* URL 공유 버튼 */}
      <AnimatedText delay={300}>
        <button
          onClick={handleShare}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm transition-opacity hover:opacity-80"
          style={{
            backgroundColor: "var(--color-accent)",
            color: "white",
            fontFamily: "var(--font-sans-ko)",
          }}
        >
          <Share2 size={16} />
          청첩장 링크 공유하기
        </button>
      </AnimatedText>

      {/* Toast 알림 */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  );
}
