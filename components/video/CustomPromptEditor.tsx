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
  return (
    <div className="space-y-2">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={5000}
        rows={6}
        className="w-full rounded-md border border-slate-300 p-3 text-sm"
        placeholder="Describe camera angles, lighting, transitions, and duration..."
        disabled={!canUse}
      />
      <p className="text-xs text-slate-500">{value.length}/5000</p>
      <p className="text-xs text-amber-700">
        Custom prompts may produce unpredictable results. We cannot guarantee the quality of videos generated from custom prompts.
      </p>
    </div>
  );
}
