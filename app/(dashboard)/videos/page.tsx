'use client';

import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { EmptyVideoState } from '@/components/video/EmptyVideoState';
import { PaginationControls } from '@/components/video/PaginationControls';
import { VideoFilters } from '@/components/video/VideoFilters';
import { VideoHistoryList } from '@/components/video/VideoHistoryList';
import { getMyVideos } from '@/lib/videos';
import type { VideoGeneration } from '@/lib/types';
import { useEffect } from 'react';

export default function VideosPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get('page') || '1');
  const status = searchParams.get('status') || 'all';
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [videos, setVideos] = useState<VideoGeneration[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setError('');
        const data = await getMyVideos({
          page,
          limit: 10,
          status: status === 'all' ? undefined : status,
        });
        setVideos(data.data);
        setTotal(data.total);
      } catch {
        setError('Failed to load videos');
      }
    }
    load();
  }, [page, status]);

  const filtered = useMemo(() => {
    let list = videos.filter((video) =>
      video.productTitle.toLowerCase().includes(search.toLowerCase()),
    );
    if (sort === 'oldest') {
      list = [...list].reverse();
    }
    return list;
  }, [videos, search, sort]);

  function updateQuery(next: { page?: number; status?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    if (next.page) params.set('page', String(next.page));
    if (next.status) params.set('status', next.status);
    router.push(`/videos?${params.toString()}`);
  }

  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-900">My Videos</h1>
        <div className="flex gap-2">
          <Button variant={view === 'grid' ? 'primary' : 'outline'} onClick={() => setView('grid')}>Grid</Button>
          <Button variant={view === 'list' ? 'primary' : 'outline'} onClick={() => setView('list')}>List</Button>
        </div>
      </div>

      {error ? <Alert type="error" message={error} /> : null}

      <VideoFilters
        status={status}
        sort={sort}
        onStatusChange={(v) => updateQuery({ status: v, page: 1 })}
        onSortChange={setSort}
        search={search}
        onSearchChange={setSearch}
      />

      {filtered.length === 0 ? <EmptyVideoState /> : <VideoHistoryList videos={filtered} view={view} />}

      <PaginationControls page={page} total={total} limit={10} onPageChange={(nextPage) => updateQuery({ page: nextPage })} />
    </main>
  );
}
