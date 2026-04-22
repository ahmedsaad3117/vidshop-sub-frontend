'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useFreemiusCheckout, type FreemiusCheckoutResponse } from '@/hooks/useFreemiusCheckout';
import { getCheckoutConfig, activatePurchase, getSandboxParams } from '@/lib/payments';

export function FreemiusCheckoutButton({
  tierId,
  onSuccess,
  onError,
  disabled,
}: {
  tierId: string;
  onSuccess?: () => Promise<void> | void;
  onError?: (message: string) => void;
  disabled?: boolean;
}) {
  const { openCheckout } = useFreemiusCheckout();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    try {
      console.log('🚀 Starting checkout process for tier:', tierId);
      setLoading(true);
      
      // Get checkout configuration from backend
      console.log('📡 Fetching checkout configuration from backend...');
      const config = await getCheckoutConfig(tierId);
      console.log('✅ Checkout config received:', {
        pluginId: config.pluginId,
        planId: config.planId,
        pricingId: config.pricingId,
        userEmail: config.userEmail,
        userName: config.userName,
        hasUserEmail: !!config.userEmail,
        hasUserName: !!config.userName,
      });

      // Log exactly what will be passed to Freemius
      console.log('📋 Data that will be sent to Freemius:', {
        email: config.userEmail,
        name: config.userName,
        emailLength: config.userEmail?.length || 0,
        nameLength: config.userName?.length || 0,
      });

      // Validate that we have real Freemius IDs
      if (config.pluginId.includes('your_') || config.pricingId?.includes('your_')) {
        console.error('❌ Freemius not configured properly');
        throw new Error('Freemius is not properly configured. Please contact support.');
      }

      // Fetch sandbox parameters from backend (for testing)
      // IMPORTANT: This will be null in production
      console.log('🔍 Checking for sandbox mode...');
      const sandboxParams = await getSandboxParams();
      
      if (sandboxParams) {
        console.log('🧪 Sandbox mode ENABLED - using test environment');
        console.log('🧪 Sandbox params:', sandboxParams);
      } else {
        console.log('💳 Production mode ENABLED - real payments will be processed');
      }

      // Open Freemius checkout popup using official SDK
      console.log('🎬 Opening Freemius checkout popup...');
      openCheckout({
        plugin_id: config.pluginId,
        public_key: config.publicKey,
        plan_id: config.planId,
        pricing_id: config.pricingId,
        email: config.userEmail,
        name: config.userName,
        sandbox: sandboxParams, // Pass sandbox params (null in production)
        
        // IMPORTANT: purchaseCompleted fires IMMEDIATELY after payment succeeds
        // This is MORE RELIABLE than 'success' (which requires user to click "Got It")
        purchaseCompleted: async (data: FreemiusCheckoutResponse | null) => {
          console.log('═══════════════════════════════════════════════════');
          console.log('🎉 PAYMENT COMPLETED! Processing license activation...');
          console.log('═══════════════════════════════════════════════════');
          
          // Log full response data for debugging
          console.log('📦 Full checkout response:', JSON.stringify(data, null, 2));
          
          // Log user information
          if (data?.user) {
            console.log('👤 User Info:', {
              id: data.user.id,
              email: data.user.email,
            });
          }
          
          // Log purchase information
          if (data?.purchase) {
            console.log('🛒 Purchase Details:', {
              id: data.purchase.id,
              plan_id: data.purchase.plan_id,
              pricing_id: data.purchase.pricing_id,
              subscription_id: data.purchase.subscription_id,
              billing_cycle: data.purchase.billing_cycle,
            });
          }
          
          // Log trial information (if applicable)
          if (data?.trial) {
            console.log('🆓 Trial Info:', {
              id: data.trial.id,
              trial_ends_at: data.trial.trial_ends_at,
            });
          }
          
          // Extract purchase info from Freemius response
          // NOTE: Freemius purchaseCompleted returns license_id (string), NOT license.key object
          const purchaseId = data?.purchase?.id;
          const licenseId = data?.purchase?.license_id || data?.purchase?.license?.id;
          const planId = data?.purchase?.plan_id;
          const pricingId = data?.purchase?.pricing_id;
          const freemiusUserId = data?.purchase?.user_id || data?.user?.id;
          const licenseKey = data?.purchase?.license?.key || data?.license?.key; // May or may not exist
          
          console.log('🔑 Purchase Data Extraction:', {
            purchaseId,
            licenseId,
            planId,
            pricingId,
            freemiusUserId,
            hasLicenseKey: !!licenseKey,
          });
          
          if (!licenseId && !licenseKey) {
            console.error('❌ ERROR: No license_id or license key in response');
            console.error('❌ Response structure:', data);
            onError?.('Checkout completed but no license info received. Please contact support.');
            setLoading(false);
            return;
          }

          try {
            // Send purchase data to backend to activate subscription
            console.log('───────────────────────────────────────────────────');
            console.log('🔐 Step 1: Activating subscription via backend...');
            console.log('🔐 License ID:', licenseId);
            console.log('🔐 Plan ID:', planId);
            console.log('───────────────────────────────────────────────────');
            
            await activatePurchase({
              licenseId: licenseId!,
              planId: planId!,
              pricingId: pricingId!,
              purchaseId: purchaseId!,
              freemiusUserId: freemiusUserId!,
              licenseKey: licenseKey || undefined,
            });
            
            console.log('✅ Step 2: Subscription activated successfully!');
            console.log('───────────────────────────────────────────────────');
            
            // Call success handler (e.g., redirect to success page)
            console.log('🎯 Step 3: Calling success handler (refresh user and redirect)...');
            await onSuccess?.();
            console.log('✅ Success handler completed');
            console.log('═══════════════════════════════════════════════════');
            
            // IMPORTANT: Reset loading state to allow navigation
            setLoading(false);
          } catch (error: any) {
            console.error('═══════════════════════════════════════════════════');
            console.error('❌ LICENSE VERIFICATION FAILED');
            console.error('═══════════════════════════════════════════════════');
            console.error('❌ Error details:', error);
            console.error('❌ Error message:', error?.message);
            console.error('❌ Error response:', error?.response?.data);
            console.error('═══════════════════════════════════════════════════');
            onError?.('Checkout completed but license verification failed. Please contact support.');
            setLoading(false);
          }
        },
        
        // Optional: success callback fires after user clicks "Got It" button
        // We already handled everything in purchaseCompleted, so just log here
        success: async (data: FreemiusCheckoutResponse | null) => {
          console.log('─────────────────────────────────────────────────');
          console.log('✅ SUCCESS CALLBACK: User confirmed purchase');
          console.log('✅ User clicked "Got It" button in confirmation dialog');
          console.log('✅ All processing already completed in purchaseCompleted');
          console.log('─────────────────────────────────────────────────');
          // Nothing more to do - already handled in purchaseCompleted
        },
        cancel: () => {
          console.log('─────────────────────────────────────────────────');
          console.log('❌ CANCEL CALLBACK: Checkout cancelled by user');
          console.log('❌ User closed the checkout popup');
          console.log('❌ No payment was processed');
          console.log('─────────────────────────────────────────────────');
          setLoading(false);
        },
        error: (error: any) => {
          console.error('═══════════════════════════════════════════════════');
          console.error('❌ ERROR CALLBACK: Checkout error occurred');
          console.error('═══════════════════════════════════════════════════');
          console.error('❌ Error object:', error);
          console.error('❌ Error message:', error?.message);
          console.error('❌ Error code:', error?.code);
          console.error('═══════════════════════════════════════════════════');
          onError?.(error?.message || 'Checkout failed');
          setLoading(false);
        },
      });
    } catch (e: any) {
      console.error('═══════════════════════════════════════════════════');
      console.error('❌ CHECKOUT INITIALIZATION FAILED');
      console.error('═══════════════════════════════════════════════════');
      console.error('❌ Failed to open checkout popup');
      console.error('❌ Error:', e);
      console.error('❌ Error message:', e?.message);
      console.error('❌ Error response:', e?.response?.data);
      console.error('═══════════════════════════════════════════════════');
      onError?.(e?.response?.data?.message || e?.message || 'Unable to open checkout');
      setLoading(false);
    }
  }

  return (
    <Button 
      className="mt-6 w-full" 
      onClick={handleClick} 
      isLoading={loading} 
      disabled={disabled || loading}
    >
      Subscribe
    </Button>
  );
}
