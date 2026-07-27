import HeroSection from "./hero-section";
import SocialProof from "./social-proof";
import FeaturesSection from "./features-section";
import TestimonialsSection from "./testimonials-section";
import PricingSection from "./pricing-section";
import CTASection from "./cta-section";

export default function HomePage() {
  return (
    <div className="relative flex w-full flex-col items-center">
      <HeroSection />
      <SocialProof />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
    </div>
  );
}
