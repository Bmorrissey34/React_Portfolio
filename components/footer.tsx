import { profile } from '@/lib/data';

export function Footer() {
  return (
    <footer className="mx-auto flex w-[min(1120px,calc(100%-1rem))] flex-col gap-4 border-t border-slate-400/20 py-8 text-muted md:flex-row md:items-center md:justify-between">
      <div>
        <strong className="block text-slate-50">{profile.name}</strong>
        <span>Software Developer</span>
      </div>
      <nav className="flex flex-wrap gap-4" aria-label="Footer links">
        <a className="font-bold text-sky-200 no-underline hover:text-sky-100" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="font-bold text-sky-200 no-underline hover:text-sky-100" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className="font-bold text-sky-200 no-underline hover:text-sky-100" href={`mailto:${profile.email}`}>
          Email
        </a>
      </nav>
      <p className="m-0">&copy; {new Date().getFullYear()} Brendan Morrissey. All rights reserved.</p>
    </footer>
  );
}
