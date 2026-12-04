import { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import { ConfirmModal } from '../../components/common/ConfirmModal.jsx';
import { useAsyncImageUpload } from '../../hooks/useAsyncImageUpload.js';
import { AsyncImageUploadField } from '../../components/admin/AsyncImageUploadField.jsx';

const EMPTY_FORM = {
  title: '',
  programmeLevel: 'Basic',
  shortDescription: '',
  fullDescription: '',
  instructorName: '',
  classMode: 'Offline',
  startDate: '',
  endDate: '',
  classTiming: '',
  duration: '',
  fee: 'Free / Charitable',
  eligibility: 'Open to all',
  availableSeats: '',
  registrationDeadline: '',
  locationOrPlatform: 'Thrissur',
  isPublished: true,
  registrationStatus: 'Open',
};

export function AdminYogaClassesPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageUrl, setImageUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const uploader = useAsyncImageUpload({ folder: 'yoga-classes', maxWidth: 1600 });

  const load = () => {
    adminApi
      .getYogaClasses()
      .then((d) => setClasses(d.classes || []))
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

  const openEdit = (cls) => {
    setEditingId(cls._id);
    setForm({
      title: cls.title,
      programmeLevel: cls.programmeLevel,
      shortDescription: cls.shortDescription,
      fullDescription: cls.fullDescription,
      instructorName: cls.instructorName,
      classMode: cls.classMode,
      startDate: cls.startDate ? cls.startDate.slice(0, 10) : '',
      endDate: cls.endDate ? cls.endDate.slice(0, 10) : '',
      classTiming: cls.classTiming,
      duration: cls.duration,
      fee: cls.fee || '',
      eligibility: cls.eligibility || '',
      availableSeats: cls.availableSeats ?? '',
      registrationDeadline: cls.registrationDeadline ? cls.registrationDeadline.slice(0, 10) : '',
      locationOrPlatform: cls.locationOrPlatform,
      isPublished: cls.isPublished,
      registrationStatus: cls.registrationStatus,
    });
    setImageUrl(cls.imageUrl || '');
    uploader.reset(cls.imageUrl || '');
    setError('');
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploader.isBusy) {
      setError('Please wait for the image upload to finish.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        fd.append(k, v === null || v === undefined ? '' : String(v));
      });
      const finalUrl = uploader.uploadedUrl || imageUrl.trim();
      if (finalUrl || editingId) {
        fd.append('imageUrl', finalUrl);
      }

      if (editingId) {
        await adminApi.updateYogaClass(editingId, fd);
      } else {
        await adminApi.createYogaClass(fd);
      }
      setModalOpen(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save Yoga class');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await adminApi.deleteYogaClass(deleteTarget._id);
    setDeleteTarget(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest">Yoga Classes</h1>
          <p className="mt-1 text-sm text-muted">
            Create, schedule, publish, and manage Basic & Advanced Yoga batches.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Yoga Class
        </button>
      </div>

      {loading ? (
        <div className="text-sm text-muted">Loading classes...</div>
      ) : classes.length === 0 ? (
        <div className="rounded-lg border border-forest/15 bg-white p-8 text-center text-sm text-muted">
          No Yoga classes created yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-forest/15 bg-white">
          <table className="min-w-full divide-y divide-forest/10 text-left text-sm">
            <thead className="bg-ivory text-xs font-semibold uppercase text-forest">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Level / Mode</th>
                <th className="px-4 py-3">Schedule</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3">Registrations</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10">
              {classes.map((c) => (
                <tr key={c._id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-medium text-forest">{c.title}</td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {c.programmeLevel} • {c.classMode}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {new Date(c.startDate).toLocaleDateString('en-IN')} • {c.classTiming}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        c.isPublished
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {c.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        c.registrationStatus === 'Open'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {c.registrationStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(c)}
                        className="rounded p-1.5 text-forest hover:bg-ivory"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(c)}
                        className="rounded p-1.5 text-red-700 hover:bg-red-50"
                        title="Delete / Archive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-2xl font-semibold text-forest">
                {editingId ? 'Edit Yoga Class' : 'Add Yoga Class'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-sm">
              {error && (
                <div className="rounded bg-red-50 px-3 py-2 text-xs text-red-800">{error}</div>
              )}

              <div className="space-y-2">
                <AsyncImageUploadField
                  label="Class Image"
                  uploader={uploader}
                />
                <div>
                  <label className="text-[11px] font-medium text-muted">Or Image URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/yoga-class.jpg"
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

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-muted">Class Title (optional)</label>
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Instructor Name (optional)</label>
                  <input
                    value={form.instructorName}
                    onChange={(e) => setForm({ ...form, instructorName: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-muted">Level (optional)</label>
                  <select
                    value={form.programmeLevel}
                    onChange={(e) => setForm({ ...form, programmeLevel: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  >
                    <option value="Basic">Basic</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Mode (optional)</label>
                  <select
                    value={form.classMode}
                    onChange={(e) => setForm({ ...form, classMode: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  >
                    <option value="Offline">Offline</option>
                    <option value="Online">Online</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Registration Status (optional)</label>
                  <select
                    value={form.registrationStatus}
                    onChange={(e) => setForm({ ...form, registrationStatus: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  >
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-muted">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Class Timing *</label>
                  <input
                    required
                    placeholder="e.g. 6:30 AM – 7:30 AM"
                    value={form.classTiming}
                    onChange={(e) => setForm({ ...form, classTiming: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Duration *</label>
                  <input
                    required
                    placeholder="e.g. 4 Weeks"
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-muted">Location / Platform (optional)</label>
                  <input
                    value={form.locationOrPlatform}
                    onChange={(e) => setForm({ ...form, locationOrPlatform: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted">Available Seats (optional)</label>
                  <input
                    type="number"
                    min="0"
                    value={form.availableSeats}
                    onChange={(e) => setForm({ ...form, availableSeats: e.target.value })}
                    className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted">Short Description (optional)</label>
                <input
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted">Full Description (optional)</label>
                <textarea
                  rows={3}
                  value={form.fullDescription}
                  onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
                  className="mt-1 w-full rounded border border-forest/25 px-3 py-2"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-forest">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                />
                Publish on Public Website
              </label>

              <div className="flex justify-end gap-3 border-t border-forest/10 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline">
                  Cancel
                </button>
                <button type="submit" disabled={saving || uploader.isBusy} className="btn-primary">
                  {saving ? 'Saving...' : uploader.isBusy ? 'Uploading image...' : 'Save Yoga Class'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete or Archive Class?"
        message={`If "${deleteTarget?.title}" has existing registrations, it will be archived and unpublished; otherwise it will be deleted.`}
        confirmLabel="Confirm"
        danger
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

