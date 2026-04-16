"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";

type Attendance = "attending" | "absent" | null;

export default function RsvpSection() {
  const [attendance, setAttendance] = useState<Attendance>(null);

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "#F5F0EB" }}>
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase text-center mb-2"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          RSVP
        </p>
        <p
          className="text-center text-sm mb-8"
          style={{ color: "var(--color-text)", opacity: 0.6, fontFamily: "var(--font-sans-ko)" }}
        >
          참석 여부를 알려주세요
        </p>
      </AnimatedText>

      {/* 참석/불참 버튼 */}
      <AnimatedText delay={100}>
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setAttendance("attending")}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all"
            style={{
              backgroundColor: attendance === "attending" ? "var(--color-accent)" : "white",
              color: attendance === "attending" ? "white" : "var(--color-text)",
              border: `1px solid ${attendance === "attending" ? "var(--color-accent)" : "var(--color-border)"}`,
              fontFamily: "var(--font-sans-ko)",
            }}
          >
            <Check size={16} />
            참석합니다
          </button>
          <button
            onClick={() => setAttendance("absent")}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all"
            style={{
              backgroundColor: attendance === "absent" ? "#888" : "white",
              color: attendance === "absent" ? "white" : "var(--color-text)",
              border: `1px solid ${attendance === "absent" ? "#888" : "var(--color-border)"}`,
              fontFamily: "var(--font-sans-ko)",
            }}
          >
            <X size={16} />
            불참합니다
          </button>
        </div>
      </AnimatedText>

      {/* 입력 폼 */}
      <AnimatedText delay={200}>
        <div className="space-y-3">
          {[
            { id: "name", label: "이름", type: "text", placeholder: "성함을 입력해주세요" },
            { id: "phone", label: "연락처", type: "tel", placeholder: "010-0000-0000" },
            { id: "guests", label: "동반 인원", type: "number", placeholder: "0" },
          ].map(({ id, label, type, placeholder }) => (
            <div key={id}>
              <label
                htmlFor={id}
                className="block text-xs mb-1"
                style={{ color: "var(--color-text)", opacity: 0.6, fontFamily: "var(--font-sans-ko)" }}
              >
                {label}
              </label>
              <input
                id={id}
                type={type}
                placeholder={placeholder}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{
                  backgroundColor: "white",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text)",
                  fontFamily: "var(--font-sans-ko)",
                }}
              />
            </div>
          ))}

          <div>
            <label
              htmlFor="message"
              className="block text-xs mb-1"
              style={{ color: "var(--color-text)", opacity: 0.6, fontFamily: "var(--font-sans-ko)" }}
            >
              축하 메시지
            </label>
            <textarea
              id="message"
              rows={3}
              placeholder="따뜻한 축하 메시지를 남겨주세요"
              className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
              style={{
                backgroundColor: "white",
                border: "1px solid var(--color-border)",
                color: "var(--color-text)",
                fontFamily: "var(--font-sans-ko)",
              }}
            />
          </div>

          <button
            className="w-full py-4 rounded-xl text-sm tracking-wider transition-opacity hover:opacity-80"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "white",
              fontFamily: "var(--font-sans-ko)",
            }}
          >
            참석 의사 전달하기
          </button>
        </div>
      </AnimatedText>
    </section>
  );
}
