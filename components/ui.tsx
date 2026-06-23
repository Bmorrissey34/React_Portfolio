import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type ButtonLinkProps = ComponentPropsWithoutRef<'a'> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
};

export function ButtonLink({ variant = 'secondary', className = '', children, ...props }: ButtonLinkProps) {
  const variants = {
    primary: 'border-sky-300/60 bg-accent text-slate-950 hover:bg-sky-300',
    secondary: 'border-slate-500/30 bg-slate-400/10 text-slate-50 hover:border-sky-300/60 hover:bg-sky-400/10',
    ghost: 'border-slate-500/30 bg-transparent text-slate-50 hover:border-sky-300/60 hover:bg-sky-400/10',
  };

  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-lg border px-4 py-2 text-sm font-bold no-underline transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:ring-offset-2 focus:ring-offset-background sm:w-auto ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-sky-200">{eyebrow}</p>
      <h2 className="text-3xl font-extrabold leading-tight text-slate-50 sm:text-5xl">{title}</h2>
      {children ? <p className="mt-4 text-base leading-7 text-muted">{children}</p> : null}
    </div>
  );
}

export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`rounded-lg border border-slate-400/20 bg-gradient-to-b from-surface/95 to-slate-900/95 shadow-card ${className}`}
    >
      {children}
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-sky-200/25 bg-sky-300/10 px-3 py-1 text-xs font-bold text-sky-100">
      {children}
    </span>
  );
}
