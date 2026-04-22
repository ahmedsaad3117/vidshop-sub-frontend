import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function EmptyVideoState() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
      <p className="text-lg font-semibold text-slate-900">No videos yet</p>
      <p className="mt-2 text-sm text-slate-600">Create your first AI product video in seconds</p>
      <div className="mt-4">
        <Link href="/generate"><Button>Generate Your First Video</Button></Link>
      </div>
    </div>
  );
}
