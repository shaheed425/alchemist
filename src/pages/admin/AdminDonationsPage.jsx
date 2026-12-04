import { useEffect, useState } from 'react';
import { Download, Eye, Printer, Search, X } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import { FOUNDATION } from '../../data/foundation.js';

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function openReceiptWindow(d) {
  const win = window.open('', '_blank', 'width=900,height=720');
  if (!win) return;

  const amountFormatted = Number(d.amount || 0).toLocaleString('en-IN');
  const issuedDate = new Date(d.verifiedAt || d.updatedAt || d.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const origin = window.location.origin;
  const donorLine = [d.fullName, d.address].filter(Boolean).join(', ');
  const detailParts = [
    d.purpose || 'Donation',
    d.utrNumber ? `UTR: ${d.utrNumber}` : '',
    d.panNumber || d.maskedPan ? `PAN: ${d.panNumber || d.maskedPan}` : '',
  ].filter(Boolean);

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Receipt - ${escapeHtml(d.donationReference)}</title>
  <style>
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #18251e; margin: 0; padding: 28px; background: #f3f4f6; }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      border: 1.5px solid #d1d5db;
      border-radius: 6px;
      padding: 24px 30px 26px;
      box-shadow: 0 8px 28px rgba(0,0,0,0.08);
    }
    .top-grid {
      display: grid;
      grid-template-columns: 120px 1fr;
      gap: 16px;
      align-items: start;
    }
    .emblem-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      padding-top: 26px;
    }
    .emblem-wrap img {
      width: 108px;
      height: 108px;
      object-fit: contain;
      border-radius: 50%;
    }
    .top-right-col { display: flex; flex-direction: column; }
    .meta-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 6px;
    }
    .tamil-motto {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13.5px;
      font-weight: 700;
      color: #111827;
      padding-top: 14px;
    }
    .mini-seal {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      object-fit: cover;
    }
    .reg-details {
      text-align: right;
      font-size: 11px;
      font-weight: 700;
      line-height: 1.45;
      color: #111827;
    }
    .banners {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .banner {
      border-radius: 9px;
      padding: 5px 14px;
      text-align: center;
      color: #ffffff;
      font-weight: 700;
      letter-spacing: 0.4px;
    }
    .banner-red { background: #e31e24; font-size: 19px; letter-spacing: 0.6px; }
    .banner-blue { background: #008fd5; font-size: 15.5px; }
    .banner-green { background: #008b45; font-size: 15.5px; }
    .address-block {
      text-align: center;
      margin-top: 8px;
      font-size: 13px;
      line-height: 1.42;
      color: #18251e;
      font-weight: 500;
    }
    .no-date-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin: 10px 4px 8px;
      font-size: 15px;
      font-weight: 700;
    }
    .no-wrap { display: inline-flex; align-items: baseline; gap: 8px; }
    .no-val { color: #d61f26; font-size: 18px; font-weight: 800; letter-spacing: 0.5px; }
    .date-wrap { min-width: 190px; text-align: left; }
    .date-val { font-weight: 600; margin-left: 6px; }
    .body-box {
      border: 1.8px solid #18251e;
      border-radius: 12px;
      padding: 18px 20px 16px;
    }
    .line-label {
      font-size: 15px;
      font-weight: 700;
      color: #18251e;
      margin-bottom: 10px;
    }
    .dotted-line {
      border-bottom: 2px dotted #18251e;
      min-height: 26px;
      padding: 2px 6px 4px;
      font-size: 15px;
      font-weight: 600;
      color: #111827;
      margin-bottom: 14px;
    }
    .thanks-row {
      display: flex;
      align-items: flex-end;
      gap: 10px;
    }
    .thanks-row .dotted-line {
      flex: 1;
      margin-bottom: 0;
      font-size: 13.5px;
      font-weight: 500;
    }
    .thanks-text {
      font-size: 14.5px;
      font-weight: 700;
      color: #18251e;
      white-space: nowrap;
    }
    .bottom-row {
      margin-top: 16px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
    }
    .amount-red-frame {
      display: inline-flex;
      align-items: center;
      background: #e31e24;
      padding: 5px 8px 5px 5px;
      border-radius: 4px;
      gap: 6px;
    }
    .rupee-box {
      background: #ffffff;
      color: #18251e;
      font-size: 25px;
      font-weight: 700;
      width: 48px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 3px;
    }
    .amount-pill {
      background: #ffffff;
      color: #111827;
      min-width: 195px;
      height: 44px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      padding: 0 16px;
      font-size: 20px;
      font-weight: 800;
    }
    .signatures {
      display: flex;
      gap: 44px;
      font-size: 14px;
      font-weight: 700;
      color: #18251e;
      padding-bottom: 4px;
    }
    .actions {
      max-width: 820px;
      margin: 16px auto 0;
      display: flex;
      justify-content: flex-end;
      gap: 10px;
    }
    .actions button {
      background: #052d1b;
      color: #ffd21f;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    @media print {
      @page { size: landscape; margin: 10mm; }
      body { background: #fff; padding: 0; }
      .sheet { box-shadow: none; border: 1px solid #d1d5db; max-width: 100%; }
      .actions { display: none; }
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="top-grid">
      <div class="emblem-wrap">
        <img src="${origin}/logo.webp" alt="Academy of Alchemists Foundation Logo" />
      </div>

      <div class="top-right-col">
        <div class="meta-top">
          <div class="tamil-motto">
            <img class="mini-seal" src="${origin}/logo.webp" alt="" />
            <span>சித்தாஸ்ரம சங்கா</span>
            <img class="mini-seal" src="${origin}/logo.webp" alt="" />
          </div>
          <div class="reg-details">
            <div>PAN: ABFCA7258K</div>
            <div>CIN: U88900KL2026NPL103344</div>
            <div>Regd. U/S. 12A: ABFCA7258KE2026101</div>
            <div>Regd. U/S. 80G: ABFCA7258KF2026102</div>
          </div>
        </div>

        <div class="banners">
          <div class="banner banner-red">ACADEMY OF ALCHEMISTS FOUNDATION</div>
          <div class="banner banner-blue">அகாடமி ஆஃப் ஆல்கமிஸ்ட்ஸ் பவுண்டேஷன்</div>
          <div class="banner banner-green">एकेडमी ऑफ एल्केमिस्ट्स फाउंडेशन</div>
        </div>

        <div class="address-block">
          <div>12/585, Panamkukam House, Kuttur P. o,</div>
          <div>Near Valiyaparambu Arogya Kendra, Thrissur-13, Kerala.</div>
          <div>Mob: 9656278357 Email: academyofalchemists@gmail.com</div>
        </div>
      </div>
    </div>

    <div class="no-date-row">
      <div class="no-wrap">
        <span>No.</span>
        <span class="no-val">${escapeHtml(d.donationReference)}</span>
      </div>
      <div class="date-wrap">
        <span>Date:</span>
        <span class="date-val">${escapeHtml(issuedDate)}</span>
      </div>
    </div>

    <div class="body-box">
      <div class="line-label">Sri / Smt.</div>
      <div class="dotted-line">${escapeHtml(donorLine)}</div>
      <div class="thanks-row">
        <div class="dotted-line">${escapeHtml(detailParts.join(' • '))}</div>
        <div class="thanks-text">Received with Thanks.</div>
      </div>
    </div>

    <div class="bottom-row">
      <div class="amount-red-frame">
        <div class="rupee-box">₹</div>
        <div class="amount-pill">${escapeHtml(amountFormatted)}/-</div>
      </div>
      <div class="signatures">
        <span>Managing Director</span>
        <span>Receiver's Signature</span>
      </div>
    </div>
  </div>

  <div class="actions">
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}

export function AdminDonationsPage() {
  const [donations, setDonations] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [updating, setUpdating] = useState(false);

  const load = () => {
    setLoading(true);
    adminApi
      .getDonations({ search, status, from, to })
      .then((d) => setDonations(d.donations || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [status]);

  const handleStatusUpdate = async (id, nextStatus) => {
    setUpdating(true);
    try {
      const res = await adminApi.updateDonationStatus(id, {
        paymentStatus: nextStatus,
        rejectionReason: nextStatus === 'Rejected' ? rejectionReason : '',
      });
      setSelected(res.donation);
      setRejectionReason('');
      load();
    } finally {
      setUpdating(false);
    }
  };

  const exportUrl = `${import.meta.env.VITE_API_BASE_URL || '/api'}/admin/donations?format=csv&search=${encodeURIComponent(
    search
  )}&status=${encodeURIComponent(status)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(
    to
  )}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest">Donations</h1>
          <p className="mt-1 text-sm text-muted">
            Verify UPI UTR references against bank statements before marking Verified.
          </p>
        </div>
        <a href={exportUrl} className="btn-outline text-xs">
          <Download className="h-4 w-4" />
          Export Secure CSV (Masked PAN)
        </a>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="Search Ref, Name, Email, UTR..."
            className="w-full rounded-md border border-forest/20 bg-white py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-md border border-forest/20 bg-white px-3 py-2 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Submitted for Verification">Submitted for Verification</option>
          <option value="Verified">Verified</option>
          <option value="Rejected">Rejected</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="rounded-md border border-forest/20 bg-white px-3 py-2 text-sm"
        />
        <div className="flex gap-2">
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full rounded-md border border-forest/20 bg-white px-3 py-2 text-sm"
          />
          <button type="button" onClick={load} className="btn-primary text-xs">
            Go
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-sm text-muted">Loading donations...</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-forest/15 bg-white">
          <table className="min-w-full divide-y divide-forest/10 text-left text-sm">
            <thead className="bg-ivory text-xs font-semibold uppercase text-forest">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Donor</th>
                <th className="px-4 py-3">PAN Number</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">UTR</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10">
              {donations.map((d) => (
                <tr key={d._id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-forest">
                    {d.donationReference}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="font-medium text-ink">{d.fullName}</div>
                    <div className="text-muted">{d.mobileNumber}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink">
                    {d.panNumber || d.maskedPan}
                  </td>
                  <td className="px-4 py-3 font-semibold text-forest">
                    ₹{Number(d.amount).toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">
                    {d.utrNumber || '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-ivory px-2.5 py-0.5 text-xs font-medium text-forest">
                      {d.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      {d.paymentStatus === 'Verified' && (
                        <button
                          type="button"
                          onClick={() => openReceiptWindow(d)}
                          className="inline-flex items-center gap-1 rounded border border-gold bg-gold/20 px-2.5 py-1 text-xs font-semibold text-forest hover:bg-gold/35"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          Receipt
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelected(d)}
                        className="inline-flex items-center gap-1 rounded border border-forest/20 px-2.5 py-1 text-xs font-medium text-forest hover:bg-ivory"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Inspect
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-xl font-semibold text-forest">
                {selected.donationReference}
              </h2>
              <button type="button" onClick={() => setSelected(null)}>
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Donor</dt>
                <dd className="font-medium">{selected.fullName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Email</dt>
                <dd>{selected.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Mobile</dt>
                <dd>{selected.mobileNumber}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">PAN Number</dt>
                <dd className="font-mono">{selected.panNumber || selected.maskedPan}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Amount</dt>
                <dd className="font-bold text-forest">
                  ₹{Number(selected.amount).toLocaleString('en-IN')}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Purpose</dt>
                <dd>{selected.purpose}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">UTR Reference</dt>
                <dd className="font-mono">{selected.utrNumber || 'Not submitted'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Status</dt>
                <dd className="font-semibold text-forest">{selected.paymentStatus}</dd>
              </div>
            </dl>

            {selected.paymentScreenshotUrl && (
              <div className="mt-4">
                <div className="text-xs font-semibold uppercase text-muted">
                  Uploaded Payment Screenshot
                </div>
                <img
                  src={selected.paymentScreenshotUrl}
                  alt="Payment screenshot"
                  className="mt-2 max-h-56 w-auto rounded border border-forest/15 object-contain"
                />
              </div>
            )}

            <div className="mt-6 space-y-3 border-t border-forest/10 pt-4">
              {selected.paymentStatus === 'Verified' && (
                <button
                  type="button"
                  onClick={() => openReceiptWindow(selected)}
                  className="btn-gold w-full"
                >
                  <Printer className="h-4 w-4" />
                  Print / Download Official Receipt
                </button>
              )}
              <button
                type="button"
                disabled={updating}
                onClick={() => handleStatusUpdate(selected._id, 'Verified')}
                className="btn-primary w-full"
              >
                Mark as Verified (After Bank Check)
              </button>

              <div className="space-y-2">
                <input
                  type="text"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Rejection reason (required to reject)..."
                  className="w-full rounded border border-forest/25 px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  disabled={updating || !rejectionReason.trim()}
                  onClick={() => handleStatusUpdate(selected._id, 'Rejected')}
                  className="w-full rounded-md bg-red-700 px-4 py-2 text-xs font-medium text-white hover:bg-red-800 disabled:opacity-40"
                >
                  Reject Submission
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

