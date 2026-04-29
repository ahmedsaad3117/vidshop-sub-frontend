'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check, Loader2, Star, Sparkles, Rocket, Crown } from 'lucide-react';
import type { SubscriptionTier } from '@/lib/types';

const tierIcons: Record<string, any> = {
  Free: Star,
  free: Star,
  Starter: Sparkles,
  starter: Sparkles,
  Pro: Rocket,
  pro: Rocket,
  Enterprise: Crown,
  enterprise: Crown,
};

function EmbedContent() {
  const searchParams = useSearchParams();
  const [tiers, setTiers] = useState<SubscriptionTier[]>([]);
  const [loading, setLoading] = useState(true);

  const theme = searchParams.get('theme') || 'light';
  const layout = searchParams.get('layout') || 'cards';
  const showFree = searchParams.get('showFree') !== 'false';

  useEffect(() => {
    const fetchTiers = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
        const response = await fetch(`${apiUrl}/tiers`);
        const data = await response.json();
        
        // Handle both wrapped and unwrapped response formats
        let tiersData = data.success ? data.data : data;
        
        // Ensure tiersData is an array
        if (!Array.isArray(tiersData)) {
          console.error('Invalid tiers data format:', tiersData);
          tiersData = [];
        }
        
        // Filter out free tier if showFree is false
        const filteredTiers = showFree ? tiersData : tiersData.filter((t: any) => t.name.toLowerCase() !== 'free');
        
        setTiers(filteredTiers);
      } catch (err) {
        console.error('Error fetching tiers:', err);
        setTiers([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };

    fetchTiers();
  }, [showFree]);

  const generateFeatures = (tier: SubscriptionTier): string[] => {
    const features: string[] = [];

    // Token allocation
    if (tier.tokenAllocation === -1) {
      features.push('Unlimited monthly tokens');
    } else {
      features.push(`${Number(tier.tokenAllocation).toLocaleString()} tokens/month`);
    }

    // Templates
    if (tier.hasAllTemplates) {
      features.push('All premium templates');
    } else {
      features.push('Basic templates');
    }

    // Custom prompts
    if (tier.hasCustomPrompts) {
      features.push('Custom AI prompts');
    }

    // Priority support
    if (tier.hasPriorityProcessing) {
      features.push('Priority processing');
    }

    return features;
  };

  const isDark = theme === 'dark' || (theme === 'auto' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const bgClass = isDark ? 'bg-slate-900' : 'bg-white';
  const textClass = isDark ? 'text-white' : 'text-slate-900';
  const cardClass = isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const mutedClass = isDark ? 'text-slate-400' : 'text-slate-600';

  if (loading) {
    return (
      <div className={`flex min-h-screen items-center justify-center ${bgClass}`}>
        <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
      </div>
    );
  }

  // Cards Layout
  if (layout === 'cards') {
    return (
      <div className={`min-h-screen p-8 ${bgClass}`}>
        <div className="mx-auto max-w-7xl">
          <div className={`mb-8 text-center ${textClass}`}>
            <h2 className="mb-2 text-3xl font-bold">VidShop Subscription Plans</h2>
            <p className={mutedClass}>Choose the perfect plan for your needs</p>
          </div>

          <div className={`grid gap-6 ${tiers.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
            {tiers.map((tier) => {
              const Icon = tierIcons[tier.name] || Star;
              const isPopular = tier.name === 'Pro';

              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col rounded-xl border p-6 transition-all hover:shadow-lg ${cardClass} ${
                    isPopular ? 'ring-2 ring-purple-500' : ''
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-purple-500 px-3 py-1 text-xs font-semibold text-white">
                      Popular
                    </div>
                  )}

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500">
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  <h3 className={`mb-2 text-xl font-bold ${textClass}`}>
                    {tier.displayName}
                  </h3>

                  <div className="mb-4">
                    {Number(tier.price) === 0 ? (
                      <div className={`text-3xl font-bold ${textClass}`}>Free</div>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className={`text-3xl font-bold ${textClass}`}>${parseFloat(tier.price).toFixed(0)}</span>
                        <span className={mutedClass}>/month</span>
                      </div>
                    )}
                  </div>

                  <ul className="mb-6 flex-1 space-y-2">
                    {generateFeatures(tier).map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
                        <span className={mutedClass}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`${typeof window !== 'undefined' ? window.location.origin : ''}/signup`}
                    target="_parent"
                    className="block rounded-lg bg-gradient-to-r from-brand-600 to-accent-600 px-4 py-2 text-center font-semibold text-white transition-all hover:from-brand-700 hover:to-accent-700"
                  >
                    Get Started
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Table Layout
  if (layout === 'table') {
    return (
      <div className={`min-h-screen p-8 ${bgClass}`}>
        <div className="mx-auto max-w-6xl overflow-x-auto">
          <table className={`w-full border-collapse ${textClass}`}>
            <thead>
              <tr className={`border-b-2 ${isDark ? 'border-slate-700' : 'border-slate-200'}`}>
                <th className="p-4 text-left">Plan</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Tokens/Month</th>
                <th className="p-4 text-left">Features</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((tier) => (
                <tr key={tier.id} className={`border-b ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
                  <td className="p-4 font-semibold">{tier.displayName}</td>
                  <td className="p-4">
                    {Number(tier.price) === 0 ? 'Free' : `$${parseFloat(tier.price).toFixed(0)}/month`}
                  </td>
                  <td className="p-4">
                    {tier.tokenAllocation === -1 ? 'Unlimited' : tier.tokenAllocation.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {generateFeatures(tier).map((feature, i) => (
                        <span key={i} className={`rounded px-2 py-1 text-xs ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
                          {feature}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <a
                      href={`${typeof window !== 'undefined' ? window.location.origin : ''}/signup`}
                      target="_parent"
                      className="whitespace-nowrap rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                    >
                      Select
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // Compact Layout
  return (
    <div className={`min-h-screen p-6 ${bgClass}`}>
      <div className="mx-auto max-w-4xl space-y-4">
        {tiers.map((tier) => {
          const Icon = tierIcons[tier.name] || Star;

          return (
            <div
              key={tier.id}
              className={`flex items-center justify-between rounded-lg border p-4 ${cardClass}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className={`font-semibold ${textClass}`}>{tier.displayName}</h3>
                  <p className={`text-sm ${mutedClass}`}>
                    {tier.tokenAllocation === -1 ? 'Unlimited tokens' : `${tier.tokenAllocation.toLocaleString()} tokens`} • 
                    {tier.hasCustomPrompts ? ' Custom prompts' : ' Standard prompts'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  {Number(tier.price) === 0 ? (
                    <div className={`text-xl font-bold ${textClass}`}>Free</div>
                  ) : (
                    <div className={`text-xl font-bold ${textClass}`}>${parseFloat(tier.price).toFixed(0)}/month</div>
                  )}
                </div>
                <a
                  href={`${typeof window !== 'undefined' ? window.location.origin : ''}/signup`}
                  target="_parent"
                  className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Choose
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function EmbedPricingPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
      <EmbedContent />
    </Suspense>
  );
}
