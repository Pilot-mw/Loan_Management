'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/sections/HeroSection';
import TrustedBySection from '@/sections/TrustedBySection';
import FeaturesSection from '@/sections/FeaturesSection';
import ServicesSection from '@/sections/ServicesSection';
import HowItWorksSection from '@/sections/HowItWorksSection';
import AnalyticsSection from '@/sections/AnalyticsSection';
import SecuritySection from '@/sections/SecuritySection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import PricingSection from '@/sections/PricingSection';
import FAQSection from '@/sections/FAQSection';
import CTASection from '@/sections/CTASection';
import FooterSection from '@/sections/FooterSection';

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-surface-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/25 animate-pulse">
            <span className="text-white font-bold text-lg">CF</span>
          </div>
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-950">
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <FeaturesSection />
      <ServicesSection />
      <HowItWorksSection />
      <AnalyticsSection />
      <SecuritySection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <FooterSection />
    </div>
  );
}
