'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/Input';

export function ProductInfoFields({
  values,
  onChange,
  errors,
}: {
  values: {
    productTitle: string;
    productDescription: string;
    productImageUrl: string;
    imageFile: File | null;
    imageInputMode: 'url' | 'upload';
  };
  onChange: (next: Partial<{
    productTitle: string;
    productDescription: string;
    productImageUrl: string;
    imageFile: File | null;
    imageInputMode: 'url' | 'upload';
  }>) => void;
  errors: Record<string, string>;
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const isImageUrlValid = /^https?:\/\//.test(values.productImageUrl);

  useEffect(() => {
    if (!values.imageFile) {
      setPreviewUrl(null);
      return;
    }

    const nextPreviewUrl = URL.createObjectURL(values.imageFile);
    setPreviewUrl(nextPreviewUrl);

    return () => {
      URL.revokeObjectURL(nextPreviewUrl);
    };
  }, [values.imageFile]);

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
      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            type="button"
            className={`rounded-md px-3 py-2 text-sm font-medium ${
              values.imageInputMode === 'url'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700'
            }`}
            onClick={() => onChange({ imageInputMode: 'url', imageFile: null })}
          >
            Image URL
          </button>
          <button
            type="button"
            className={`rounded-md px-3 py-2 text-sm font-medium ${
              values.imageInputMode === 'upload'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-300 bg-white text-slate-700'
            }`}
            onClick={() => onChange({ imageInputMode: 'upload', productImageUrl: '' })}
          >
            Upload Image
          </button>
        </div>

        {values.imageInputMode === 'url' ? (
          <Input
            label="Product Image URL"
            name="productImageUrl"
            value={values.productImageUrl}
            onChange={(e) => onChange({ productImageUrl: e.target.value, imageFile: null })}
            error={errors.productImageUrl}
            required
          />
        ) : (
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Upload Product Image</label>
            <input
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
              onChange={(e) => onChange({ imageFile: e.target.files?.[0] ?? null, productImageUrl: '' })}
              className="block w-full rounded-md border border-slate-300 bg-white p-3 text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white"
            />
            <p className="mt-1 text-xs text-slate-500">Accepted: JPG, PNG, WEBP, GIF up to 10MB.</p>
            {errors.productImageFile ? <p className="text-sm text-red-600">{errors.productImageFile}</p> : null}
          </div>
        )}
      </div>
      {values.imageInputMode === 'url' && isImageUrlValid ? (
        <img
          src={values.productImageUrl}
          alt="Product preview"
          className="h-40 w-full rounded-md object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      ) : null}
      {values.imageInputMode === 'upload' && previewUrl ? (
        <img src={previewUrl} alt="Uploaded product preview" className="h-40 w-full rounded-md object-cover" />
      ) : null}
    </div>
  );
}
