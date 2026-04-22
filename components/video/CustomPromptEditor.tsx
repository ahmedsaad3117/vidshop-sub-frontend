'use client';

export function CustomPromptEditor({
  value,
  onChange,
  canUse,
}: {
  value: string;
  onChange: (value: string) => void;
  canUse: boolean;
}) {
  if (!canUse) {
    return (
      <div className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">
        Custom prompts are available on Pro and Enterprise plans. Upgrade to access.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={5000}
        rows={6}
        className="w-full rounded-md border border-slate-300 p-3 text-sm"
        placeholder="Describe camera angles, lighting, transitions, and duration..."
      />
      <p className="text-xs text-slate-500">{value.length}/5000</p>
      <p className="text-xs text-amber-700">
        Custom prompts may produce unpredictable results. We cannot guarantee the quality of videos generated from custom prompts.
      </p>
    </div>
  );
}
