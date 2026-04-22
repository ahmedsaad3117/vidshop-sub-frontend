'use client';

import { Button } from '@/components/ui/Button';

export function ManageSubscriptionButton() {
  return (
    <Button
      variant="outline"
      onClick={() => window.open('https://users.freemius.com', '_blank', 'noopener,noreferrer')}
    >
      Manage Billing
    </Button>
  );
}
