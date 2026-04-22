'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FreemiusCheckoutButton } from './FreemiusCheckoutButton';
import { CurrentPlanBadge } from './CurrentPlanBadge';
import { FeatureList } from './FeatureList';
import type { SubscriptionTier } from '@/lib/types';

interface PricingCardProps {
  tier: SubscriptionTier;
  isAuthenticated: boolean;
  isAuthLoading?: boolean;
  currentTierName?: string;
  onSelectTier?: (tier: SubscriptionTier) => Promise<void>;
  onCheckoutSuccess?: () => Promise<void> | void;
  onCheckoutError?: (message: string) => void;
  loading?: boolean;
}

export function PricingCard({
  tier,
  isAuthenticated,
  isAuthLoading,
  currentTierName,
  onSelectTier,
  onCheckoutSuccess,
  onCheckoutError,
  loading,
}: PricingCardProps) {
  const router = useRouter();
  const isCurrent = currentTierName === tier.name;
  const isPro = tier.name === 'pro';
  const isEnterprise = tier.name === 'enterprise';

  const ctaLabel = useMemo(() => {
    if (isAuthLoading) return 'Loading...';
    if (!isAuthenticated) return 'Get Started';
    if (isCurrent) return 'Current Plan';
    if (!currentTierName) return Number(tier.price) === 0 ? 'Select Free' : 'Subscribe';

    const order: Record<string, number> = { free: 1, starter: 2, pro: 3, enterprise: 4 };
    return order[tier.name] > order[currentTierName] ? 'Upgrade' : 'Downgrade';
  }, [isAuthLoading, isAuthenticated, isCurrent, currentTierName, tier.name]);

  async function handleClick() {
    // Don't do anything while auth is still loading
    if (isAuthLoading) return;
    
    if (!isAuthenticated) {
      router.push('/signup');
      return;
    }
    if (isCurrent || !onSelectTier) return;
    await onSelectTier(tier);
  }

  const shouldUseFreemiusCheckout = isAuthenticated && !isCurrent && Number(tier.price) > 0;

  return (
    <Card
      className={`relative transition hover:-translate-y-1 hover:shadow-lg ${isPro ? 'border-t-4 border-t-blue-600' : ''} ${isEnterprise ? 'bg-gradient-to-b from-slate-900 to-slate-800 text-white' : ''}`}
    >
      {isPro ? (
        <div className="mb-3 inline-flex rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </div>
      ) : null}
      <div className="mb-4 flex items-start justify-between">
        <h3 className={`text-xl font-semibold ${isEnterprise ? 'text-white' : 'text-slate-900'}`}>
          {tier.displayName}
        </h3>
        <CurrentPlanBadge isCurrent={isCurrent} />
      </div>

      <p className={`mb-4 text-sm ${isEnterprise ? 'text-slate-200' : 'text-slate-600'}`}>
        {tier.description}
      </p>

      <p className={`mb-6 text-3xl font-bold ${isEnterprise ? 'text-white' : 'text-slate-900'}`}>
        {Number(tier.price) === 0 ? 'Free' : `$${tier.price}/month`}
      </p>

      <FeatureList tier={tier} />

      {shouldUseFreemiusCheckout ? (
        <FreemiusCheckoutButton
          tierId={tier.id}
          onSuccess={onCheckoutSuccess}
          onError={onCheckoutError}
          disabled={loading}
        />
      ) : (
        <Button
          className="mt-6 w-full"
          variant={isCurrent ? 'secondary' : 'primary'}
          disabled={isCurrent || loading || isAuthLoading}
          isLoading={loading && !isCurrent}
          onClick={handleClick}
        >
          {ctaLabel}
        </Button>
      )}
    </Card>
  );
}
