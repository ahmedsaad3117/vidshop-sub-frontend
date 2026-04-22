'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';

export function LicenseKeyDisplay({ licenseKey }: { licenseKey: string }) {
  const [show, setShow] = useState(false);

  const masked = useMemo(() => {
    const last4 = licenseKey.slice(-4);
    return `••••••••-${last4}`;
  }, [licenseKey]);

  async function copy() {
    await navigator.clipboard.writeText(licenseKey);
  }

  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
      <p className="text-xs font-medium text-slate-600">License Key</p>
      <p className="mt-1 break-all font-mono text-sm text-slate-900">{show ? licenseKey : masked}</p>
      <div className="mt-3 flex gap-2">
        <Button size="sm" variant="outline" onClick={() => setShow((v) => !v)}>{show ? 'Hide' : 'Show'}</Button>
        <Button size="sm" variant="outline" onClick={copy}>Copy</Button>
      </div>
    </div>
  );
}
