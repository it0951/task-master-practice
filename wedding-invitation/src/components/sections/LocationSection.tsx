"use client";

import { useState } from "react";
import { MapPin, Car, Bus, ParkingCircle } from "lucide-react";
import { weddingConfig } from "@/data/wedding.config";
import AnimatedText from "@/components/ui/AnimatedText";

type TabKey = "car" | "public" | "parking";

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: "car", label: "자가용", icon: <Car size={14} /> },
  { key: "public", label: "대중교통", icon: <Bus size={14} /> },
  { key: "parking", label: "주차", icon: <ParkingCircle size={14} /> },
];

export default function LocationSection() {
  const { ceremony } = weddingConfig;
  const [activeTab, setActiveTab] = useState<TabKey>("car");

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "var(--color-bg)" }}>
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase text-center mb-8"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          Location
        </p>
      </AnimatedText>

      {/* 지도 플레이스홀더 */}
      <AnimatedText delay={100}>
        <div
          className="w-full h-48 rounded-xl flex items-center justify-center mb-6"
          style={{ backgroundColor: "#E8E0D8" }}
        >
          <div className="text-center">
            <MapPin size={28} style={{ color: "var(--color-accent)" }} className="mx-auto mb-2" />
            <p className="text-xs" style={{ color: "var(--color-text)", opacity: 0.5 }}>
              지도 영역
            </p>
          </div>
        </div>
      </AnimatedText>

      {/* 장소 정보 */}
      <AnimatedText delay={150}>
        <div className="text-center mb-6">
          <p
            className="text-lg font-medium mb-1"
            style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
          >
            {ceremony.venue}
          </p>
          <p className="text-sm" style={{ color: "var(--color-text)", opacity: 0.6 }}>
            {ceremony.address}
          </p>
        </div>
      </AnimatedText>

      {/* 교통편 탭 */}
      <AnimatedText delay={200}>
        <div className="flex rounded-lg overflow-hidden mb-4" style={{ border: "1px solid var(--color-border)" }}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs transition-colors"
              style={{
                backgroundColor: activeTab === tab.key ? "var(--color-accent)" : "white",
                color: activeTab === tab.key ? "white" : "var(--color-text)",
                fontFamily: "var(--font-sans-ko)",
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div
          className="p-4 rounded-lg text-sm leading-relaxed"
          style={{
            backgroundColor: "white",
            border: "1px solid var(--color-border)",
            color: "var(--color-text)",
            fontFamily: "var(--font-sans-ko)",
          }}
        >
          {ceremony.transport[activeTab]}
        </div>
      </AnimatedText>
    </section>
  );
}
