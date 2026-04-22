import api from './api';
import type { Subscription, SubscriptionTier } from './types';

export async function getTiers(): Promise<SubscriptionTier[]> {
  const response = await api.get<any>('/tiers');
  // Handle both wrapped and unwrapped response formats
  const data = response.data?.success ? response.data.data : response.data;
  return Array.isArray(data) ? data : [];
}

export async function getMySubscription(): Promise<{ subscription: Subscription; usage: any }> {
  const response = await api.get<any>('/subscriptions/me');
  return response.data?.success ? response.data.data : response.data;
}

export async function changeTier(tierId: string): Promise<Subscription> {
  const response = await api.post<any>('/subscriptions/change', { tierId });
  return response.data?.success ? response.data.data : response.data;
}

export async function cancelSubscription(): Promise<Subscription> {
  const response = await api.post<any>('/subscriptions/cancel');
  return response.data?.success ? response.data.data : response.data;
}

export async function reactivateSubscription(): Promise<Subscription> {
  const response = await api.post<any>('/subscriptions/reactivate');
  return response.data?.success ? response.data.data : response.data;
}
