import { Badge } from '@/components/ui/Badge';

export function CurrentPlanBadge({ isCurrent }: { isCurrent: boolean }) {
  if (!isCurrent) {
    return null;
  }
  return <Badge variant="info">Current Plan</Badge>;
}
