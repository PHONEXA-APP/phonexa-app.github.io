import type { ReactNode } from 'react';

/** Fondo común: degradado verde + imagen abstracta. */
export default function Screen({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`screen ${className}`}>{children}</div>;
}
