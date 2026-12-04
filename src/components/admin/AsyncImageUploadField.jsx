import { useRef } from 'react';
import { CheckCircle2, RefreshCw, Trash2, Upload, AlertCircle } from 'lucide-react';

/**
 * Reusable non-blocking image upload field placed at the top of Admin forms.
 * Preserves existing admin styling while displaying live preview, progress, and retry/remove controls.
 */
export function AsyncImageUploadField({
  label,
  required = false,
  uploader,
  helpText = 'JPG, PNG or WebP. Optimized & uploaded automatically in background.',
  previewAspectClass = 'aspect-[16/9] max-h-40',
}) {
  const inputRef = useRef(null);
  const { status, progress, previewUrl, error, selectFile, retry, remove } = uploader;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      void selectFile(file);
    }
    e.target.value = '';
  };

  return (
    <div className="rounded-lg border border-forest/15 bg-ivory/40 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-forest">
          {label} {required ? '*' : ''}
        </label>
        <div className="flex items-center gap-2 text-[11px]">
          {status === 'optimizing' && (
            <span className="font-medium text-forest">Optimizing image...</span>
          )}
          {status === 'uploading' && (
            <span className="font-medium text-forest">Uploading... {progress}%</span>
          )}
          {status === 'uploaded' && (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Uploaded
            </span>
          )}
          {status === 'error' && (
            <span className="inline-flex items-center gap-1 font-medium text-red-700">
              <AlertCircle className="h-3.5 w-3.5" />
              Upload failed
            </span>
          )}
        </div>
      </div>

      {previewUrl && (
        <div className={`mt-2.5 overflow-hidden rounded border border-forest/10 bg-white ${previewAspectClass}`}>
          <img
            src={previewUrl}
            alt="Preview"
            className="h-full w-full object-contain"
          />
        </div>
      )}

      {(status === 'optimizing' || status === 'uploading') && (
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-forest/15">
          <div
            className="h-full bg-forest transition-all duration-200"
            style={{ width: `${status === 'optimizing' ? 20 : Math.max(20, progress)}%` }}
          />
        </div>
      )}

      {error && (
        <p className="mt-2 text-xs text-red-700">{error}</p>
      )}

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded border border-forest/25 bg-white px-3 py-1.5 text-xs font-medium text-forest hover:bg-ivory"
        >
          <Upload className="h-3.5 w-3.5" />
          {previewUrl ? 'Replace Image' : 'Select Image'}
        </button>

        {status === 'error' && (
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-1.5 rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        )}

        {previewUrl && (
          <button
            type="button"
            onClick={remove}
            className="inline-flex items-center gap-1.5 rounded border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>
        )}
      </div>

      {helpText && <p className="mt-1.5 text-[11px] text-muted">{helpText}</p>}
    </div>
  );
}

