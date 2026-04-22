'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { RecentVideos } from '@/components/dashboard/RecentVideos';
import { useAuth } from '@/hooks/useAuth';
import { getUsageStats } from '@/lib/usage';
import { getMyVideos } from '@/lib/videos';
import type { UsageStats, VideoGeneration } from '@/lib/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<UsageStats | null>(null);
  const [videos, setVideos] = useState<VideoGeneration[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const [statsData, videosData] = await Promise.all([
          getUsageStats(),
          getMyVideos({ page: 1, limit: 5 }),
        ]);
        setStats(statsData);
        setVideos(videosData.data);
      } catch {
        setError('Failed to load dashboard data');
      }
    }
    load();
  }, []);

  const name = user?.firstName || user?.email || 'there';

  return (
    <main className="space-y-6">
      {error ? <Alert type="error" message={error} onClose={() => setError('')} /> : null}

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Welcome back, {name}!</h1>
            <p className="mt-1 text-sm text-slate-600">Here is your latest video performance overview.</p>
          </div>
          {stats?.subscription ? <Badge variant="info">{stats.subscription.tierDisplayName}</Badge> : null}
        </div>
      </section>

      {stats ? <StatsOverview stats={stats} /> : <p className="text-sm text-slate-500">Loading stats...</p>}

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">Quick Actions</h2>
        <QuickActions />
      </section>

      <RecentVideos videos={videos} />
    </main>
  );
}
