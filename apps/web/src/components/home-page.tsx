import Nav from "./nav";
import HeroSection from "./hero-section";
import SocialProof from "./social-proof";
import FeaturesSection from "./features-section";
import HowItWorks from "./how-it-works";
import TestimonialsSection from "./testimonials-section";
import Integrations from "./integrations";
import PricingSection from "./pricing-section";
import FAQSection from "./faq-section";
import CTASection from "./cta-section";
import Footer from "./footer";

export default function HomePage() {
  return (
    <div className="relative w-full">
      <Nav />
      <HeroSection />
      <SocialProof />
      <FeaturesSection />
      <HowItWorks />
      <TestimonialsSection />
      <Integrations />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
