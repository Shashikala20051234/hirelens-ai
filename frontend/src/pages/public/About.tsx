import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Lock, Scale, ShieldCheck } from 'lucide-react';
import { ButtonLink, Card } from '../../components/ui';

const PRINCIPLES = [
  {
    icon: Scale,
    title: 'Transparency over theatre',
    body: 'Scores are arithmetic, not vibes. The platform shows exactly which required skills were found, which were missing, and which extra skills a candidate brings.',
  },
  {
    icon: HeartHandshake,
    title: 'Humans keep the decision',
    body: 'No application is auto-rejected and no candidate is auto-hired. A recruiter moves every application through the pipeline deliberately.',
  },
  {
    icon: Lock,
    title: 'Least privilege by default',
    body: 'Candidates are scoped to their own records. Recruiters are scoped to their company. Administrators have explicit, separate controls.',
  },
  {
    icon: ShieldCheck,
    title: 'Data you can inspect',
    body: 'Uploaded resumes store their extracted text, so analysis is reproducible. Files are served through authenticated endpoints, never public URLs.',
  },
];

export default function About() {
  return (
    <div className="bg-ink-50">
      <section className="border-b border-ink-200/70 bg-white">
        <div className="container-page py-16">
          <p className="nx-kicker">About HireLens AI</p>
          <h1 className="mt-2 max-w-3xl text-balance text-4xl font-semibold leading-tight text-ink-950">
            A recruitment workspace that shows its work.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600">
            HireLens AI is a full-stack engineering project: a Spring Boot API, PostgreSQL schema and React
            client built to demonstrate real skill matching, strict authorization and honest analytics.
          </p>
        </div>
      </section>

      <section id="principles" className="container-page py-14">
        <h2 className="text-2xl font-semibold text-ink-950">What we optimise for</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <Card key={item.title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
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

      <section id="security" className="border-y border-ink-200/70 bg-white py-14">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-ink-950">Security model</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              Authentication uses signed JWTs with role claims. Every controller re-checks ownership against
              the database rather than trusting the client.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ink-700">
              {[
                'BCrypt password hashing with a minimum password policy.',
                'Role-based request matchers for candidate, recruiter and admin routes.',
                'Company-scoped recruiter access to jobs, applicants and resumes.',
                'Upload validation on type, extension and magic bytes.',
                'Uniform JSON error bodies that never leak stack traces.',
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink-950">What this is not</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              HireLens AI does not call a paid AI provider, does not rank people with an opaque model, and
              does not promise a perfect fit. The matching engine is a deterministic rule-based overlap of a
              curated skill catalog.
            </p>
            <div className="mt-5 rounded-2xl border border-accent-200 bg-accent-50 p-5">
              <p className="text-sm font-semibold text-accent-900">Analysis needs human review</p>
              <p className="mt-1.5 text-sm leading-relaxed text-accent-800">
                Extracted skills can miss synonyms or context. Treat every score as a starting point for
                reading the resume, not a verdict about a person.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to="/register/candidate" size="md" variant="primary">
                Create a candidate account
              </ButtonLink>
              <Link to="/jobs" className="inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-ink-700 transition hover:bg-ink-100">
                Browse roles
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
