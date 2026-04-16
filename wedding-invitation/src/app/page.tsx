import HeroSection from "@/components/sections/HeroSection";
import GreetingSection from "@/components/sections/GreetingSection";
import GallerySection from "@/components/sections/GallerySection";
import DateSection from "@/components/sections/DateSection";
import LocationSection from "@/components/sections/LocationSection";
import FamilySection from "@/components/sections/FamilySection";
import RsvpSection from "@/components/sections/RsvpSection";
import GiftSection from "@/components/sections/GiftSection";
import ClosingSection from "@/components/sections/ClosingSection";

export default function Home() {
  return (
    <main className="max-w-[430px] mx-auto" style={{ backgroundColor: "var(--color-bg)" }}>
      <HeroSection />
      <GreetingSection />
      <GallerySection />
      <DateSection />
      <LocationSection />
      <FamilySection />
      <RsvpSection />
      <GiftSection />
      <ClosingSection />
    </main>
  );
}
