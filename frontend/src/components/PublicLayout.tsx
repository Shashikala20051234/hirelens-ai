import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Brand } from './Brand';
import { buttonClasses, ButtonLink, cn } from './ui';
import { useAuth, roleHome } from '../context/AuthContext';

const NAV_ITEMS = [
  { to: '/features', label: 'Features' },
  { to: '/jobs', label: 'Open roles' },
  { to: '/about', label: 'About' },
];

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return cn(
    'relative py-1 text-[13px] font-medium transition-colors',
    isActive ? 'text-brand-800' : 'text-ink-500 hover:text-brand-700',
    isActive && 'after:absolute after:-bottom-[3px] after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-brand-700',
  );
}

export default function PublicLayout() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-ink-50">
      <header className="sticky top-0 z-40 border-b border-ink-200 bg-ink-50/85 backdrop-blur-xl">
        <div className="h-0.5 bg-gradient-to-r from-brand-700 via-accent-500 to-teal-300" aria-hidden />
        <div className="container-page flex h-14 items-center justify-between gap-4">
          <Brand />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
            <a
              href="http://localhost:8080/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 py-1 text-[13px] font-medium text-ink-500 transition-colors hover:text-brand-700"
            >
              API reference
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            </a>
          </nav>
          <div className="hidden items-center gap-4 md:flex">
            {user ? (
              <ButtonLink to={roleHome(user.role)} variant="primary" size="sm">
                Open dashboard
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </ButtonLink>
            ) : (
              <>
                <Link to="/login" className="text-[13px] font-medium text-ink-700 transition-colors hover:text-brand-700">
                  Sign In
                </Link>
                <ButtonLink to="/register/candidate" variant="primary" size="sm">
                  Get Started
                </ButtonLink>
              </>
            )}
          </div>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-md border border-ink-200 bg-white text-ink-700 md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t border-ink-200 bg-white px-5 py-4 md:hidden animate-fade-in">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.to} to={item.to} className="rounded-md px-2 py-2 text-sm font-medium text-ink-700 hover:bg-ink-100 hover:text-ink-950">
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-ink-200 pt-4">
              {user ? (
                <ButtonLink to={roleHome(user.role)} variant="primary" size="md">
                  Open dashboard
                </ButtonLink>
              ) : (
                <>
                  <Link to="/login" className={buttonClasses('secondary', 'md')}>
                    Sign In
                  </Link>
                  <ButtonLink to="/register/candidate" variant="primary" size="md">
                    Get Started
                  </ButtonLink>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink-200 bg-white">
        <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink-500">
              A hiring workspace built on transparent skill matching. Every score is explainable, and every
              shortlist stays in human hands.
            </p>
          </div>
          <FooterColumn title="Platform">
            <FooterLink to="/features">Features</FooterLink>
            <FooterLink to="/jobs">Open roles</FooterLink>
            <FooterLink to="/register/candidate">For candidates</FooterLink>
            <FooterLink to="/register/recruiter">For recruiters</FooterLink>
          </FooterColumn>
          <FooterColumn title="Company">
            <FooterLink to="/about">About</FooterLink>
            <FooterLink to="/about#principles">Principles</FooterLink>
            <FooterLink to="/about#security">Security</FooterLink>
          </FooterColumn>
          <FooterColumn title="Account">
            <FooterLink to="/login">Sign in</FooterLink>
            <FooterLink to="/register/candidate">Create account</FooterLink>
            <a
              href="http://localhost:8080/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="text-[13px] text-ink-500 transition-colors hover:text-brand-700"
            >
              API reference
            </a>
          </FooterColumn>
        </div>
        <div className="border-t border-ink-200">
          <div className="container-page flex flex-col items-start justify-between gap-2 py-5 text-[11px] text-ink-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} HireLens AI. Built as a full-stack engineering project.</p>
            <p>Resume analysis is automated and always requires human review.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 nx-kicker">{title}</p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="text-[13px] text-ink-500 transition-colors hover:text-brand-700">
      {children}
    </Link>
  );
}
