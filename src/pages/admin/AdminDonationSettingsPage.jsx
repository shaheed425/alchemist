import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import { ConfirmModal } from '../../components/common/ConfirmModal.jsx';
import { useAsyncImageUpload } from '../../hooks/useAsyncImageUpload.js';
import { AsyncImageUploadField } from '../../components/admin/AsyncImageUploadField.jsx';

export function AdminDonationSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [accountHolderName, setAccountHolderName] = useState('');
  const [upiId, setUpiId] = useState('');
  const [paymentInstructions, setPaymentInstructions] = useState('');
  const [donationsEnabled, setDonationsEnabled] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [qrImageUrl, setQrImageUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const qrUploader = useAsyncImageUpload({ folder: 'donation-qr', maxWidth: 1000 });

  useEffect(() => {
    adminApi.getDonationSettings().then((d) => {
      const s = d.settings;
      setSettings(s);
      setAccountHolderName(s.accountHolderName || '');
      setUpiId(s.upiId || '');
      setPaymentInstructions(s.paymentInstructions || '');
      setDonationsEnabled(Boolean(s.donationsEnabled));
      setIsActive(Boolean(s.isActive));
      setQrImageUrl(s.qrImageUrl || '');
      qrUploader.reset(s.qrImageUrl || '');
    });
  }, []);

  const executeSave = async () => {
    if (qrUploader.isBusy) {
      setErr('Please wait for the QR image upload to finish.');
      return;
    }
    setSaving(true);
    setMsg('');
    setErr('');
    try {
      const fd = new FormData();
      fd.append('accountHolderName', accountHolderName);
      fd.append('upiId', upiId);
      fd.append('paymentInstructions', paymentInstructions);
      fd.append('donationsEnabled', String(donationsEnabled));
      fd.append('isActive', String(isActive));
      const finalQrUrl = qrUploader.uploadedUrl || qrImageUrl.trim();
      if (finalQrUrl) {
        fd.append('qrImageUrl', finalQrUrl);
      }

      const res = await adminApi.updateDonationSettings(fd);
      setSettings(res.settings);
      setQrImageUrl(res.settings.qrImageUrl || '');
      qrUploader.reset(res.settings.qrImageUrl || '');
      setMsg('Donation QR settings updated and live.');
    } catch (error) {
      setErr(error.response?.data?.message || 'Failed to update settings.');
    } finally {
      setSaving(false);
      setConfirmOpen(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (qrUploader.isBusy) {
      setErr('Please wait for the QR image upload to finish.');
      return;
    }
    if (isActive && (qrUploader.uploadedUrl !== settings?.qrImageUrl || !settings?.isActive)) {
      setConfirmOpen(true);
    } else {
      executeSave();
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest">Donation Settings</h1>
        <p className="mt-1 text-sm text-muted">
          Upload and manage the active UPI QR code displayed to donors on Step 7.
        </p>
        {settings?.updatedAt && (
          <p className="mt-1 text-xs text-muted">
            Last updated: {new Date(settings.updatedAt).toLocaleString('en-IN')}
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-forest/15 bg-white p-6 shadow-sm"
      >
        {msg && (
          <div className="rounded border border-leaf/30 bg-ivory px-4 py-2.5 text-xs text-forest">
            {msg}
          </div>
        )}
        {err && (
          <div className="rounded border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
            {err}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <AsyncImageUploadField
              label="UPI QR Code"
              uploader={qrUploader}
              previewAspectClass="h-56"
            />
            <input
              type="url"
              placeholder="Or QR Image URL (https://...)"
              value={qrUploader.uploadedUrl || qrImageUrl}
              onChange={(e) => {
                const val = e.target.value;
                setQrImageUrl(val);
                qrUploader.reset(val.trim());
              }}
              className="w-full rounded border border-forest/25 px-3 py-1.5 text-xs"
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-muted">
                Verified Account Holder Name
              </label>
              <input
                type="text"
                required
                value={accountHolderName}
                onChange={(e) => setAccountHolderName(e.target.value)}
                className="mt-1 w-full rounded border border-forest/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-muted">
                UPI ID (Optional, enables mobile UPI deep link)
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="foundation@bank"
                className="mt-1 w-full rounded border border-forest/25 px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-forest">
                <input
                  type="checkbox"
                  checked={donationsEnabled}
                  onChange={(e) => setDonationsEnabled(e.target.checked)}
                />
                Enable Public Donations
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-forest">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />
                Activate This QR Configuration
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-muted">
            Payment Instructions for Donors
          </label>
          <textarea
            rows={3}
            value={paymentInstructions}
            onChange={(e) => setPaymentInstructions(e.target.value)}
            className="mt-1 w-full rounded border border-forest/25 px-3 py-2 text-sm"
          />
        </div>

        <div className="flex justify-end border-t border-forest/10 pt-4">
          <button type="submit" disabled={saving || qrUploader.isBusy} className="btn-primary">
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : qrUploader.isBusy ? 'Uploading QR...' : 'Save Donation Settings'}
          </button>
        </div>
      </form>

      <ConfirmModal
        open={confirmOpen}
        title="Activate New QR Configuration?"
        message="This QR code and UPI configuration will immediately become live on the public donation checkout."
        confirmLabel="Confirm & Activate"
        loading={saving}
        onConfirm={executeSave}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}

