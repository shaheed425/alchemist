import { X } from 'lucide-react';

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-lg border border-forest/15 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-semibold text-forest">{title}</h3>
          <button
            type="button"
            onClick={onCancel}
            className="rounded p-1 text-muted hover:bg-ivory hover:text-ink"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className="btn-outline" disabled={loading}>
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-50 ${
              danger ? 'bg-red-700 hover:bg-red-800' : 'bg-forest hover:bg-forest-light'
            }`}
          >
            {loading ? 'Please wait...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

