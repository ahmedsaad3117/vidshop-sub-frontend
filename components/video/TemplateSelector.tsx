'use client';

import type { PromptTemplate } from '@/lib/types';

export function TemplateSelector({
  templates,
  selectedTemplateId,
  onSelect,
  canAccessPremium,
}: {
  templates: PromptTemplate[];
  selectedTemplateId?: string;
  onSelect: (templateId: string) => void;
  canAccessPremium: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
      {templates.map((template) => {
        const locked = template.tier === 'premium' && !canAccessPremium;
        return (
          <button
            type="button"
            key={template.id}
            disabled={locked}
            onClick={() => onSelect(template.id)}
            className={`rounded-lg border p-4 text-left transition ${selectedTemplateId === template.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200 bg-white'} ${locked ? 'cursor-not-allowed opacity-60' : 'hover:shadow-sm'}`}
            title={locked ? 'Upgrade to access' : ''}
          >
            <div className="mb-2 flex items-center justify-between">
              <h4 className="font-medium text-slate-900">{template.name}</h4>
              <span className={`text-xs ${template.tier === 'premium' ? 'text-amber-600' : 'text-emerald-600'}`}>
                {template.tier}
              </span>
            </div>
            <p className="text-sm text-slate-600">{template.description}</p>
            <p className="mt-2 text-xs text-slate-500">{template.category}</p>
          </button>
        );
      })}
    </div>
  );
}
