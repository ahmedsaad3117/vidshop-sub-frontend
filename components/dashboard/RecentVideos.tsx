import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import type { VideoGeneration } from '@/lib/types';

function statusVariant(status: VideoGeneration['status']) {
  if (status === 'completed') return 'success';
  if (status === 'processing') return 'warning';
  if (status === 'failed') return 'danger';
  return 'info';
}

export function RecentVideos({ videos }: { videos: VideoGeneration[] }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Recent Videos</h2>
        <Link href="/videos" className="text-sm text-blue-600">View All</Link>
      </div>
      <div className="space-y-3">
        {videos.length === 0 ? (
          <p className="text-sm text-slate-500">No videos yet.</p>
        ) : (
          videos.map((video) => (
            <Link key={video.id} href={`/videos/${video.id}`} className="block rounded-md border border-slate-100 p-3 hover:bg-slate-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">{video.productTitle}</p>
                  <p className="text-xs text-slate-500">{new Date(video.createdAt).toLocaleString()}</p>
                </div>
                <Badge variant={statusVariant(video.status)}>{video.status}</Badge>
              </div>
            </Link>
          ))
        )}
      </div>
    </Card>
  );
}
