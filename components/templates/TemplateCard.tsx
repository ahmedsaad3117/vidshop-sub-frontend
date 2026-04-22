'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import type { PromptTemplate } from '@/lib/types';
import { TierBadge } from './TierBadge';
import { VideoPreview } from './VideoPreview';

const categoryClass: Record<string, string> = {
  product_showcase: 'bg-blue-100 text-blue-700',
  lifestyle: 'bg-green-100 text-green-700',
  tutorial: 'bg-orange-100 text-orange-700',
  unboxing: 'bg-pink-100 text-pink-700',
  comparison: 'bg-purple-100 text-purple-700',
  testimonial: 'bg-teal-100 text-teal-700',
};

export function TemplateCard({
  template,
  locked,
  onPreview,
}: {
  template: PromptTemplate;
  locked: boolean;
  onPreview: () => void;
}) {
  return (
    <div className={`group relative rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${template.tier === 'premium' ? 'border-amber-300' : 'border-slate-200'}`}>
      <div className="aspect-video overflow-hidden rounded-t-xl">
        <VideoPreview videoUrl={null} thumbnailUrl={template.thumbnailUrl} alt={template.name} />
        {template.exampleVideoUrl ? (
          <button onClick={onPreview} className="absolute inset-0 flex items-center justify-center bg-black/20 text-white">
            Play Preview
          </button>
        ) : null}
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">{template.name}</h3>
          <TierBadge tier={template.tier} />
        </div>
        <span className={`inline-flex rounded-full px-2 py-1 text-xs ${categoryClass[template.category] || 'bg-slate-100 text-slate-700'}`}>
          {template.category}
        </span>
        <p className="line-clamp-2 text-sm text-slate-600">{template.description}</p>
        <div className="flex gap-2">
          {locked ? (
            <Link href="/pricing"><Button size="sm">Upgrade to use</Button></Link>
          ) : (
            <Link href={`/generate?templateId=${template.id}`}><Button size="sm">Use This Template</Button></Link>
          )}
          <Button size="sm" variant="outline" onClick={onPreview}>Preview</Button>
        </div>
      </div>
      {locked ? (
        <div className="pointer-events-none absolute inset-0 rounded-xl bg-slate-900/10" />
      ) : null}
    </div>
  );
}
