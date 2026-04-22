'use client';

const categories = [
  { key: '', label: 'All' },
  { key: 'product_showcase', label: 'Product Showcase' },
  { key: 'lifestyle', label: 'Lifestyle' },
  { key: 'tutorial', label: 'Tutorial' },
  { key: 'unboxing', label: 'Unboxing' },
  { key: 'comparison', label: 'Comparison' },
  { key: 'testimonial', label: 'Testimonial' },
];

export function TemplateCategoryFilter({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat.key || 'all'}
          type="button"
          className={`rounded-full px-3 py-1 text-sm ${value === cat.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          onClick={() => onChange(cat.key)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
