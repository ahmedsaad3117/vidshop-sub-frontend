'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getUsageStats } from '@/lib/usage';
import type { UsageStats } from '@/lib/types';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/generate', label: 'Generate Video' },
  { href: '/videos', label: 'My Videos' },
  { href: '/dashboard/templates', label: 'Templates' },
  { href: '/subscription', label: 'Subscription' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [stats, setStats] = useState<UsageStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadUsage() {
      try {
        const nextStats = await getUsageStats();
        if (isMounted) {
          setStats(nextStats);
        }
      } catch {
        if (isMounted) {
          setStats(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadUsage();

    return () => {
      isMounted = false;
    };
  }, []);

  const tokenBalance = stats?.currentPeriod.tokenBalance;
  const tokenAllocation = stats?.currentPeriod.tokenAllocation;
  const tokensUsed = stats?.currentPeriod.tokensUsed;
  const progress =
    tokenAllocation && tokenAllocation > 0
      ? Math.min(100, Math.round(((tokensUsed ?? 0) / tokenAllocation) * 100))
      : 0;

  return (
    <aside className="w-full border-r border-slate-200 bg-white p-4 md:w-64">
      <div className="mb-4 text-sm font-semibold text-slate-700">Workspace</div>
      <div className="space-y-1">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-md px-3 py-2 text-sm ${pathname === item.href ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="mt-6 rounded-md bg-slate-50 p-3">
        <div className="mb-2 text-xs text-slate-600">Usage</div>
        {loading ? (
          <p className="text-xs text-slate-500">Loading usage...</p>
        ) : stats ? (
          <>
            {tokenAllocation === -1 || tokenBalance === -1 ? (
              <div className="rounded-md bg-emerald-50 p-2 text-xs text-emerald-700">
                Unlimited tokens available.
              </div>
            ) : (
              <>
                <div className="h-2 rounded-full bg-slate-200">
                  <div className="h-2 rounded-full bg-blue-600" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  {tokenBalance?.toLocaleString() ?? 0} tokens left
                </p>
                <p className="text-xs text-slate-500">
                  {tokensUsed?.toLocaleString() ?? 0} / {tokenAllocation?.toLocaleString() ?? 0} used this period
                </p>
              </>
            )}
          </>
        ) : (
          <p className="text-xs text-slate-500">Usage unavailable right now.</p>
        )}
      </div>
    </aside>
  );
}
