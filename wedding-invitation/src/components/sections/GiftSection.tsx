"use client";

import { useState, useCallback } from "react";
import { Copy } from "lucide-react";
import { weddingConfig } from "@/data/wedding.config";
import { getAccountCopyText } from "@/utils/wedding.utils";
import { copyToClipboard } from "@/utils/clipboard";
import AnimatedText from "@/components/ui/AnimatedText";
import Toast from "@/components/ui/Toast";
import type { Person } from "@/types/wedding.types";

function AccountCard({
  person,
  role,
  onCopy,
}: {
  person: Person;
  role: string;
  onCopy: (text: string) => void;
}) {
  const copyText = getAccountCopyText(person);

  return (
    <div
      className="p-5 rounded-xl"
      style={{ backgroundColor: "white", border: "1px solid var(--color-border)" }}
    >
      <p className="text-xs tracking-widest mb-3" style={{ color: "var(--color-accent)" }}>
        {role}측 · {person.name}
      </p>
      <p
        className="text-base font-medium mb-1"
        style={{ fontFamily: "var(--font-sans-ko)", color: "var(--color-text)" }}
      >
        {person.account.bank}
      </p>
      <p className="text-sm mb-4" style={{ color: "var(--color-text)", opacity: 0.6 }}>
        {person.account.accountNumber}
      </p>
      <button
        onClick={() => onCopy(copyText)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-opacity hover:opacity-70"
        style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}
        aria-label="계좌번호 복사"
      >
        <span style={{ fontFamily: "var(--font-sans-ko)" }}>{copyText}</span>
        <Copy size={14} className="flex-shrink-0 ml-2" style={{ color: "var(--color-accent)" }} />
      </button>
    </div>
  );
}

export default function GiftSection() {
  const { groom, bride } = weddingConfig;
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const handleCopy = useCallback(async (text: string) => {
    const success = await copyToClipboard(text);
    setToast(
      success
        ? { message: "계좌번호가 복사되었습니다", type: "success" }
        : { message: "복사에 실패했습니다", type: "error" }
    );
  }, []);

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "var(--color-bg)" }}>
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase text-center mb-2"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          Gift
        </p>
        <p
          className="text-center text-sm mb-8"
          style={{ color: "var(--color-text)", opacity: 0.6, fontFamily: "var(--font-sans-ko)" }}
        >
          마음을 전하실 분들을 위해 계좌번호를 안내드립니다
        </p>
      </AnimatedText>

      <div className="space-y-4">
        <AnimatedText delay={100}>
          <AccountCard person={groom} role="신랑" onCopy={handleCopy} />
        </AnimatedText>
        <AnimatedText delay={200}>
          <AccountCard person={bride} role="신부" onCopy={handleCopy} />
        </AnimatedText>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </section>
  );
}
