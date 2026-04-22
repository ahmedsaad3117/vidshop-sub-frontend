import { Badge } from '@/components/ui/Badge';

export function TierBadge({ tier }: { tier: 'basic' | 'premium' }) {
  return tier === 'premium' ? <Badge variant="warning">Premium</Badge> : <Badge variant="success">Basic</Badge>;
}
