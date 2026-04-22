import api from './api';
import type { UsageStats } from './types';

export async function getUsageStats(): Promise<UsageStats> {
  const response = await api.get<any>('/usage/stats');
  return response.data?.success ? response.data.data : response.data;
}

export async function canGenerateVideo(): Promise<{ allowed: boolean; reason?: string }> {
  const response = await api.get<any>('/usage/can-generate-video');
  return response.data?.success ? response.data.data : response.data;
}

export async function canGenerateText(): Promise<{ allowed: boolean; reason?: string }> {
  const response = await api.get<any>('/usage/can-generate-text');
  return response.data?.success ? response.data.data : response.data;
}
