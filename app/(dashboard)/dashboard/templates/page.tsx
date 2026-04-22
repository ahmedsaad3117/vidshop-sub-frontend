'use client';

import { TemplateGallery } from '@/components/templates/TemplateGallery';
import { getUsageStats } from '@/lib/usage';
import { useEffect, useState } from 'react';

export default function DashboardTemplatesPage() {
  const [tierName, setTierName] = useState<string>('free');

  useEffect(() => {
    getUsageStats().then((stats) => setTierName(stats.subscription?.tierName || 'free')).catch(() => {});
  }, []);

  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Templates</h1>
      <TemplateGallery isAuthenticated userTier={tierName} />
    </main>
  );
}
