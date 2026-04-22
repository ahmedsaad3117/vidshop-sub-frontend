import type { ReactNode } from 'react';

type Variant = 'success' | 'warning' | 'danger' | 'info';

const classes: Record<Variant, string> = {
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-blue-100 text-blue-700',
};

export function Badge({ variant = 'info', children }: { variant?: Variant; children: ReactNode }) {
  return <span className={`rounded-full px-2 py-1 text-xs font-medium ${classes[variant]}`}>{children}</span>;
}
