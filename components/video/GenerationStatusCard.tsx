import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { VideoGeneration } from '@/lib/types';

export function GenerationStatusCard({
  video,
  onGenerateAnother,
}: {
  video: VideoGeneration;
  onGenerateAnother: () => void;
}) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-900">Generation Result</h3>
      <p className="mt-2 text-sm text-slate-600">Status: {video.status}</p>
      {video.status === 'completed' && video.videoUrl ? (
        <div className="mt-3 space-y-2">
          <a href={video.videoUrl} target="_blank" className="text-blue-600 underline" rel="noreferrer">
            {video.videoUrl}
          </a>
          <div>
            <a href={video.videoUrl} target="_blank" rel="noreferrer">
              <Button>View Video</Button>
            </a>
          </div>
        </div>
      ) : null}
      {video.status === 'processing' ? <p className="mt-2 text-sm">Your video is being processed...</p> : null}
      {video.status === 'failed' ? <p className="mt-2 text-sm text-red-600">{video.errorMessage || 'Generation failed'}</p> : null}
      <div className="mt-4 flex gap-2">
        <Button variant="outline" onClick={onGenerateAnother}>Generate Another</Button>
        <Link href="/videos"><Button variant="secondary">View All Videos</Button></Link>
      </div>
    </Card>
  );
}
