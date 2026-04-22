export function UsageProgressBar({ used, limit }: { used: number; limit: number }) {
  if (limit === -1) {
    return (
      <div className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-700">
        Unlimited plan active.
      </div>
    );
  }

  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const color = pct < 50 ? 'bg-emerald-500' : pct < 80 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div>
      <p className="mb-2 text-sm text-slate-600">{used} of {limit} videos used this month</p>
      <div className="h-2 rounded-full bg-slate-200">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
