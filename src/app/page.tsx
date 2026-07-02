import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import WhySection from '@/components/home/WhySection';
import CoursesPreviewSection from '@/components/home/CoursesPreviewSection';
import CurriculumSection from '@/components/home/CurriculumSection';
import PricingSection from '@/components/home/PricingSection';
import ComparisonSection from '@/components/home/ComparisonSection';
import FAQSection from '@/components/home/FAQSection';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import FinalCTASection from '@/components/home/FinalCTASection';

export const metadata: Metadata = {
  title: "Medhify — Go from Zero to AI-Ready in 12 Weeks",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhySection />
      <CoursesPreviewSection />
      <CurriculumSection />
      <PricingSection />
      <ComparisonSection />
      <FAQSection />
      <HowItWorksSection />
      <FinalCTASection />
    </>
  );
}
