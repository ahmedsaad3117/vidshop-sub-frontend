'use client';

import type { SubscriptionTier } from '@/lib/types';
import { PricingCard } from './PricingCard';

interface PricingGridProps {
  tiers: SubscriptionTier[];
  isAuthenticated: boolean;
  isAuthLoading?: boolean;
  currentTierName?: string;
  loadingTierId?: string | null;
  onSelectTier?: (tier: SubscriptionTier) => Promise<void>;
  onCheckoutSuccess?: () => Promise<void> | void;
  onCheckoutError?: (message: string) => void;
}

export function PricingGrid({
  tiers,
  isAuthenticated,
  isAuthLoading,
  currentTierName,
  loadingTierId,
  onSelectTier,
  onCheckoutSuccess,
  onCheckoutError,
}: PricingGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {tiers.map((tier) => (
        <PricingCard
          key={tier.id}
          tier={tier}
          isAuthenticated={isAuthenticated}
          isAuthLoading={isAuthLoading}
          currentTierName={currentTierName}
          onSelectTier={onSelectTier}
          onCheckoutSuccess={onCheckoutSuccess}
          onCheckoutError={onCheckoutError}
          loading={loadingTierId === tier.id}
        />
      ))}
    </div>
  );
}
