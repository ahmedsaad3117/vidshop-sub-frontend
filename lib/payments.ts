import api from './api';

export async function getCheckoutConfig(tierId: string) {
  const res = await api.get<any>(`/payments/checkout-config/${tierId}`);
  return res.data?.success ? res.data.data : res.data;
}

export async function verifyLicense(licenseKey: string) {
  const res = await api.post<any>('/payments/verify-license', { licenseKey });
  return res.data?.success ? res.data.data : res.data;
}

/**
 * Activate a subscription after Freemius checkout completes.
 * Sends the purchase data (license_id, plan_id, etc.) to backend
 * which verifies with Freemius API and activates the subscription.
 */
export async function activatePurchase(data: {
  licenseId: string;
  planId: string;
  pricingId: string;
  purchaseId: string;
  freemiusUserId: string;
  licenseKey?: string;
}) {
  const res = await api.post<any>('/payments/activate-purchase', data);
  return res.data?.success ? res.data.data : res.data;
}

export async function syncSubscription() {
  const res = await api.post<any>('/payments/sync');
  return res.data?.success ? res.data.data : res.data;
}

export async function getPaymentStatus() {
  const res = await api.get<any>('/payments/status');
  return res.data?.success ? res.data.data : res.data;
}

/**
 * Get Freemius sandbox parameters for testing checkout
 * IMPORTANT: Only use in development/sandbox mode
 */
export async function getSandboxParams(): Promise<any> {
  try {
    const res = await api.get<any>('/payments/sandbox-params');
    return res.data?.success ? res.data.data : res.data;
  } catch (error) {
    console.warn('Failed to get sandbox params, checkout will use production mode:', error);
    return null;
  }
}
