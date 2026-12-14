import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type ButtonLinkProps = ComponentPropsWithoutRef<'a'> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
};

export function ButtonLink({ variant = 'secondary', className = '', children, ...props }: ButtonLinkProps) {
  const variants = {
    primary: 'button-primary border-cyan-200/60 bg-accent text-slate-950 hover:bg-cyan-100',
    secondary: 'border-white/15 bg-white/[0.04] text-slate-100 hover:border-cyan-200/45 hover:bg-white/[0.08]',
    ghost: 'border-transparent bg-transparent text-muted hover:text-white',
  };
  return <a className={`button-link inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-semibold no-underline transition duration-300 ${variants[variant]} ${className}`} {...props}>{children}</a>;
}

export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <p className="eyebrow mb-4 flex items-center gap-3 text-accent"><span className="h-px w-7 bg-accent/60" aria-hidden="true" />{eyebrow}</p>
      <h2 className="text-balance text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-slate-50 sm:text-5xl lg:text-6xl">{title}</h2>
      {children ? <p className="mt-5 max-w-xl text-base leading-7 text-muted">{children}</p> : null}
    </div>
  );
}

export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`surface-card rounded-2xl border border-white/10 bg-surface/75 ${className}`}>{children}</div>;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 font-mono text-[11px] leading-5 text-slate-300">{children}</span>;
}
