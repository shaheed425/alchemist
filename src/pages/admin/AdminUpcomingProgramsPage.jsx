import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, ImagePlus, Loader2, Trash2, Upload, X } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';

export function AdminUpcomingProgramsPage() {
  const [posters, setPosters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const loadPosters = () => {
    setLoading(true);
    adminApi
      .getUpcomingPrograms()
      .then((d) => setPosters(d.posters || []))
      .catch(() => setError('Failed to load upcoming program posters.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPosters();
  }, []);

  useEffect(() => {
    const urls = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [selectedFiles]);

  const handleFilesSelected = (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return;
    setSelectedFiles((prev) => [...prev, ...files].slice(0, 10));
    setError('');
    setMessage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeSelectedAt = (idx) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (selectedFiles.length === 0) {
      setError('Please select at least one poster image.');
      return;
    }

    setUploading(true);
    setProgress(0);
    setError('');
    setMessage('');

    try {
      const formData = new FormData();
      selectedFiles.forEach((file) => formData.append('images', file));

      const res = await adminApi.uploadUpcomingPrograms(formData, (evt) => {
        if (evt.total) {
          setProgress(Math.round((evt.loaded * 100) / evt.total));
        }
      });

      const addedCount = res.posters?.length || selectedFiles.length;
      setSelectedFiles([]);
      setMessage(`${addedCount} poster${addedCount > 1 ? 's' : ''} uploaded successfully.`);
      loadPosters();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload posters.');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleToggleActive = async (poster) => {
    try {
      const res = await adminApi.updateUpcomingProgram(poster._id, {
        isActive: !poster.isActive,
      });
      setPosters((prev) => prev.map((p) => (p._id === poster._id ? res.poster : p)));
    } catch {
      setError('Failed to update poster status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this upcoming program poster?')) return;
    try {
      await adminApi.deleteUpcomingProgram(id);
      setPosters((prev) => prev.filter((p) => p._id !== id));
      setMessage('Poster deleted.');
    } catch {
      setError('Failed to delete poster.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-forest">Upcoming Programs</h1>
        <p className="mt-1 text-sm text-muted">
          Upload one or multiple program poster images at once (e.g., 3+ posters). They appear in
          the homepage Upcoming Programs carousel.
        </p>
      </div>

      {/* Single-field multi-image poster uploader */}
      <form
        onSubmit={handleUpload}
        className="rounded-xl border border-forest/15 bg-white p-6 shadow-sm"
      >
        <label className="block text-sm font-semibold text-forest">
          Poster Images (Select 1 or multiple images)
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-forest/25 bg-ivory/60 px-6 py-8 text-center transition-colors hover:border-forest/50 hover:bg-ivory"
        >
          <ImagePlus className="h-9 w-9 text-forest/70" />
          <p className="mt-2 text-sm font-medium text-forest">
            Click to select poster images (up to 10 at once)
          </p>
          <p className="mt-1 text-xs text-muted">
            Recommended wide banner ratio (e.g. 16:7 or 16:9). PNG, JPG, WebP supported.
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFilesSelected}
            className="hidden"
          />
        </div>

        {previews.length > 0 && (
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-forest">
              <span>Selected Posters ({previews.length})</span>
              <button
                type="button"
                onClick={() => setSelectedFiles([])}
                className="text-red-600 hover:underline"
              >
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {previews.map((src, idx) => (
                <div
                  key={src}
                  className="group relative overflow-hidden rounded-lg border border-forest/15 bg-ivory"
                >
                  <img
                    src={src}
                    alt={`Selected poster ${idx + 1}`}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeSelectedAt(idx)}
                    aria-label="Remove selected image"
                    className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white hover:bg-red-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {uploading && (
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs text-forest">
              <span>Uploading posters...</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-forest/10">
              <div
                className="h-full bg-forest transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}
        {message && (
          <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
            {message}
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={uploading || selectedFiles.length === 0}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                Upload {selectedFiles.length > 0 ? `${selectedFiles.length} ` : ''}Poster
                {selectedFiles.length === 1 ? '' : 's'}
              </>
            )}
          </button>
        </div>
      </form>

      {/* Existing Uploaded Posters */}
      <div className="rounded-xl border border-forest/15 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-forest">
            Uploaded Posters ({posters.length})
          </h2>
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-muted">Loading posters...</div>
        ) : posters.length === 0 ? (
          <div className="rounded-lg border border-dashed border-forest/20 bg-ivory/40 py-10 text-center text-sm text-muted">
            No upcoming program posters uploaded yet. Select images above to add them.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posters.map((poster) => (
              <div
                key={poster._id}
                className="overflow-hidden rounded-lg border border-forest/15 bg-ivory/40"
              >
                <div className="relative aspect-[16/9] w-full bg-white">
                  <img
                    src={poster.imageUrl}
                    alt="Upcoming Program Poster"
                    className={`h-full w-full object-cover transition-opacity ${
                      poster.isActive ? 'opacity-100' : 'opacity-45'
                    }`}
                  />
                  <span
                    className={`absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      poster.isActive
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-700 text-white'
                    }`}
                  >
                    {poster.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-forest/10 bg-white px-3 py-2.5">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(poster)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-forest/20 px-2.5 py-1.5 text-xs font-medium text-forest hover:bg-ivory"
                  >
                    {poster.isActive ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Hide
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        Show
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(poster._id)}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
