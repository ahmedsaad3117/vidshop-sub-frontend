'use client';

import { useEffect, useMemo, useState } from 'react';
import { getTemplates } from '@/lib/templates';
import type { PromptTemplate } from '@/lib/types';
import { Alert } from '@/components/ui/Alert';
import { CategoryTabs } from './CategoryTabs';
import { TemplateCard } from './TemplateCard';
import { TemplateDetailModal } from './TemplateDetailModal';

export function TemplateGallery({
  isAuthenticated,
  userTier,
}: {
  isAuthenticated: boolean;
  userTier?: string;
}) {
  const [templates, setTemplates] = useState<PromptTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<PromptTemplate | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await getTemplates();
        setTemplates(data);
      } catch {
        setError('Failed to load templates');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [isAuthenticated]);

  const filtered = useMemo(() => {
    if (category === 'all') return templates;
    return templates.filter((t) => t.category === category);
  }, [templates, category]);

  const counts = useMemo(() => {
    const base: Record<string, number> = { all: templates.length };
    for (const t of templates) base[t.category] = (base[t.category] || 0) + 1;
    return base;
  }, [templates]);

  const canAccessPremium = userTier && userTier !== 'free';

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-slate-200" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error ? <Alert type="error" message={error} /> : null}
      <CategoryTabs value={category} onChange={setCategory} counts={counts} />

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
          No templates found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              locked={template.tier === 'premium' && !canAccessPremium}
              onPreview={() => setSelected(template)}
            />
          ))}
        </div>
      )}

      <TemplateDetailModal
        template={selected}
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        locked={selected ? selected.tier === 'premium' && !canAccessPremium : false}
      />
    </div>
  );
}
