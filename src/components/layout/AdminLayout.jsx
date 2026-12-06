import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Images,
  CalendarDays,
  Camera,
  Flower2,
  ClipboardList,
  HeartHandshake,
  QrCode,
  KeyRound,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { adminApi } from '../../api/adminApi.js';
import { Logo } from '../common/Logo.jsx';
import { Seo } from '../common/Seo.jsx';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/carousel', label: 'Homepage Carousel', icon: Images },
  { to: '/admin/upcoming-programs', label: 'Upcoming Programs', icon: CalendarDays },
  { to: '/admin/gallery', label: 'Gallery', icon: Camera },
  { to: '/admin/yoga-classes', label: 'Yoga Classes', icon: Flower2 },
  { to: '/admin/yoga-registrations', label: 'Yoga Registrations', icon: ClipboardList },
  { to: '/admin/donations', label: 'Donations', icon: HeartHandshake },
  { to: '/admin/donation-settings', label: 'Donation Settings', icon: QrCode },
];

export function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    if (newPassword.length < 8) {
      setPwErr('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwErr('New passwords do not match.');
      return;
    }
    setPwSaving(true);
    try {
      const res = await adminApi.changePassword({ currentPassword, newPassword });
      setPwMsg(res.message || 'Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setPwOpen(false);
        setPwMsg('');
      }, 900);
    } catch (err) {
      setPwErr(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setPwSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-forest text-white">
      <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
        <Link to="/admin/dashboard" onClick={() => setSidebarOpen(false)}>
          <Logo lightText className="h-9 w-9" />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded p-1 text-white/70 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gold text-ink'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="space-y-2 border-t border-white/15 p-4">
        <div className="mb-3 text-xs text-white/70">
          <div className="font-medium text-white">{admin?.name}</div>
          <div className="truncate">{admin?.email}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            setPwMsg('');
            setPwErr('');
            setPwOpen(true);
            setSidebarOpen(false);
          }}
          className="flex w-full items-center gap-2 rounded-md border border-white/20 px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
        >
          <KeyRound className="h-4 w-4" />
          Change Password
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-md border border-white/20 px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-ivory text-ink">
      <Seo title="Admin Portal" noIndex />
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0">{sidebarContent}</div>
          <div
            className="flex-1 bg-ink/50"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        <header className="flex h-16 items-center justify-between border-b border-forest/10 bg-white px-4 sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-forest/20 px-3 py-1.5 text-sm font-medium text-forest"
          >
            <Menu className="h-4 w-4" />
            Menu
          </button>
          <span className="text-sm font-semibold text-forest">Admin Portal</span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {pwOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-forest/15 bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-forest">Change Admin Password</h2>
              <button
                type="button"
                onClick={() => setPwOpen(false)}
                className="rounded p-1 text-ink/60 hover:bg-forest/5 hover:text-forest"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {pwErr && (
                <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {pwErr}
                </div>
              )}
              {pwMsg && (
                <div className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                  {pwMsg}
                </div>
              )}

              <div>
                <label className="mb-1 block text-sm font-medium text-forest">
                  Current Password
                </label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full rounded-md border border-forest/20 px-3 py-2 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-forest">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-md border border-forest/20 px-3 py-2 text-sm focus:border-forest focus:outline-none"
                />
                <p className="mt-1 text-xs text-ink/60">Minimum 8 characters</p>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-forest">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-md border border-forest/20 px-3 py-2 text-sm focus:border-forest focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPwOpen(false)}
                  className="btn-outline px-4 py-2 text-sm"
                  disabled={pwSaving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary px-4 py-2 text-sm"
                  disabled={pwSaving}
                >
                  {pwSaving ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

