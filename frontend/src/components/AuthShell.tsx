import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Brand } from './Brand';

export default function AuthShell({
  title,
  subtitle,
  asideTitle,
  asidePoints,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  asideTitle: string;
  asidePoints: string[];
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ink-50 lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      <aside className="relative hidden overflow-hidden bg-teal-950 p-10 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-50" aria-hidden />
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-brand-700/30 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
        </div>
        <div className="relative">
          <Brand inverted />
        </div>
        <div className="relative mt-auto max-w-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-300">Why HireLens</p>
          <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] text-white">
            {asideTitle}
          </h2>
          <ul className="mt-6 space-y-3.5 text-[13px] leading-relaxed text-teal-100">
            {asidePoints.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-teal-300 text-teal-950">
                  <Check className="h-2.5 w-2.5" aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <a
            href="http://localhost:8080/swagger-ui.html"
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-300 hover:underline"
          >
            Explore the API reference
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <p className="mt-8 text-[11px] text-teal-400">
            Resume analysis is automated and always requires human review.
          </p>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col">
        <div className="container-page flex h-14 items-center justify-between">
          <div className="lg:hidden">
            <Brand />
          </div>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-500 transition-colors hover:text-ink-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            Back to site
          </Link>
        </div>
        <div className="flex flex-1 items-start justify-center px-5 pb-16 pt-8 sm:pt-14">
          <div className="w-full max-w-sm">
            <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-ink-950 sm:text-[32px]">{title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-sm text-ink-600">{footer}</div>}
          </div>
        </div>
      </main>
    </div>
  );
}
