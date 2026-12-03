import { useEffect, useState, type ReactNode } from 'react';
import { cn } from './ui';

/**
 * Fetches an authenticated binary resource (candidate photo, company logo) with the
 * JWT attached by the axios instance, then renders it from an object URL. Plain
 * <img src> cannot carry the Authorization header, so this keeps private media private.
 */
export default function AuthedImage({
  loader,
  alt,
  className,
  fallback,
}: {
  loader: () => Promise<Blob>;
  alt: string;
  className?: string;
  fallback?: ReactNode;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    setUrl(null);
    setFailed(false);

    loader()
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [loader]);

  if (failed || (!url && fallback)) {
    return <>{fallback ?? null}</>;
  }

  if (!url) {
    return <div className={cn('animate-pulse rounded-xl bg-ink-100', className)} aria-hidden />;
  }

  return <img src={url} alt={alt} className={className} />;
}
