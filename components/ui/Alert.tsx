'use client';

type AlertType = 'error' | 'success' | 'info' | 'warning';

const classes: Record<AlertType, string> = {
  error: 'border-red-300 bg-red-50 text-red-700',
  success: 'border-emerald-300 bg-emerald-50 text-emerald-700',
  info: 'border-blue-300 bg-blue-50 text-blue-700',
  warning: 'border-amber-300 bg-amber-50 text-amber-700',
};

export function Alert({
  type,
  message,
  onClose,
}: {
  type: AlertType;
  message: string;
  onClose?: () => void;
}) {
  return (
    <div className={`flex items-center justify-between rounded-md border px-3 py-2 text-sm ${classes[type]}`}>
      <span>{message}</span>
      {onClose ? (
        <button onClick={onClose} className="ml-3 text-xs font-semibold">
          Close
        </button>
      ) : null}
    </div>
  );
}
