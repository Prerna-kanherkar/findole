import Hero from "@/components/home/Hero";
import AudienceStrip from "@/components/home/AudienceStrip";
import FeatureGrid from "@/components/home/FeatureGrid";
import UxShowcase from "@/components/home/UxShowcase";
import HowItWorks from "@/components/home/HowItWorks";
import FinalCta from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceStrip />
      <FeatureGrid />
      <UxShowcase />
      <HowItWorks />
      <FinalCta />
    </>
  );
}