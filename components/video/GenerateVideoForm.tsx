'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { canGenerateVideo, getUsageStats } from '@/lib/usage';
import { generateVideo } from '@/lib/videos';
import { getTemplates } from '@/lib/templates';
import { useAuth } from '@/hooks/useAuth';
import type { PromptTemplate, VideoGeneration } from '@/lib/types';
import { CustomPromptEditor } from './CustomPromptEditor';
import { GenerationStatusCard } from './GenerationStatusCard';
import { ProductInfoFields } from './ProductInfoFields';
import { TemplateCategoryFilter } from './TemplateCategoryFilter';
import { TemplateSelector } from './TemplateSelector';

export function GenerateVideoForm() {
  const { user } = useAuth();
  const [canGenerate, setCanGenerate] = useState<{ allowed: boolean; reason?: string }>({ allowed: true });
  const [templates, setTemplates] = useState<PromptTemplate[]>([]);
  const [category, setCategory] = useState('');
  const [mode, setMode] = useState<'template' | 'custom'>('template');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [values, setValues] = useState({
    productTitle: '',
    productDescription: '',
    productImageUrl: '',
    imageFile: null as File | null,
    imageInputMode: 'url' as 'url' | 'upload',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VideoGeneration | null>(null);
  const [tierName, setTierName] = useState<string>('free');
  const [selectionNotice, setSelectionNotice] = useState('');
  const searchParams = useSearchParams();

  const canUseCustomPrompts = useMemo(() => true, []);

  const canAccessPremium = useMemo(() => {
    return tierName !== 'free';
  }, [tierName]);

  useEffect(() => {
    async function load() {
      const [quota, tmpl] = await Promise.all([canGenerateVideo(), getTemplates(category || undefined)]);
      setCanGenerate(quota);
      setTemplates(tmpl);
      const usage = await getUsageStats();
      setTierName(usage.subscription?.tierName || 'free');
    }
    load().catch(() => {
      setError('Failed to load generation options');
    });
  }, [category]);

  useEffect(() => {
    const title = searchParams.get('productTitle');
    const description = searchParams.get('productDescription');
    const imageUrl = searchParams.get('productImageUrl');

    if (!title && !description && !imageUrl) return;

    setValues((prev) => ({
      ...prev,
      productTitle: title ?? prev.productTitle,
      productDescription: description ?? prev.productDescription,
      productImageUrl: imageUrl ?? prev.productImageUrl,
      imageInputMode: imageUrl ? 'url' : prev.imageInputMode,
    }));
  }, [searchParams]);

  useEffect(() => {
    const templateId = searchParams.get('templateId');
    if (!templateId || templates.length === 0) {
      setSelectionNotice('');
      return;
    }

    const template = templates.find((item) => item.id === templateId);
    if (!template) return;

    setMode('template');
    setSelectedTemplateId(templateId);
    setSelectionNotice(`Template '${template.name}' selected`);
  }, [searchParams, templates]);

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!values.productTitle.trim()) nextErrors.productTitle = 'Title is required';
    if (!values.productDescription.trim()) nextErrors.productDescription = 'Description is required';
    if (values.imageInputMode === 'url' && !/^https:\/\//.test(values.productImageUrl)) {
      nextErrors.productImageUrl = 'Runway requires an HTTPS image URL';
    }
    if (values.imageInputMode === 'upload' && !values.imageFile) {
      nextErrors.productImageFile = 'Upload an image file';
    }

    if (mode === 'template' && !selectedTemplateId) {
      nextErrors.template = 'Please select a template';
    }
    if (mode === 'custom') {
      if (!customPrompt.trim()) nextErrors.customPrompt = 'Custom prompt is required';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function onSubmit() {
    if (!validate()) return;
    setError('');
    setLoading(true);

    try {
      const payload: any = {
        productTitle: values.productTitle,
        productDescription: values.productDescription,
      };

      if (values.imageInputMode === 'url') {
        payload.productImageUrl = values.productImageUrl;
      }

      if (values.imageInputMode === 'upload' && values.imageFile) {
        payload.imageFile = values.imageFile;
      }

      if (mode === 'template') payload.templateId = selectedTemplateId;
      if (mode === 'custom') payload.customPrompt = customPrompt;

      const video = await generateVideo(payload);
      setResult(video);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'Something went wrong, please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!canGenerate.allowed) {
    return (
      <Alert
        type="warning"
        message={`${canGenerate.reason || 'You cannot generate right now.'} Upgrade your plan to continue.`}
      />
    );
  }

  if (result) {
    return <GenerationStatusCard video={result} onGenerateAnother={() => setResult(null)} />;
  }

  return (
    <div className="space-y-6">
      {error ? <Alert type="error" message={error} onClose={() => setError('')} /> : null}
      {selectionNotice ? <Alert type="info" message={selectionNotice} onClose={() => setSelectionNotice('')} /> : null}

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Step 1: Product Information</h2>
        <ProductInfoFields values={values} onChange={(next) => setValues((v) => ({ ...v, ...next }))} errors={errors} />
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Step 2: Choose Your Style</h2>
        <div className="mb-4 flex gap-2">
          <Button variant={mode === 'template' ? 'primary' : 'outline'} onClick={() => setMode('template')}>Use a Template</Button>
          <Button variant={mode === 'custom' ? 'primary' : 'outline'} onClick={() => setMode('custom')}>Custom Prompt</Button>
        </div>

        {mode === 'template' ? (
          <>
            <TemplateCategoryFilter value={category} onChange={setCategory} />
            <TemplateSelector
              templates={templates}
              selectedTemplateId={selectedTemplateId}
              onSelect={(id) => {
                setSelectedTemplateId(id);
                setCustomPrompt('');
              }}
              canAccessPremium={canAccessPremium}
            />
            {errors.template ? <p className="mt-2 text-sm text-red-600">{errors.template}</p> : null}
          </>
        ) : (
          <>
            <CustomPromptEditor value={customPrompt} onChange={setCustomPrompt} canUse={canUseCustomPrompts} />
            {errors.customPrompt ? <p className="mt-2 text-sm text-red-600">{errors.customPrompt}</p> : null}
          </>
        )}
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Step 3: Review & Generate</h2>
        <div className="space-y-1 text-sm text-slate-600">
          <p><strong>Title:</strong> {values.productTitle || '-'}</p>
          <p><strong>Description:</strong> {values.productDescription || '-'}</p>
          <p><strong>Image Source:</strong> {values.imageInputMode === 'upload' ? values.imageFile?.name || '-' : values.productImageUrl || '-'}</p>
          <p><strong>Mode:</strong> {mode === 'template' ? 'Template' : 'Custom Prompt'}</p>
          {mode === 'template' ? <p><strong>Template:</strong> {selectedTemplateId || '-'}</p> : null}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <Button isLoading={loading} onClick={onSubmit}>Generate Video</Button>
          <span className="text-sm text-slate-500">Generating your video... This may take a moment.</span>
        </div>
        <p className="mt-3 text-sm">
          Need more quota? <Link href="/pricing" className="text-blue-600">Upgrade your plan</Link>
        </p>
      </section>
    </div>
  );
}
