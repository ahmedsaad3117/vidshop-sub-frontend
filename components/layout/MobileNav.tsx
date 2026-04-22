'use client';

import { useState } from 'react';
import Link from 'next/link';

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="rounded border border-slate-600 px-2 py-1 text-sm"
        onClick={() => setOpen((v) => !v)}
      >
        Menu
      </button>
      {open ? (
        <div className="mt-2 space-y-2 rounded bg-slate-800 p-3 text-sm">
          <Link href="/pricing" className="block">Pricing</Link>
          <Link href="/templates" className="block">Templates</Link>
          <Link href="/dashboard" className="block">Dashboard</Link>
        </div>
      ) : null}
    </div>
  );
}
