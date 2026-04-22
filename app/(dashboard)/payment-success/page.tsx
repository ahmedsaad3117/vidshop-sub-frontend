'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, ArrowRight, CreditCard, Package } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/hooks/useAuth';
import { getMySubscription } from '@/lib/subscriptions';
import type { Subscription, User } from '@/lib/types';

export default function PaymentSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, refreshUser } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    // Prevent double-loading in React.StrictMode or re-renders
    if (hasLoadedRef.current) return;
    hasLoadedRef.current = true;

    async function loadSubscription() {
      try {
        // Refresh user data to get updated subscription info
        await refreshUser();
        
        // Get full subscription details
        const subData = await getMySubscription();
        setSubscription(subData?.subscription || null);
      } catch (error) {
        console.error('Failed to load subscription:', error);
      } finally {
        setLoading(false);
      }
    }

    loadSubscription();
  }, []); // Empty dependency array - only run once on mount

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="text-slate-600">Loading your subscription details...</p>
        </div>
      </div>
    );
  }

  const tierName = subscription?.tier?.name || 'Unknown';
  const tierPrice = subscription?.tier?.price ? `$${subscription.tier.price}/month` : 'Free';
  const videosPerMonth = subscription?.tier?.videosPerMonth || 0;
  const textsPerMonth = subscription?.tier?.textsPerMonth || 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Card className="overflow-hidden">
        {/* Success Header */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-8 text-center text-white">
          <div className="mb-4 flex justify-center">
            <CheckCircle className="h-20 w-20" />
          </div>
          <h1 className="mb-2 text-3xl font-bold">Payment Successful! 🎉</h1>
          <p className="text-green-50">
            Your subscription has been activated successfully
          </p>
        </div>

        {/* Subscription Details */}
        <div className="p-8">
          <div className="mb-6 rounded-lg bg-slate-50 p-6">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">
              Your New Plan
            </h2>
            
            <div className="space-y-4">
              {/* Plan Name & Price */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-slate-700">Plan</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-900 capitalize">
                    {tierName}
                  </div>
                  <div className="text-sm text-slate-600">{tierPrice}</div>
                </div>
              </div>

              {/* Quotas */}
              <div className="border-t border-slate-200 pt-4">
                <div className="flex items-center gap-3 mb-2">
                  <Package className="h-5 w-5 text-blue-600" />
                  <span className="font-medium text-slate-700">Monthly Quotas</span>
                </div>
                <div className="ml-8 space-y-1 text-sm text-slate-600">
                  <div className="flex justify-between">
                    <span>Videos:</span>
                    <span className="font-medium text-slate-900">
                      {videosPerMonth === -1 ? 'Unlimited' : videosPerMonth}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Text Generations:</span>
                    <span className="font-medium text-slate-900">
                      {textsPerMonth === -1 ? 'Unlimited' : textsPerMonth}
                    </span>
                  </div>
                </div>
              </div>

              {/* Features */}
              {subscription?.tier && (
                <div className="border-t border-slate-200 pt-4">
                  <div className="space-y-2 text-sm">
                    {subscription.tier.hasAllTemplates && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Access to all templates
                      </div>
                    )}
                    {subscription.tier.hasCustomPrompts && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Custom AI prompts
                      </div>
                    )}
                    {subscription.tier.hasPriorityProcessing && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Priority processing
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* What's Next */}
          <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-6">
            <h3 className="mb-3 text-lg font-semibold text-blue-900">
              What's Next?
            </h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>Check your email for the receipt and license key</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>Your subscription is active and ready to use immediately</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>Start generating professional AI videos for your products</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              className="flex-1"
              onClick={() => router.push('/dashboard')}
            >
              Go to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => router.push('/generate')}
            >
              Generate Your First Video
            </Button>
          </div>

          {/* Support Link */}
          <div className="mt-6 text-center text-sm text-slate-600">
            Need help?{' '}
            <a
              href="mailto:support@vidshop.com"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              Contact Support
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
}
