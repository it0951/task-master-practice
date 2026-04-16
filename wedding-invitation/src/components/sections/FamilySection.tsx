import { Phone } from "lucide-react";
import { weddingConfig } from "@/data/wedding.config";
import AnimatedText from "@/components/ui/AnimatedText";
import type { Person } from "@/types/wedding.types";

function FamilyCard({ person, role }: { person: Person; role: string }) {
  return (
    <div
      className="p-5 rounded-xl text-center"
      style={{ backgroundColor: "white", border: "1px solid var(--color-border)" }}
    >
      <p className="text-xs tracking-widest mb-3" style={{ color: "var(--color-accent)" }}>
        {role}
      </p>
      <p
        className="text-xl font-medium mb-3"
        style={{ fontFamily: "var(--font-serif-ko)", color: "var(--color-text)" }}
      >
        {person.name}
      </p>
      <div className="text-xs space-y-1" style={{ color: "var(--color-text)", opacity: 0.6 }}>
        <p>부 {person.fatherName}</p>
        <p>모 {person.motherName}</p>
      </div>
      <a
        href={`tel:${person.phone}`}
        className="mt-4 inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
        style={{ backgroundColor: "var(--color-bg)", color: "var(--color-accent)", border: "1px solid var(--color-accent)" }}
      >
        <Phone size={12} />
        {person.phone}
      </a>
    </div>
  );
}

export default function FamilySection() {
  const { groom, bride } = weddingConfig;

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "var(--color-bg)" }}>
      <AnimatedText>
        <p
          className="text-xs tracking-[0.3em] uppercase text-center mb-10"
          style={{ color: "var(--color-accent)", fontFamily: "var(--font-serif-en)" }}
        >
          Family
        </p>
      </AnimatedText>

      <div className="grid grid-cols-2 gap-4">
        <AnimatedText delay={100}>
          <FamilyCard person={groom} role="신랑" />
        </AnimatedText>
        <AnimatedText delay={200}>
          <FamilyCard person={bride} role="신부" />
        </AnimatedText>
      </div>
    </section>
  );
}
