import { useEffect, useState } from 'react';
import { Search, ShieldCheck, UserCheck, UserX } from 'lucide-react';
import { adminApi, getErrorMessage } from '../../lib/api';
import type { PageResponse, Role, UserSummary } from '../../lib/types';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  Input,
  Paginator,
  Select,
  Skeleton,
} from '../../components/ui';
import { useToast } from '../../components/Toast';
import { useAuth } from '../../context/AuthContext';
import { formatDate, formatRelative } from '../../lib/format';

const PAGE_SIZE = 12;

export default function AdminUsersPage() {
  const toast = useToast();
  const { user: me } = useAuth();
  const [role, setRole] = useState<'' | Role>('');
  const [active, setActive] = useState<'' | 'true' | 'false'>('');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<PageResponse<UserSummary> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let activeRun = true;
    setLoading(true);
    setError(null);
    adminApi
      .users({
        role: role || undefined,
        active: active === '' ? undefined : active === 'true',
        query: search || undefined,
        page,
        size: PAGE_SIZE,
      })
      .then((response) => {
        if (activeRun) setData(response);
      })
      .catch((err) => {
        if (activeRun) setError(getErrorMessage(err, 'Could not load users.'));
      })
      .finally(() => {
        if (activeRun) setLoading(false);
      });
    return () => {
      activeRun = false;
    };
  }, [role, active, search, page, reloadKey]);

  const toggleActive = async (target: UserSummary) => {
    const next = !target.active;
    if (!next && !window.confirm(`Deactivate ${target.fullName}? They will be signed out and blocked from signing in.`)) {
      return;
    }
    setBusyId(target.id);
    try {
      await adminApi.setUserActive(target.id, next);
      toast.success(next ? 'User activated.' : 'User deactivated.');
      setReloadKey((key) => key + 1);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update this user.'));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1.5 nx-kicker">User management</p>
          <h1 className="text-2xl font-semibold text-ink-950 sm:text-[28px]">Accounts & access</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-600">
            Search accounts by name or email, filter by role and activation, then revoke or restore access.
          </p>
        </div>
        <ButtonLink to="/admin/jobs" variant="secondary" size="md">
          Review jobs
        </ButtonLink>
      </div>

      <Card className="mb-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_auto]">
          <form
            className="relative"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(0);
              setSearch(query.trim());
            }}
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
            <Input
              aria-label="Search users"
              placeholder="Name or email"
              className="pl-10"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
          <Select
            aria-label="Filter by role"
            value={role}
            onChange={(event) => {
              setRole(event.target.value as '' | Role);
              setPage(0);
            }}
          >
            <option value="">All roles</option>
            <option value="CANDIDATE">Candidates</option>
            <option value="RECRUITER">Recruiters</option>
            <option value="ADMIN">Administrators</option>
          </Select>
          <Select
            aria-label="Filter by active status"
            value={active}
            onChange={(event) => {
              setActive(event.target.value as '' | 'true' | 'false');
              setPage(0);
            }}
          >
            <option value="">Any status</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </Select>
          <Button
            variant="secondary"
            onClick={() => {
              setPage(0);
              setSearch(query.trim());
            }}
          >
            Search
          </Button>
        </div>
      </Card>

      {loading ? (
        <div className="space-y-2">
          {[0, 1, 2, 3].map((key) => (
            <Skeleton key={key} className="h-16" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      ) : !data || data.content.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" />}
          title="No users match those filters"
          description="Try a different role, status or search term."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setRole('');
                setActive('');
                setQuery('');
                setSearch('');
                setPage(0);
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-sm text-ink-600">
            {data.totalElements} account{data.totalElements === 1 ? '' : 's'}
          </p>
          <div className="surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm">
                <thead>
                  <tr className="border-b border-ink-200 bg-ink-50 text-left text-[11px] uppercase tracking-wide text-ink-500">
                    <th className="px-5 py-3 font-semibold">User</th>
                    <th className="px-3 py-3 font-semibold">Role</th>
                    <th className="px-3 py-3 font-semibold">Status</th>
                    <th className="px-3 py-3 font-semibold">Joined</th>
                    <th className="px-5 py-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {data.content.map((user) => (
                    <tr key={user.id} className="transition hover:bg-ink-50/60">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-teal-900 text-[11px] font-semibold text-teal-200">
                            {user.fullName
                              .split(' ')
                              .slice(0, 2)
                              .map((part) => part[0]?.toUpperCase())
                              .join('')}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-ink-900">
                              {user.fullName}
                              {me?.id === user.id && <span className="ml-1.5 text-[11px] text-ink-400">(you)</span>}
                            </p>
                            <p className="truncate text-xs text-ink-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <Badge tone={user.role === 'ADMIN' ? 'accent' : user.role === 'RECRUITER' ? 'info' : 'neutral'}>
                          {user.role === 'ADMIN' && <ShieldCheck className="h-3 w-3" aria-hidden />}
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-3 py-3.5">
                        <Badge tone={user.active ? 'brand' : 'danger'}>{user.active ? 'Active' : 'Inactive'}</Badge>
                      </td>
                      <td className="px-3 py-3.5 text-xs text-ink-600">
                        <p>{formatDate(user.createdAt)}</p>
                        <p className="text-ink-400">{user.createdAt ? formatRelative(user.createdAt) : ''}</p>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <Button
                          variant={user.active ? 'ghost' : 'secondary'}
                          size="sm"
                          className={user.active ? 'text-rose-600 hover:bg-rose-50' : ''}
                          loading={busyId === user.id}
                          disabled={me?.id === user.id && user.active}
                          onClick={() => toggleActive(user)}
                          title={me?.id === user.id && user.active ? 'You cannot deactivate yourself' : undefined}
                        >
                          {user.active ? (
                            <>
                              <UserX className="h-3.5 w-3.5" aria-hidden />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <UserCheck className="h-3.5 w-3.5" aria-hidden />
                              Activate
                            </>
                          )}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Paginator page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
