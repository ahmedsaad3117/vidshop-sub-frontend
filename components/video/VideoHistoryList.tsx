'use client';

import type { VideoGeneration } from '@/lib/types';
import { VideoHistoryCard } from './VideoHistoryCard';

export function VideoHistoryList({
  videos,
  view,
}: {
  videos: VideoGeneration[];
  view: 'grid' | 'list';
}) {
  if (view === 'list') {
    return (
      <div className="space-y-2">
        {videos.map((video) => (
          <VideoHistoryCard key={video.id} video={video} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {videos.map((video) => (
        <VideoHistoryCard key={video.id} video={video} />
      ))}
    </div>
  );
}
