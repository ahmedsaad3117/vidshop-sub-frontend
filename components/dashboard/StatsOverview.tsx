import { Card } from '@/components/ui/Card';
import type { UsageStats } from '@/lib/types';
import { UsageProgressBar } from './UsageProgressBar';

export function StatsOverview({ stats }: { stats: UsageStats }) {
  const totalVideos = stats.history?.totalVideosAllTime ?? 0;
  const totalTexts = stats.history?.totalTextsAllTime ?? 0;
  const success = stats.history?.totalSuccessful ?? 0;
  const successRate = totalVideos > 0 ? Math.round((success / totalVideos) * 100) : 0;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Card>
        <p className="text-sm text-slate-500">Token Balance</p>
        <p className="mt-1 text-2xl font-semibold text-slate-900">
          {stats.currentPeriod.tokenBalance === -1 ? '∞' : stats.currentPeriod.tokenBalance}
        </p>
        <div className="mt-3">
          <UsageProgressBar used={stats.currentPeriod.tokensUsed} limit={stats.currentPeriod.tokenAllocation} />
        </div>
      </Card>
      
      <Card>
        <p className="text-sm text-slate-500">Tokens Used This Period</p>
        <p className="mt-1 text-2xl font-semibold text-slate-900">
          {stats.currentPeriod.tokensUsed} / {stats.currentPeriod.tokenAllocation === -1 ? '∞' : stats.currentPeriod.tokenAllocation}
        </p>
        <div className="mt-3">
          <UsageProgressBar used={stats.currentPeriod.tokensUsed} limit={stats.currentPeriod.tokenAllocation} />
        </div>
      </Card>

      <Card>
        <p className="text-sm text-slate-500">Days Remaining</p>
        <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.currentPeriod.daysRemaining} days</p>
      </Card>
      
      <Card>
        <p className="text-sm text-slate-500">Total Generated</p>
        <p className="mt-1 text-lg font-semibold text-slate-900">
          {totalVideos} videos • {totalTexts} texts
        </p>
        <p className="mt-1 text-sm text-slate-600">Success rate: {successRate}%</p>
      </Card>
    </div>
  );
}
