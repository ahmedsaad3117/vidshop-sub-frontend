import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import type { VideoGeneration } from '@/lib/types';
import { timeAgo } from '@/lib/utils';
import { VideoStatusBadge } from './VideoStatusBadge';

export function VideoHistoryCard({ video }: { video: VideoGeneration }) {
  return (
    <Link href={`/videos/${video.id}`}>
      <Card className="h-full transition hover:-translate-y-1 hover:shadow-md">
        <div className="mb-3 aspect-video overflow-hidden rounded-lg bg-slate-100">
          {video.status === 'completed' && video.videoUrl ? (
            <video className="h-full w-full object-cover" preload="metadata">
              <source src={video.videoUrl} />
            </video>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-500">
              {video.status === 'processing' ? 'Processing...' : video.status === 'failed' ? 'Failed' : 'Pending'}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-3">
          <h3 className="truncate font-semibold text-slate-900">{video.productTitle}</h3>
          <VideoStatusBadge status={video.status} />
        </div>
        <p className="mt-1 text-xs text-slate-500">{video.customPrompt ? 'Custom Prompt' : 'Template Prompt'}</p>
        <p className="mt-2 text-xs text-slate-500">Generated {timeAgo(video.createdAt)}</p>
      </Card>
    </Link>
  );
}
