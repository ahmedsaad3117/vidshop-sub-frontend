'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Sparkles, Crown, Rocket, Star, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import type { SubscriptionTier } from '@/lib/types';

interface TierWithFeatures extends SubscriptionTier {
  features: string[];
}

const tierIcons: Record<string, any> = {
  free: Star,
  starter: Sparkles,
  pro: Rocket,
  enterprise: Crown,
};

const tierColors: Record<string, string> = {
  free: 'from-slate-500 to-slate-600',
  starter: 'from-blue-500 to-cyan-500',
  pro: 'from-purple-500 to-pink-500',
  enterprise: 'from-yellow-500 to-orange-500',
};

export function PricingSection() {
  const [tiers, setTiers] = useState<TierWithFeatures[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();

  useEffect(() => {
    const fetchTiers = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
        const response = await fetch(`${apiUrl}/tiers`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch tiers');
        }

        const data = await response.json();
        
        // Extract tiers from response (handle both wrapped and unwrapped responses)
        let tiersData = data.success ? data.data : data;
        
        // Ensure tiersData is an array
        if (!Array.isArray(tiersData)) {
          console.error('Invalid tiers data format:', tiersData);
          throw new Error('Invalid data format received from server');
        }
        
        // Map tiers with features
        const enrichedTiers = tiersData.map((tier: any) => ({
          ...tier,
          features: generateFeatures(tier),
        }));

        setTiers(enrichedTiers);
      } catch (err) {
        console.error('Error fetching tiers:', err);
        setError('Unable to load pricing tiers');
      } finally {
        setLoading(false);
      }
    };

    fetchTiers();
  }, []);

  // Generate feature list based on tier properties
  const generateFeatures = (tier: any): string[] => {
    const features: string[] = [];

    // Token allocation
    if (tier.tokenAllocation === -1) {
      features.push('Unlimited monthly tokens');
    } else {
      features.push(`${Number(tier.tokenAllocation).toLocaleString()} tokens per month`);
    }

    // Template access
    if (tier.hasAllTemplates) {
      features.push('All premium templates');
    } else {
      features.push('Basic templates only');
    }

    // Custom prompts
    if (tier.hasCustomPrompts) {
      features.push('Custom AI prompts');
    }

    // Support
    if (tier.hasPriorityProcessing) {
      features.push('Priority processing & support');
    } else {
      features.push('Community support');
    }

    // Additional features by tier
    if (tier.name === 'pro' || tier.name === 'enterprise') {
      features.push('Advanced analytics');
      features.push('API access');
    }

    if (tier.name === 'enterprise') {
      features.push('Dedicated account manager');
      features.push('Custom integrations');
      features.push('White-label options');
    }

    return features;
  };

  if (loading) {
    return (
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center text-red-600">{error}</div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-900 sm:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-slate-600">
            Start free, upgrade as you grow. All plans include core features with no hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier, index) => {
            const Icon = tierIcons[tier.name.toLowerCase()] || Star;
            const gradient = tierColors[tier.name.toLowerCase()] || 'from-slate-500 to-slate-600';
            const isPopular = tier.name.toLowerCase() === 'pro';

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col rounded-2xl bg-white shadow-lg transition-all hover:scale-105 hover:shadow-2xl ${
                  isPopular ? 'ring-2 ring-accent-500' : ''
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="rounded-full bg-gradient-to-r from-accent-600 to-accent-500 px-4 py-1 text-sm font-semibold text-white shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="p-8">
                  {/* Icon */}
                  <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* Tier Name */}
                  <h3 className="mb-2 text-2xl font-bold text-slate-900">
                    {tier.displayName}
                  </h3>

                  {/* Price */}
                  <div className="mb-6">
                    {Number(tier.price) === 0 ? (
                      <div className="text-4xl font-bold text-slate-900">Free</div>
                    ) : (
                      <>
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-bold text-slate-900">
                            ${parseFloat(tier.price).toFixed(0)}
                          </span>
                          <span className="text-slate-600">/month</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="mb-8 space-y-3">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-500" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link
                    href={isAuthLoading ? '#' : isAuthenticated ? '/pricing' : '/signup'}
                    className={`block w-full rounded-lg px-6 py-3 text-center font-semibold transition-all ${
                      isPopular
                        ? 'bg-gradient-to-r from-accent-600 to-accent-500 text-white shadow-lg hover:shadow-xl'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                    } ${isAuthLoading ? 'pointer-events-none opacity-60' : ''}`}
                  >
                    {isAuthLoading ? 'Loading...' : 'Get Started'}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 text-center">
          <p className="text-slate-600">
            All plans include core features. Enterprise? {' '}
            <a href="mailto:sales@wpcreatix.com" className="font-semibold text-brand-600 hover:text-brand-700">
              Contact us
            </a>{' '}
            for custom solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
