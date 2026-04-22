'use client';

const statuses = ['all', 'completed', 'processing', 'failed', 'pending'] as const;

export function VideoFilters({
  status,
  sort,
  onStatusChange,
  onSortChange,
  search,
  onSearchChange,
}: {
  status: string;
  sort: 'newest' | 'oldest';
  onStatusChange: (v: string) => void;
  onSortChange: (v: 'newest' | 'oldest') => void;
  search: string;
  onSearchChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap gap-2">
        {statuses.map((value) => (
          <button
            key={value}
            className={`rounded-full px-3 py-1 text-sm ${status === value ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}
            onClick={() => onStatusChange(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          placeholder="Search title"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as 'newest' | 'oldest')}
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>
    </div>
  );
}
