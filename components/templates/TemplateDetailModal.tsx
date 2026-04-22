'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import type { PromptTemplate } from '@/lib/types';
import { TierBadge } from './TierBadge';
import { VideoPreview } from './VideoPreview';

function highlightPrompt(prompt: string) {
  return prompt
    .replace(/\{\{PRODUCT_TITLE\}\}/g, '<span class="text-blue-600 font-semibold">{{PRODUCT_TITLE}}</span>')
    .replace(/\{\{PRODUCT_DESCRIPTION\}\}/g, '<span class="text-emerald-600 font-semibold">{{PRODUCT_DESCRIPTION}}</span>');
}

export function TemplateDetailModal({
  template,
  isOpen,
  onClose,
  locked,
}: {
  template: PromptTemplate | null;
  isOpen: boolean;
  onClose: () => void;
  locked: boolean;
}) {
  if (!isOpen || !template) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-xl bg-white p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="aspect-video overflow-hidden rounded-lg bg-slate-100">
            <VideoPreview videoUrl={template.exampleVideoUrl} thumbnailUrl={template.thumbnailUrl} alt={template.name} />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-slate-900">{template.name}</h3>
            <div className="mt-2 flex gap-2">
              <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{template.category}</span>
              <TierBadge tier={template.tier} />
            </div>
            <p className="mt-3 text-sm text-slate-600">{template.description}</p>
            <div className="mt-4 rounded-md bg-slate-50 p-3">
              <p className="mb-2 text-xs font-semibold text-slate-500">Prompt Preview</p>
              <p className="text-sm text-slate-700" dangerouslySetInnerHTML={{ __html: highlightPrompt(template.promptText) }} />
            </div>
            <div className="mt-5 flex gap-2">
              {locked ? (
                <Link href="/pricing"><Button>Upgrade to Pro</Button></Link>
              ) : (
                <Link href={`/generate?templateId=${template.id}`}><Button>Use This Template</Button></Link>
              )}
              <Button variant="outline" onClick={onClose}>Close</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
