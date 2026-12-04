import { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import { GALLERY_CATEGORIES } from '../../data/gallery.js';
import { ConfirmModal } from '../../components/common/ConfirmModal.jsx';
import { useAsyncImageUpload } from '../../hooks/useAsyncImageUpload.js';
import { AsyncImageUploadField } from '../../components/admin/AsyncImageUploadField.jsx';

const CATEGORIES = GALLERY_CATEGORIES.filter((c) => c !== 'All');

const EMPTY_FORM = {
  title: '',
  category: CATEGORIES[0],
  caption: '',
  displayOrder: 0,
  isPublished: true,
};

export function AdminGalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageUrl, setImageUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const uploader = useAsyncImageUpload({ folder: 'gallery', maxWidth: 1600 });

  const load = () => {
    adminApi
      .getGallery()
      .then((d) => setItems(d.items || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setImageUrl('');
    uploader.reset('');
    setError('');
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      category: item.category,
      caption: item.caption || '',
      displayOrder: item.displayOrder || 0,
      isPublished: Boolean(item.isPublished),
    });
    setImageUrl(item.imageUrl || '');
    uploader.reset(item.imageUrl || '');
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploader.isBusy) {
      setError('Please wait for the image upload to finish.');
      return;
    }
    const finalUrl = uploader.uploadedUrl || imageUrl.trim();
    if (!finalUrl) {
      setError('Please upload an image or enter an image URL.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('category', form.category);
      fd.append('caption', form.caption);
      fd.append('displayOrder', String(form.displayOrder || 0));
      fd.append('isPublished', String(form.isPublished));
      fd.append('imageUrl', finalUrl);

      if (editingId) {
        await adminApi.updateGalleryItem(editingId, fd);
      } else {
        await adminApi.createGalleryItem(fd);
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save gallery item.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminApi.deleteGalleryItem(deleteTarget._id);
    setDeleteTarget(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest">Gallery Management</h1>
          <p className="mt-1 text-sm text-muted">
            Upload, categorise, publish, or remove Foundation gallery photographs.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Gallery Photo
        </button>
      </div>

      {loading ? (
        <div className="text-sm text-muted">Loading gallery items...</div>
      ) : items.length === 0 ? (
        <div className="rounded-lg border border-forest/15 bg-white p-8 text-center text-sm text-muted">
          No gallery photos uploaded yet. Click &ldquo;Add Gallery Photo&rdquo; to upload your first photo.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-forest/15 bg-white shadow-sm"
            >
              <div>
                <div className="relative h-48 bg-ivory">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.isPublished
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {item.isPublished ? 'Published' : 'Hidden'}
                  </span>
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-leaf">
                    {item.category}
                  </span>
                  <h2 className="mt-1 font-serif text-lg font-semibold text-forest">
                    {item.title}
                  </h2>
                  {item.caption && <p className="mt-1 text-xs text-muted">{item.caption}</p>}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-forest/10 px-4 py-3">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center gap-1 rounded border border-forest/20 px-2.5 py-1 text-xs font-medium text-forest hover:bg-ivory"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="inline-flex items-center gap-1 rounded border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-forest">
                {editingId ? 'Edit Gallery Photo' : 'Add Gallery Photo'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-sm">
              {error && (
                <div className="rounded bg-red-50 px-3 py-2 text-xs text-red-800">{error}</div>
              )}

              <div className="space-y-2">
                <AsyncImageUploadField
                  label="Photo"
                  required={!editingId}
                  uploader={uploader}
                />
                <div>
                  <label className="text-[11px] font-medium text-muted">Or Image URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/photo.jpg"
                    value={uploader.uploadedUrl || imageUrl}
                    onChange={(e) => {
                      const val = e.target.value;
                      setImageUrl(val);
                      uploader.reset(val.trim());
                    }}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted">Title *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-muted">Category *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Display Order</label>
                  <input
                    type="number"
                    min="0"
                    value={form.displayOrder}
                    onChange={(e) => setForm({ ...form, displayOrder: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted">Caption (optional)</label>
                <input
                  value={form.caption}
                  onChange={(e) => setForm({ ...form, caption: e.target.value })}
                  className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-forest">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                />
                Publish on Public Gallery
              </label>

              <div className="flex justify-end gap-3 border-t border-forest/10 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving || uploader.isBusy} className="btn-primary">
                  {saving ? 'Saving...' : uploader.isBusy ? 'Uploading image...' : 'Save Photo'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Gallery Photo?"
        message={`Remove "${deleteTarget?.title}" permanently from the gallery?`}
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

