import { useEffect, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';

export function AdminYogaRegistrationsPage() {
  const [registrations, setRegistrations] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    adminApi
      .getYogaRegistrations({ search, status })
      .then((d) => setRegistrations(d.registrations || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [status]);

  const handleStatusChange = async (id, nextStatus) => {
    await adminApi.updateYogaRegistrationStatus(id, nextStatus);
    load();
  };

  const exportUrl = `${import.meta.env.VITE_API_BASE_URL || '/api'}/admin/yoga/registrations?format=csv&search=${encodeURIComponent(
    search
  )}&status=${encodeURIComponent(status)}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest">Yoga Registrations</h1>
          <p className="mt-1 text-sm text-muted">
            Review participant registrations and update confirmation status.
          </p>
        </div>
        <a href={exportUrl} className="btn-outline text-xs">
          <Download className="h-4 w-4" />
          Export CSV
        </a>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <div className="relative w-full sm:flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="Search by participant or class name..."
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
          <option value="Confirmed">Confirmed</option>
          <option value="Waitlisted">Waitlisted</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <button type="button" onClick={load} className="btn-primary text-xs">
          Filter
        </button>
      </div>

      {loading ? (
        <div className="text-sm text-muted">Loading registrations...</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-forest/15 bg-white">
          <table className="min-w-full divide-y divide-forest/10 text-left text-sm">
            <thead className="bg-ivory text-xs font-semibold uppercase text-forest">
              <tr>
                <th className="px-4 py-3">Participant</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Class</th>
                <th className="px-4 py-3">Experience</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10">
              {registrations.map((r) => (
                <tr key={r._id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-medium text-forest">{r.fullName}</td>
                  <td className="px-4 py-3 text-xs text-muted">
                    <div>{r.mobileNumber}</div>
                    <div>{r.email}</div>
                  </td>
                  <td className="px-4 py-3 text-xs text-ink">
                    {r.yogaClass?.title || 'Archived Class'}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">{r.experienceLevel}</td>
                  <td className="px-4 py-3">
                    <select
                      value={r.registrationStatus}
                      onChange={(e) => handleStatusChange(r._id, e.target.value)}
                      className="rounded border border-forest/20 bg-ivory px-2 py-1 text-xs font-medium text-forest"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Waitlisted">Waitlisted</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">
                    {new Date(r.createdAt).toLocaleDateString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

