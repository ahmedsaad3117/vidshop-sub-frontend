'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PricingGrid } from '@/components/pricing/PricingGrid';
import { LicenseKeyDisplay } from '@/components/pricing/LicenseKeyDisplay';
import { ManageSubscriptionButton } from '@/components/pricing/ManageSubscriptionButton';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ConfirmModal } from '@/components/ui/ConfirmModal';
import { useAuth } from '@/hooks/useAuth';
import { getPaymentStatus, syncSubscription } from '@/lib/payments';
import {
  cancelSubscription,
  changeTier,
  getMySubscription,
  getTiers,
  reactivateSubscription,
} from '@/lib/subscriptions';
import type { Subscription, SubscriptionTier } from '@/lib/types';

type ModalState = {
  open: boolean;
  title: string;
  message: string;
  action: null | (() => Promise<void>);
  confirmText: string;
  confirmVariant?: 'primary' | 'danger';
};

export default function SubscriptionPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const searchParams = useSearchParams();
  const [tiers, setTiers] = useState<SubscriptionTier[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [usage, setUsage] = useState<any>(null);
  const [paymentStatus, setPaymentStatus] = useState<Subscription | null>(null);
  const [loadingTierId, setLoadingTierId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [modal, setModal] = useState<ModalState>({
    open: false,
    title: '',
    message: '',
    action: null,
    confirmText: 'Confirm',
  });

  async function loadData() {
    try {
      setError('');
      const [tiersData, subData] = await Promise.all([getTiers(), getMySubscription()]);
      setTiers(tiersData);
      setSubscription(subData.subscription);
      setUsage(subData.usage);
      const payment = await getPaymentStatus().catch(() => null);
      setPaymentStatus(payment);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Failed to load subscription data');
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Handle upgrade parameter from signup
  useEffect(() => {
    const upgradeTier = searchParams.get('upgrade');
    if (upgradeTier && tiers.length > 0 && subscription) {
      const targetTier = tiers.find(t => t.name.toLowerCase() === upgradeTier.toLowerCase());
      if (targetTier && targetTier.name.toLowerCase() !== 'free') {
        const tierName = targetTier.displayName;
        const tierPrice = parseFloat(targetTier.price).toFixed(0);
        setInfo(`🎯 Ready to upgrade to ${tierName} ($${tierPrice}/month)! Click on the "${tierName}" plan below to complete your purchase.`);
        // Clear the URL parameter
        window.history.replaceState({}, '', '/dashboard/subscription');
        // Auto-dismiss info after 10 seconds
        setTimeout(() => setInfo(''), 10000);
      }
    }
  }, [searchParams, tiers, subscription]);

  const currentTier = useMemo(
    () => tiers.find((tier) => tier.id === subscription?.tier?.id || tier.name === subscription?.tier?.name),
    [tiers, subscription],
  );

  function openModal(payload: Omit<ModalState, 'open'>) {
    setModal({ open: true, ...payload });
  }

  async function onSelectTier(tier: SubscriptionTier) {
    if (!subscription) return;
    const currentPrice = Number(subscription.tier.price ?? 0);
    const targetPrice = Number(tier.price ?? 0);
    const isUpgrade = targetPrice > currentPrice;

    openModal({
      title: isUpgrade ? `Upgrade to ${tier.displayName}?` : `Downgrade to ${tier.displayName}?`,
      message: isUpgrade
        ? `You'll be upgraded immediately to ${tier.displayName}. Your balance will be topped up with ${tier.tokenAllocation === -1 ? 'unlimited' : tier.tokenAllocation.toLocaleString()} tokens.`
        : `Your plan will be changed to ${tier.displayName} at the end of your current billing period (${new Date(subscription.currentPeriodEnd).toLocaleDateString()}).`,
      confirmText: isUpgrade ? 'Upgrade' : 'Schedule Downgrade',
      action: async () => {
        setLoadingTierId(tier.id);
        await changeTier(tier.id);
        await loadData();
        setLoadingTierId(null);
      },
      confirmVariant: 'primary',
    });
  }

  function onCancel() {
    if (!subscription) return;
    openModal({
      title: 'Cancel subscription?',
      message: `Your subscription will remain active until ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}. After that, you'll be switched to the Free plan.`,
      confirmText: 'Cancel Plan',
      confirmVariant: 'danger',
      action: async () => {
        await cancelSubscription();
        await loadData();
      },
    });
  }

  function onReactivate() {
    openModal({
      title: 'Reactivate subscription?',
      message: 'Your subscription status will be switched back to active immediately.',
      confirmText: 'Reactivate',
      confirmVariant: 'primary',
      action: async () => {
        await reactivateSubscription();
        await loadData();
      },
    });
  }

  async function confirmAction() {
    try {
      setError('');
      await modal.action?.();
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Action failed');
    } finally {
      setModal((m) => ({ ...m, open: false, action: null }));
    }
  }

  return (
    <main className="space-y-6">
      {error ? <Alert type="error" message={error} onClose={() => setError('')} /> : null}
      {info ? <Alert type="info" message={info} onClose={() => setInfo('')} /> : null}

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Subscription</h1>
        {subscription ? (
          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <p>Current tier: <strong>{subscription.tier.displayName}</strong></p>
            <p>Status: <strong>{subscription.status}</strong></p>
            <p>
              Billing period: {new Date(subscription.currentPeriodStart).toLocaleDateString()} - {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
            </p>
            {subscription.status === 'cancelled' ? (
              <div className="flex items-center gap-3">
                <span>Cancelled - active until {new Date(subscription.currentPeriodEnd).toLocaleDateString()}</span>
                <Button size="sm" onClick={onReactivate}>Reactivate</Button>
              </div>
            ) : (
              <Button size="sm" variant="danger" onClick={onCancel}>Cancel Subscription</Button>
            )}
            {paymentStatus?.status === 'active' && Number(subscription.tier.price) > 0 ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ManageSubscriptionButton />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    await syncSubscription();
                    await loadData();
                  }}
                >
                  Sync Subscription
                </Button>
              </div>
            ) : null}
            {paymentStatus?.licenseKey ? (
              <div className="pt-2">
                <LicenseKeyDisplay licenseKey={paymentStatus.licenseKey} />
              </div>
            ) : null}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-600">Loading subscription details...</p>
        )}
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Usage Summary</h2>
        <div className="mt-3 space-y-2 text-sm text-slate-700">
          <p>Current token balance: <strong>{usage?.tokenBalance === -1 ? 'Unlimited' : (usage?.tokenBalance ?? 0).toLocaleString()}</strong></p>
          <p>Monthly allocation: <strong>{subscription?.tier?.tokenAllocation === -1 ? 'Unlimited' : (subscription?.tier?.tokenAllocation ?? 0).toLocaleString()}</strong></p>
          <p>Videos generated this period: {usage?.videosGenerated ?? 0}</p>
          <div className="h-2 rounded-full bg-slate-200">
            <div
              className="h-2 rounded-full bg-blue-600"
              style={{ width: `${Math.min(100, usage?.tokenAllocation > 0 ? ((usage?.tokenAllocation - Math.max(usage?.tokenBalance ?? 0, 0)) / usage.tokenAllocation) * 100 : 0)}%` }}
            />
          </div>
          <p>Days remaining: {usage ? Math.max(0, Math.ceil((new Date(usage.billingPeriodEnd).getTime() - Date.now()) / (1000 * 60 * 60 * 24))) : '-'}</p>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-slate-900">Change Plan</h2>
        <PricingGrid
          tiers={tiers}
          isAuthenticated
          isAuthLoading={false}
          currentTierName={currentTier?.name || subscription?.tier?.name}
          loadingTierId={loadingTierId}
          onSelectTier={onSelectTier}
          onCheckoutSuccess={async () => {
            console.log('✅ Payment successful! Refreshing user data and redirecting...');
            
            // Refresh user data to get updated subscription
            await refreshUser();
            
            // Reload subscription data
            await loadData();
            
            // Redirect to success page
            router.push('/payment-success');
          }}
          onCheckoutError={(message: string) => setError(message)}
        />
      </section>

      <ConfirmModal
        isOpen={modal.open}
        title={modal.title}
        message={modal.message}
        confirmText={modal.confirmText}
        confirmVariant={modal.confirmVariant}
        onClose={() => setModal((m) => ({ ...m, open: false }))}
        onConfirm={confirmAction}
      />
    </main>
  );
}
