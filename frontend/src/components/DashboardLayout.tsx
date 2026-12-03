import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  FileText,
  Files,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  ShieldCheck,
  Target,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import { Brand } from './Brand';
import { cn } from './ui';
import { useAuth, roleHome } from '../context/AuthContext';
import { initials } from '../lib/format';

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
  end?: boolean;
}

const NAV: Record<string, { label: string; items: NavItem[] }> = {
  CANDIDATE: {
    label: 'Candidate workspace',
    items: [
      { to: '/candidate/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
      { to: '/candidate/jobs', label: 'Browse jobs', icon: <Briefcase className="h-4 w-4" /> },
      { to: '/candidate/applications', label: 'My applications', icon: <FileText className="h-4 w-4" /> },
      { to: '/candidate/skill-gap', label: 'Skill gap', icon: <Target className="h-4 w-4" /> },
      { to: '/candidate/resumes', label: 'Resumes', icon: <Files className="h-4 w-4" /> },
      { to: '/candidate/profile', label: 'My profile', icon: <UserRound className="h-4 w-4" /> },
    ],
  },
  RECRUITER: {
    label: 'Recruiter workspace',
    items: [
      { to: '/recruiter/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
      { to: '/recruiter/jobs', label: 'Manage jobs', icon: <Briefcase className="h-4 w-4" />, end: true },
      { to: '/recruiter/jobs/new', label: 'Create job', icon: <PlusCircle className="h-4 w-4" /> },
      { to: '/recruiter/analytics', label: 'Recruitment analytics', icon: <BarChart3 className="h-4 w-4" /> },
      { to: '/recruiter/company', label: 'Company profile', icon: <Building2 className="h-4 w-4" /> },
    ],
  },
  ADMIN: {
    label: 'Administration',
    items: [
      { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
      { to: '/admin/users', label: 'User management', icon: <Users className="h-4 w-4" /> },
      { to: '/admin/jobs', label: 'Job moderation', icon: <Briefcase className="h-4 w-4" /> },
      { to: '/admin/analytics', label: 'Platform analytics', icon: <BarChart3 className="h-4 w-4" /> },
    ],
  },
};

const ROLE_NAMES: Record<string, string> = {
  CANDIDATE: 'Candidate',
  RECRUITER: 'Recruiter',
  ADMIN: 'Administrator',
};

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  if (!user) return null;
  const config = NAV[user.role] ?? NAV.CANDIDATE;

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-14 items-center border-b border-ink-200 px-5">
        <Brand to={roleHome(user.role)} />
      </div>
      <div className="px-3 pt-6">
        <p className="px-2 nx-kicker">{config.label}</p>
        <nav className="mt-3 flex flex-col gap-0.5" aria-label="Workspace">
          {config.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-ink-600 hover:bg-brand-50/70 hover:text-brand-800',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute bottom-1.5 left-0 top-1.5 w-0.5 rounded-full bg-brand-700" aria-hidden />}
                  {item.icon}
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="mt-auto border-t border-ink-200 p-3">
        <Link
          to="/jobs"
          className="flex items-center justify-between rounded-md px-3 py-2 text-[13px] text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-800"
        >
          Public job board
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
        <div className="mt-2 flex items-center gap-3 rounded-md border border-ink-200 p-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-teal-900 text-[11px] font-semibold text-teal-200">
            {initials(user.fullName)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink-900">{user.fullName}</p>
            <p className="truncate text-[11px] text-ink-500">{ROLE_NAMES[user.role]}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md p-1.5 text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-900"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        {user.role === 'ADMIN' && (
          <p className="mt-3 flex items-center gap-1.5 px-1 text-[11px] text-ink-500">
            <ShieldCheck className="h-3 w-3 text-brand-700" aria-hidden />
            Elevated permissions active
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] border-r border-ink-200 bg-white lg:block">{sidebar}</aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-ink-950/30 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 h-full w-[280px] border-r border-ink-200 bg-white shadow-lift animate-fade-in">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-md text-ink-400 hover:bg-ink-100 hover:text-ink-900"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-ink-200 bg-ink-50/85 px-4 backdrop-blur-xl sm:px-6">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="grid h-8 w-8 place-items-center rounded-md border border-ink-200 bg-white text-ink-700 lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2 text-[13px]">
            <span className="text-ink-400">Workspace</span>
            <span className="text-ink-300">/</span>
            <span className="truncate font-medium text-ink-900">{ROLE_NAMES[user.role]}</span>
          </div>
          <span className="hidden text-xs text-ink-500 sm:block">{user.email}</span>
          <span className="grid h-7 w-7 place-items-center rounded-md bg-teal-900 text-[10px] font-semibold text-teal-200 sm:hidden">
            {initials(user.fullName)}
          </span>
        </header>
        <main className="mx-auto w-full max-w-[1180px] px-4 py-7 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
