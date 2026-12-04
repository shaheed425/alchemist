import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Flower2,
  HeartHandshake,
  IndianRupee,
} from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';

export function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getDashboard()
      .then((d) => setStats(d.stats))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-sm text-muted">Loading dashboard metrics...</div>;
  }

  const cards = [
    {
      label: 'Total Verified Amount',
      value: `₹${(stats?.totalVerifiedAmount || 0).toLocaleString('en-IN')}`,
      icon: IndianRupee,
      note: 'Excludes pending/unverified',
    },
    {
      label: 'Verified Donations',
      value: stats?.verifiedDonations ?? 0,
      icon: CheckCircle2,
    },
    {
      label: 'Pending Verifications',
      value: stats?.pendingDonationVerifications ?? 0,
      icon: Clock,
    },
    {
      label: 'Total Donation Submissions',
      value: stats?.totalDonationSubmissions ?? 0,
      icon: HeartHandshake,
    },
    {
      label: 'Active Yoga Classes',
      value: stats?.activeYogaClasses ?? 0,
      icon: Flower2,
    },
    {
      label: 'Total Yoga Registrations',
      value: stats?.totalYogaRegistrations ?? 0,
      icon: ClipboardList,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-muted">
          Live database summary for donations, Yoga programmes, and homepage carousel.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ label, value, icon: Icon, note }) => (
          <div
            key={label}
            className="rounded-lg border border-forest/15 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                {label}
              </span>
              <Icon className="h-5 w-5 text-leaf" />
            </div>
            <div className="mt-3 font-serif text-3xl font-semibold text-forest">{value}</div>
            {note && <div className="mt-1 text-[11px] text-muted">{note}</div>}
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/admin/carousel" className="btn-outline justify-start">
          Manage Homepage Carousel
        </Link>
        <Link to="/admin/yoga-classes" className="btn-outline justify-start">
          Manage Yoga Classes
        </Link>
        <Link to="/admin/donations" className="btn-outline justify-start">
          Verify Donations
        </Link>
        <Link to="/admin/donation-settings" className="btn-outline justify-start">
          Update UPI QR Settings
        </Link>
      </div>
    </div>
  );
}

