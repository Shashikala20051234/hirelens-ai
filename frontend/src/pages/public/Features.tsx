import {
  BarChart3,
  Briefcase,
  Building2,
  ClipboardList,
  FileText,
  Gauge,
  ShieldCheck,
  Target,
  UserRound,
} from 'lucide-react';
import { ButtonLink, Card } from '../../components/ui';

const GROUPS = [
  {
    title: 'For candidates',
    description: 'Understand your fit before you apply.',
    items: [
      { icon: FileText, title: 'Resume analysis', body: 'Upload PDF or DOCX resumes, keep multiple versions, and inspect exactly what was extracted.' },
      { icon: Target, title: 'Explainable match scores', body: 'See matched and missing required skills for every open role, with no invented percentages.' },
      { icon: ClipboardList, title: 'Application tracking', body: 'Follow every application through a real status pipeline and withdraw when circumstances change.' },
      { icon: Gauge, title: 'Skill gap intelligence', body: 'Find which skills appear most often in roles you are not yet matching, plus where to learn them.' },
    ],
  },
  {
    title: 'For recruiters',
    description: 'Run a structured, auditable pipeline.',
    items: [
      { icon: Briefcase, title: 'Job management', body: 'Create, edit, publish and close roles with structured required-skill sets and salary ranges.' },
      { icon: UserRound, title: 'Ranked applicants', body: 'Sort applicants by genuine skill overlap, then read the full profile and resume before deciding.' },
      { icon: ClipboardList, title: 'Pipeline stages', body: 'Move candidates from applied to reviewing, shortlisted, interview, offer and hire.' },
      { icon: BarChart3, title: 'Recruitment analytics', body: 'Track application volume, status mix, average match and per-job performance from live data.' },
    ],
  },
  {
    title: 'For administrators',
    description: 'Keep the platform healthy and accountable.',
    items: [
      { icon: ShieldCheck, title: 'User management', body: 'Review accounts by role and safely activate or deactivate access.' },
      { icon: Building2, title: 'Platform oversight', body: 'See companies, jobs and application volumes across the entire installation.' },
      { icon: BarChart3, title: 'Platform analytics', body: 'Follow user growth, job status distribution and hiring trends over time.' },
      { icon: Target, title: 'Skill demand', body: 'Understand which skills the marketplace actually asks for, based on open roles.' },
    ],
  },
];

export default function Features() {
  return (
    <div className="bg-ink-50">
      <section className="border-b border-ink-200/70 bg-white">
        <div className="container-page py-16">
          <p className="nx-kicker">Features</p>
          <h1 className="mt-2 max-w-3xl text-balance text-4xl font-semibold leading-tight text-ink-950">
            Everything each side of the hiring table actually needs.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600">
            Three focused workspaces, one shared source of truth. Every number you see is computed from the
            PostgreSQL database behind the API.
          </p>
        </div>
      </section>

      <div className="container-page space-y-12 py-14">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <div className="mb-5">
              <h2 className="text-2xl font-semibold text-ink-950">{group.title}</h2>
              <p className="mt-1 text-sm text-ink-600">{group.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {group.items.map((item) => (
                <Card key={item.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink-950">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.body}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-lg border border-teal-800 bg-teal-950 p-8 text-white sm:p-10">
          <h2 className="text-2xl font-semibold">Ready to see your own numbers?</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-teal-200">
            Create an account and the dashboards populate from your real profile, resumes and applications â€”
            nothing is pre-filled or simulated.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/register/candidate" variant="brand" size="md">
              Candidate sign-up
            </ButtonLink>
            <ButtonLink to="/register/recruiter" variant="secondary" size="md">
              Recruiter sign-up
            </ButtonLink>
          </div>
        </section>
      </div>
    </div>
  );
}
