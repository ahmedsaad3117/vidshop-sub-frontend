import { SubscriptionTier } from '@/lib/types';

function FeatureItem({ enabled, text }: { enabled: boolean; text: string }) {
  return (
    <li className="flex items-center gap-2 text-sm text-slate-700">
      <span className={enabled ? 'text-emerald-600' : 'text-slate-400'}>{enabled ? 'OK' : 'X'}</span>
      <span>{text}</span>
    </li>
  );
}

export function FeatureList({ tier }: { tier: SubscriptionTier }) {
  return (
    <ul className="space-y-2">
      <FeatureItem enabled text="Basic templates" />
      <FeatureItem enabled={tier.hasAllTemplates} text="All template categories" />
      <FeatureItem enabled={tier.hasCustomPrompts} text="Custom prompts" />
      <FeatureItem enabled={tier.hasPriorityProcessing} text="Priority processing" />
      <li className="text-sm text-slate-700">
        {tier.tokenAllocation === -1
          ? 'Unlimited monthly tokens'
          : `${tier.tokenAllocation.toLocaleString()} tokens/month`}
      </li>
    </ul>
  );
}
