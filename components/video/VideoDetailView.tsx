'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { VideoGeneration } from '@/lib/types';
import { timeAgo } from '@/lib/utils';
import { VideoStatusBadge } from './VideoStatusBadge';

export function VideoDetailView({ video }: { video: VideoGeneration }) {
  const duration = useMemo(() => {
    if (!video.completedAt || !video.processingStartedAt) return null;
    const start = new Date(video.processingStartedAt).getTime();
    const end = new Date(video.completedAt).getTime();
    return Math.max(0, Math.floor((end - start) / 1000));
  }, [video]);

  const templateParam = video.templateId ? `templateId=${video.templateId}&` : '';
  const generateSimilarHref = `/generate?${templateParam}productTitle=${encodeURIComponent(video.productTitle)}&productDescription=${encodeURIComponent(video.productDescription)}&productImageUrl=${encodeURIComponent(video.productImageUrl)}`;
  const retryHref = `/generate?productTitle=${encodeURIComponent(video.productTitle)}&productDescription=${encodeURIComponent(video.productDescription)}&productImageUrl=${encodeURIComponent(video.productImageUrl)}`;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        {video.status === 'completed' && video.videoUrl ? (
          <video controls className="w-full rounded-lg">
            <source src={video.videoUrl} />
          </video>
        ) : null}
        {video.status === 'processing' ? <p>Your video is being processed...</p> : null}
        {video.status === 'pending' ? <p>Waiting to be processed...</p> : null}
        {video.status === 'failed' ? <p className="text-red-600">{video.errorMessage || 'Generation failed'}</p> : null}
      </Card>

      <Card>
        <h1 className="text-2xl font-semibold text-slate-900">{video.productTitle}</h1>
        <div className="mt-3"><VideoStatusBadge status={video.status} /></div>
        <div className="mt-4 space-y-2 text-sm text-slate-700">
          <p><strong>Description:</strong> {video.productDescription}</p>
          <p><strong>Template:</strong> {video.template?.name || (video.customPrompt ? 'Custom Prompt' : 'Template Prompt')}</p>
          <p><strong>Created:</strong> {new Date(video.createdAt).toLocaleString()} ({timeAgo(video.createdAt)})</p>
          <p><strong>Processing started:</strong> {video.processingStartedAt ? new Date(video.processingStartedAt).toLocaleString() : '-'}</p>
          <p><strong>Completed:</strong> {video.completedAt ? new Date(video.completedAt).toLocaleString() : '-'}</p>
          <p><strong>Duration:</strong> {duration ? `${duration}s` : '-'}</p>
          <details>
            <summary className="cursor-pointer font-medium">Prompt used</summary>
            <p className="mt-2 whitespace-pre-wrap rounded-md bg-slate-50 p-3">{video.promptUsed}</p>
          </details>
          {video.customPrompt ? (
            <details>
              <summary className="cursor-pointer font-medium">Custom prompt</summary>
              <p className="mt-2 whitespace-pre-wrap rounded-md bg-slate-50 p-3">{video.customPrompt}</p>
            </details>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {video.status === 'completed' && video.videoUrl ? (
            <>
              <a href={video.videoUrl} target="_blank" rel="noreferrer"><Button>Download Video</Button></a>
              <Button
                variant="outline"
                onClick={async () => {
                  await navigator.clipboard.writeText(video.videoUrl || '');
                }}
              >
                Copy Video URL
              </Button>
              <Link href={generateSimilarHref}><Button variant="secondary">Generate Similar</Button></Link>
            </>
          ) : null}
          {video.status === 'failed' ? <Link href={retryHref}><Button>Retry</Button></Link> : null}
          <Link href="/videos"><Button variant="outline">Back to All Videos</Button></Link>
        </div>
      </Card>
    </div>
  );
}
