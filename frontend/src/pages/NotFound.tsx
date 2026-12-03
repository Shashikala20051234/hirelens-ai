import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { ButtonLink, EmptyState } from '../components/ui';
import { useAuth, roleHome } from '../context/AuthContext';

export default function NotFound() {
  const { user } = useAuth();
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-ink-50 px-5 py-16">
      <div className="w-full max-w-lg">
        <p className="mb-3 text-center font-display text-6xl font-semibold text-ink-200">404</p>
        <EmptyState
          icon={<Compass className="h-6 w-6" />}
          title="This page does not exist"
          description="The link may be outdated, or the role or record may have been removed."
          action={
            <div className="flex flex-wrap justify-center gap-2.5">
              <ButtonLink to={user ? roleHome(user.role) : '/'} variant="primary" size="md">
                {user ? 'Open dashboard' : 'Back to home'}
              </ButtonLink>
              <Link
                to="/jobs"
                className="inline-flex h-10 items-center rounded-xl border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-800 transition hover:bg-ink-50"
              >
                Browse open roles
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
