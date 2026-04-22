'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { TemplateGallery } from '@/components/templates/TemplateGallery';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { getUsageStats } from '@/lib/usage';

export default function TemplatesPublicPage() {
  const { isAuthenticated } = useAuth();
  const [tierName, setTierName] = useState<string>('free');

  useEffect(() => {
    if (!isAuthenticated) return;
    getUsageStats().then((stats) => setTierName(stats.subscription?.tierName || 'free')).catch(() => {});
  }, [isAuthenticated]);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <section className="text-center">
        <h1 className="text-3xl font-bold text-slate-900">Video Templates & Examples</h1>
        <p className="mt-2 text-slate-600">
          Browse our curated collection of AI video styles for your e-commerce products
        </p>
        <div className="mt-4">
          <Link href={isAuthenticated ? '/generate' : '/signup'}><Button>Start Creating</Button></Link>
        </div>
      </section>
      <TemplateGallery isAuthenticated={isAuthenticated} userTier={tierName} />
    </main>
  );
}
