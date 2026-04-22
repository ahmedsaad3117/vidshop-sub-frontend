const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'product_showcase', label: 'Product Showcase' },
  { key: 'lifestyle', label: 'Lifestyle' },
  { key: 'tutorial', label: 'Tutorial' },
  { key: 'unboxing', label: 'Unboxing' },
  { key: 'comparison', label: 'Comparison' },
  { key: 'testimonial', label: 'Testimonial' },
];

export function CategoryTabs({
  value,
  onChange,
  counts,
}: {
  value: string;
  onChange: (v: string) => void;
  counts: Record<string, number>;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.key}
          type="button"
          onClick={() => onChange(cat.key)}
          className={`whitespace-nowrap rounded-full px-3 py-1 text-sm ${value === cat.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}
        >
          {cat.label} ({counts[cat.key] || 0})
        </button>
      ))}
    </div>
  );
}
