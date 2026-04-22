import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function QuickActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href="/generate"><Button>Generate New Video</Button></Link>
      <Link href="/templates"><Button variant="outline">Browse Templates</Button></Link>
      <Link href="/videos"><Button variant="secondary">View History</Button></Link>
    </div>
  );
}
