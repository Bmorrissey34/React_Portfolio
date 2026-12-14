import { ArrowUp } from 'lucide-react';
import { profile } from '@/lib/data';

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="section-shell flex flex-col gap-5 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono text-[11px] tracking-wide text-muted/70">Thoughtfully built. Always improving.</p>
        <a href="#home" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm text-muted transition-colors hover:text-accent">
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
