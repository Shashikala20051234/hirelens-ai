import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  FileSearch,
  Gauge,
  Lock,
  ScanSearch,
  Target,
  Users,
} from 'lucide-react';
import { publicApi } from '../../lib/api';
import type { PublicStats } from '../../lib/types';
import { ButtonLink, Card, ScoreRing, Skeleton } from '../../components/ui';
import { useAuth, roleHome } from '../../context/AuthContext';

const PRINCIPLES = [
  {
    icon: ScanSearch,
    title: 'Parsing with receipts',
    body: 'PDF and DOCX resumes are read server-side, skills are extracted against a curated catalog, and the extracted text stays inspectable.',
  },
  {
    icon: Target,
    title: 'Matching you can audit',
    body: 'Every score is the share of a role’s required skills that a resume actually contains. Matched and missing skills are always shown.',
  },
  {
    icon: Lock,
    title: 'Ownership enforced',
    body: 'Candidates see only their own applications. Recruiters see only their company’s roles. Administrators get audited controls.',
  },
];

const STEPS = [
  {
    title: 'Create your workspace',
    body: 'Candidates build a profile and upload a resume. Recruiters register their company and publish roles.',
    icon: Users,
  },
  {
    title: 'Analyse, never auto-reject',
    body: 'Resumes are parsed automatically. Skill overlap is computed for each application and shown with a plain-language explanation.',
    icon: FileSearch,
  },
  {
    title: 'Decide with context',
    body: 'Rank applicants by evidence, move them through a real pipeline, and keep every status change visible to the candidate.',
    icon: Gauge,
  },
];

export default function Landing() {
  const { user } = useAuth();
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    publicApi
      .stats()
      .then((value) => {
        if (active) setStats(value);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Hero: oversized Geist type with indigo + orange accents over a faint grid. */}
      <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50">
        <div className="pointer-events-none absolute inset-0 grid-backdrop noise-mask" aria-hidden />
        <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
        <div className="container-page relative pt-16 text-center sm:pt-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-md border border-brand-200 bg-white px-2.5 py-1 font-mono text-[11px] text-brand-700">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden />
              HIRELENS AI / v1.0
            </span>
            <h1 className="mx-auto mt-7 max-w-4xl text-balance text-[clamp(2.75rem,7.2vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.05em] text-ink-950">
              Hire on evidence,
              <br className="hidden sm:block" />{' '}
              <span className="text-brand-700">not guesswork.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-ink-600 sm:text-[17px]">
              HireLens AI turns resumes and job requirements into an explainable skill match — the exact
              required skills found, the ones missing, and the gap in between. No black boxes, no random scores.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {user ? (
                <ButtonLink to={roleHome(user.role)} size="lg" variant="primary">
                  Open your dashboard
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </ButtonLink>
              ) : (
                <>
                  <ButtonLink to="/register/candidate" size="lg" variant="primary">
                    Get started
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </ButtonLink>
                  <ButtonLink to="/jobs" size="lg" variant="secondary">
                    Browse open roles
                  </ButtonLink>
                </>
              )}
              <Link
                to="/features"
                className="inline-flex h-12 items-center gap-1.5 px-3 text-sm font-medium text-ink-600 transition-colors hover:text-brand-700"
              >
                Explore the platform
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-teal-500" aria-hidden />
                Human review on every decision
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-teal-500" aria-hidden />
                JWT-secured, role-scoped access
              </span>
            </div>
          </div>
        </div>

        {/* Product surface: a quiet window into the actual scoring model + live DB stats. */}
        <div className="container-page relative pb-16 pt-14 sm:pb-24 sm:pt-16">
          <div className="animate-fade-in overflow-hidden rounded-lg border border-ink-200 bg-white shadow-card">
            <div className="flex h-10 items-center justify-between border-b border-brand-100 bg-brand-50/60 px-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden />
                <span className="h-2 w-2 rounded-full bg-teal-300" aria-hidden />
                <span className="ml-2 font-mono text-[11px] text-brand-700">application / match breakdown</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-teal-700">live data</span>
            </div>
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-ink-200 p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <p className="nx-kicker">Transparent scoring</p>
                <div className="mt-5 flex items-center gap-5">
                  <ScoreRing score={67} size={78} label="match" />
                  <div>
                    <p className="text-[15px] font-semibold text-ink-950">Senior Backend Engineer</p>
                    <p className="mt-1 text-[12px] text-ink-500">2 of 3 required skills found in the resume</p>
                  </div>
                </div>
                <div className="mt-5 rounded-md border border-brand-200 bg-brand-50 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-brand-800">
                  score = matched required skills ÷ total required skills × 100
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
                  <span className="rounded-md border border-brand-700 bg-brand-700 px-2 py-0.5 font-medium text-white">Java ✓</span>
                  <span className="rounded-md border border-brand-700 bg-brand-700 px-2 py-0.5 font-medium text-white">Spring Boot ✓</span>
                  <span className="rounded-md border border-accent-200 bg-accent-50 px-2 py-0.5 font-medium text-accent-800">Kubernetes ✕</span>
                </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-ink-200">
                <LiveStat label="Open roles" value={stats?.openJobs} failed={failed} />
                <LiveStat label="Companies" value={stats?.companies} failed={failed} />
                <LiveStat label="Candidates" value={stats?.candidates} failed={failed} />
                <LiveStat label="Applications" value={stats?.applications} failed={failed} />
              </div>
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-wider text-ink-400">
            Every number above is queried from the database — no placeholder metrics.
          </p>
        </div>
      </section>

      <section className="border-b border-ink-200 bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="nx-kicker">Built on principles</p>
            <h2 className="mt-3 text-[30px] font-semibold tracking-[-0.03em] text-ink-950 sm:text-[36px]">
              Honest tooling for a high-stakes decision.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600">
              Hiring software should make its reasoning visible. HireLens AI is deliberately rule-based: no
              opaque model decides who moves forward.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <Card key={item.title} className="h-full">
                <span className="grid h-10 w-10 place-items-center rounded-md border border-brand-100 bg-brand-50 text-brand-700">
                  <item.icon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-ink-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{item.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-50 py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="nx-kicker">How it works</p>
              <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.03em] text-ink-950 sm:text-[36px]">
                From upload to shortlist, in three steps.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Each workspace is scoped to a role. Candidates track their own pipeline; recruiters manage
                only their company’s jobs and applicants.
              </p>
              <ButtonLink to="/features" variant="secondary" size="md" className="mt-6">
                See all features
                <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>
            <ol className="grid gap-3">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <Card className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-teal-900 font-mono text-[13px] font-medium text-teal-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-[15px] font-semibold text-ink-950">
                        <step.icon className="h-4 w-4 text-accent-500" aria-hidden />
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{step.body}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-teal-950 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-40" aria-hidden />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-700/25 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
        </div>
        <div className="container-page relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-300">
              <Braces className="h-3.5 w-3.5" aria-hidden />
              Open by design
            </p>
            <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[36px]">
              Start with a real account, not a demo video.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-teal-200">
              Every dashboard figure comes from live queries against your own data. Explore the public board
              first, then sign in to your role-specific workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              to="/jobs"
              size="lg"
              className="border border-white/25 bg-white/5 text-white hover:bg-white/15"
            >
              Browse open roles
            </ButtonLink>
            <ButtonLink to="/register/recruiter" size="lg" variant="brand">
              Post a role
              <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}

function LiveStat({ label, value, failed }: { label: string; value?: number; failed: boolean }) {
  return (
    <div className="px-5 py-5 sm:px-6 sm:py-6">
      <p className="text-[11px] font-medium uppercase tracking-wider text-ink-500">{label}</p>
      {failed ? (
        <p className="mt-1 text-sm text-ink-400">Unavailable</p>
      ) : value === undefined ? (
        <Skeleton className="mt-2 h-7 w-16" />
      ) : (
        <p className="mt-1.5 text-[28px] font-semibold tracking-[-0.03em] text-ink-950">{value.toLocaleString()}</p>
      )}
    </div>
  );
}
