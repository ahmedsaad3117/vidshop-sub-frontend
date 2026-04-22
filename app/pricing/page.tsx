'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert } from '@/components/ui/Alert';
import { PricingGrid } from '@/components/pricing/PricingGrid';
import { useAuth } from '@/hooks/useAuth';
import { cancelSubscription, getMySubscription, getTiers } from '@/lib/subscriptions';
import type { SubscriptionTier } from '@/lib/types';

const FAQ_ITEMS = [
  {
    q: 'Can I change my plan at any time?',
    a: 'Yes, upgrades are immediate, downgrades apply at end of billing period.',
  },
  {
    q: 'What happens to my videos if I downgrade?',
    a: 'All your generated videos are kept forever, only future generation limits change.',
  },
  {
    q: 'What are custom prompts?',
    a: 'Custom prompts let you write your own AI instructions. Available on Pro and Enterprise. We cannot guarantee results from custom prompts.',
  },
  {
    q: 'How does the video generation work?',
    a: 'You provide your product title, description, and an image. Select a template or write a custom prompt. Our AI generates a professional video.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, cancel anytime. Your subscription stays active until the end of the billing period.',
  },
];

export default function PricingPage() {
  const { isAuthenticated, isLoading, refreshUser } = useAuth();
  const router = useRouter();
  const [tiers, setTiers] = useState<SubscriptionTier[]>([]);
  const [currentTierName, setCurrentTierName] = useState<string>();
  const [loadingTierId, setLoadingTierId] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setError('');
        const [tiersData, mySub] = await Promise.all([
          getTiers(),
          isAuthenticated ? getMySubscription().catch(() => null) : Promise.resolve(null),
        ]);
        // Ensure tiersData is always an array
        setTiers(Array.isArray(tiersData) ? tiersData : []);
        setCurrentTierName(mySub?.subscription?.tier?.name);
      } catch (e: any) {
        console.error('Failed to load pricing data:', e);
        setError(e?.response?.data?.message || 'Failed to load pricing data');
        setTiers([]); // Ensure tiers is always an array on error
      }
    }
    load();
  }, [isAuthenticated]);

  async function onSelectTier(tier: SubscriptionTier) {
    try {
      setError('');
      setLoadingTierId(tier.id);
      if (tier.name === 'free') {
        await cancelSubscription();
      }
      setCurrentTierName(tier.name);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Could not change plan');
    } finally {
      setLoadingTierId(null);
    }
  }

  const sortedTiers = useMemo(() => [...tiers].sort((a, b) => parseFloat(a.price) - parseFloat(b.price)), [tiers]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <section className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-slate-900">Choose Your Plan</h1>
        <p className="mt-3 text-slate-600">
          Generate professional AI videos for your e-commerce products
        </p>
      </section>

      {error ? <Alert type="error" message={error} onClose={() => setError('')} /> : null}

      <PricingGrid
        tiers={sortedTiers}
        isAuthenticated={isAuthenticated}
        isAuthLoading={isLoading}
        currentTierName={currentTierName}
        loadingTierId={loadingTierId}
        onSelectTier={onSelectTier}
        onCheckoutSuccess={async () => {
          console.log('✅ Payment successful! Refreshing user data and redirecting...');
          
          // Refresh user data to get updated subscription
          await refreshUser();
          
          // Also update the current tier name for immediate UI feedback
          try {
            const mySub = await getMySubscription();
            setCurrentTierName(mySub?.subscription?.tier?.name);
          } catch (error) {
            console.error('Failed to get subscription:', error);
          }
          
          // Redirect to success page
          router.push('/payment-success');
        }}
        onCheckoutError={(message: string) => setError(message)}
      />

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-semibold text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => (
            <div key={item.q} className="rounded-lg border border-slate-200 bg-white p-4">
              <h3 className="font-medium text-slate-900">{item.q}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
