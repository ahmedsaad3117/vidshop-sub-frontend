'use client';

import { useCallback } from 'react';
import { Checkout } from '@freemius/checkout';

/**
 * Freemius checkout success response structure (extracted from @freemius/checkout)
 */
export interface FreemiusCheckoutResponse {
  user: {
    id: string;
    email: string;
    first?: string;
    last?: string;
    public_key?: string;
  };
  purchase?: {
    id: string;
    plan_id: string;
    pricing_id: string;
    plugin_id: string;
    user_id: string;
    license_id: string;        // Freemius returns license_id (not nested object)
    subscription_id?: string;  // Present for recurring subscriptions
    billing_cycle?: number;    // 1 = monthly, 12 = annual, 0 = lifetime
    amount_per_cycle?: number;
    currency?: string;
    gateway?: string;
    external_id?: string;
    next_payment?: string;
    created?: string;
    license?: {                // Sometimes present as nested object
      id: string;
      key: string;
    };
  };
  license?: {
    id: string;
    key: string;
  };
  trial?: {
    id: string;
    license_id?: string;
    trial_ends_at?: string;
  };
}

/**
 * Freemius Checkout Hook using official @freemius/checkout package
 * 
 * IMPORTANT: Use `purchaseCompleted` callback for reliable payment handling!
 * - `purchaseCompleted`: Fires IMMEDIATELY after payment succeeds (RECOMMENDED)
 * - `success`: Only fires after user clicks "Got It" button (user may close browser first)
 * 
 * Usage:
 * ```ts
 * const { openCheckout } = useFreemiusCheckout();
 * 
 * openCheckout({
 *   plugin_id: '27709',
 *   public_key: 'pk_xxx',
 *   plan_id: '45790',
 *   pricing_id: '12345', // Must be UNIQUE per plan!
 *   email: 'user@example.com',
 *   sandbox: { ... }, // Optional sandbox params from backend
 *   
 *   // RECOMMENDED: Handle payment immediately
 *   purchaseCompleted: (data) => {
 *     const licenseKey = data.purchase.license.key;
 *     verifyLicense(licenseKey);
 *   },
 *   
 *   // OPTIONAL: Called after user clicks "Got It"
 *   success: (data) => console.log('User confirmed purchase'),
 * });
 * ```
 */
export function useFreemiusCheckout() {
  const openCheckout = useCallback((config: {
    plugin_id: string;
    public_key: string;
    plan_id: string;
    pricing_id?: string;
    email?: string;
    name?: string;
    sandbox?: any; // Sandbox parameters from backend
    purchaseCompleted?: (data: FreemiusCheckoutResponse | null) => void;
    success?: (data: FreemiusCheckoutResponse | null) => void;
    cancel?: () => void;
    error?: (error: any) => void;
  }) => {
    try {
      console.log('🔧 Initializing Freemius Checkout with config:', {
        plugin_id: config.plugin_id,
        plan_id: config.plan_id,
        pricing_id: config.pricing_id,
        email: config.email,
        name: config.name,
        hasSandbox: !!config.sandbox,
      });

      // Build checkout configuration object
      const checkoutConfig: any = {
        plugin_id: config.plugin_id,
        public_key: config.public_key,
        plan_id: config.plan_id,
      };

      // Add optional parameters (only if they have values)
      if (config.pricing_id) {
        checkoutConfig.pricing_id = config.pricing_id;
      }
      if (config.email) {
        checkoutConfig.email = config.email;
        console.log('✅ Email will be pre-filled:', config.email);
      }
      if (config.name) {
        checkoutConfig.name = config.name;
        console.log('✅ Name will be pre-filled:', config.name);
      }

      // Add callbacks
      if (config.purchaseCompleted) {
        checkoutConfig.purchaseCompleted = config.purchaseCompleted as any;
      }
      if (config.success) {
        checkoutConfig.success = config.success as any;
      }
      if (config.cancel) {
        checkoutConfig.cancel = config.cancel;
      }
      
      // IMPORTANT: sandbox must be in constructor, not in open() method
      if (config.sandbox) {
        checkoutConfig.sandbox = config.sandbox;
        console.log('🧪 Sandbox mode enabled in constructor');
      }

      console.log('🚀 Creating Checkout instance with final config:', checkoutConfig);
      
      // Initialize Freemius Checkout with official NPM package
      const checkout = new Checkout(checkoutConfig);

      // Open the checkout popup
      console.log('🎬 Opening checkout popup...');
      checkout.open();
    } catch (error) {
      console.error('❌ Failed to open Freemius checkout:', error);
      config.error?.(error);
    }
  }, []);

  return { openCheckout };
}
