import { HeroSection } from '@/components/home/HeroSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { PricingSection } from '@/components/home/PricingSection';
import { EmbedGenerator } from '@/components/home/EmbedGenerator';
import { CTASection } from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with WPCreatix Branding */}
      <HeroSection />

      {/* Features Showcase */}
      <FeaturesSection />

      {/* Pricing Tiers from API */}
      <PricingSection />

      {/* Iframe Embed Generator */}
      <EmbedGenerator />

      {/* Final CTA Section */}
      <CTASection />
    </main>
  );
}
