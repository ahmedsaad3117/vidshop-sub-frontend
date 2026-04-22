'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/generate', label: 'Generate Video' },
  { href: '/videos', label: 'My Videos' },
  { href: '/dashboard/templates', label: 'Templates' },
  { href: '/subscription', label: 'Subscription' },
];

export function Sidebar() {
  const pathname = usePathname();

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
        <div className="h-2 rounded-full bg-slate-200">
          <div className="h-2 w-1/3 rounded-full bg-blue-600" />
        </div>
        <p className="mt-2 text-xs text-slate-500">Loading usage...</p>
      </div>
    </aside>
  );
}
