import { Link } from 'react-router-dom';
import { cn } from './ui';

/** Geometric prism mark on a deep-teal tile with a warm orange highlight. */
export function BrandMark({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span
      className={cn(
        'relative grid h-8 w-8 shrink-0 place-items-center rounded-md',
        inverted ? 'bg-white' : 'bg-teal-900',
        className,
      )}
      aria-hidden
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
        <path d="M12 3.5 21.5 20H2.5L12 3.5Z" fill={inverted ? '#0c1818' : 'white'} />
        <path d="M12 10.2 16.8 18H7.2L12 10.2Z" fill={inverted ? 'white' : '#6cd890'} />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent-500 ring-2 ring-white" />
    </span>
  );
}

export function Brand({ to = '/', inverted = false }: { to?: string; inverted?: boolean }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2" aria-label="HireLens AI home">
      <BrandMark inverted={inverted} />
      <span
        className={cn(
          'text-[15px] font-semibold tracking-[-0.02em]',
          inverted ? 'text-white' : 'text-ink-950',
        )}
      >
        HireLens<span className={inverted ? 'text-teal-300' : 'text-brand-700'}> / AI</span>
      </span>
    </Link>
  );
}
