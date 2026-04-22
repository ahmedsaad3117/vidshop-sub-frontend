'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Alert } from '@/components/ui/Alert';
import { VideoDetailView } from '@/components/video/VideoDetailView';
import { getVideoById } from '@/lib/videos';
import type { VideoGeneration } from '@/lib/types';

export default function VideoDetailPage() {
  const params = useParams<{ id: string }>();
  const [video, setVideo] = useState<VideoGeneration | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!params?.id) return;
    getVideoById(params.id)
      .then(setVideo)
      .catch(() => setError('Video not found or inaccessible'));
  }, [params?.id]);

  if (error) {
    return (
      <main className="space-y-4">
        <Alert type="error" message={error} />
        <Link href="/videos" className="text-blue-600">Back to All Videos</Link>
      </main>
    );
  }

  if (!video) {
    return <p className="text-sm text-slate-500">Loading video details...</p>;
  }

  return (
    <main className="space-y-4">
      <p className="text-sm text-slate-500">Dashboard &gt; My Videos &gt; {video.productTitle}</p>
      <VideoDetailView video={video} />
    </main>
  );
}
