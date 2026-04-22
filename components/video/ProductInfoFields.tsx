'use client';

import { Input } from '@/components/ui/Input';

export function ProductInfoFields({
  values,
  onChange,
  errors,
}: {
  values: { productTitle: string; productDescription: string; productImageUrl: string };
  onChange: (next: Partial<{ productTitle: string; productDescription: string; productImageUrl: string }>) => void;
  errors: Record<string, string>;
}) {
  const isImageUrlValid = /^https?:\/\//.test(values.productImageUrl);

  return (
    <div className="space-y-4">
      <Input
        label="Product Title"
        name="productTitle"
        value={values.productTitle}
        onChange={(e) => onChange({ productTitle: e.target.value })}
        error={errors.productTitle}
        required
      />
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Product Description</label>
        <textarea
          value={values.productDescription}
          onChange={(e) => onChange({ productDescription: e.target.value })}
          maxLength={2000}
          rows={4}
          className="w-full rounded-md border border-slate-300 p-3 text-sm"
        />
        {errors.productDescription ? <p className="text-sm text-red-600">{errors.productDescription}</p> : null}
      </div>
      <Input
        label="Product Image URL"
        name="productImageUrl"
        value={values.productImageUrl}
        onChange={(e) => onChange({ productImageUrl: e.target.value })}
        error={errors.productImageUrl}
        required
      />
      {isImageUrlValid ? (
        <img
          src={values.productImageUrl}
          alt="Product preview"
          className="h-40 w-full rounded-md object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      ) : null}
    </div>
  );
}
