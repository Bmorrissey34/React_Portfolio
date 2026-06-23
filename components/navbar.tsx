'use client';

import { useState } from 'react';
import { navItems, profile } from '@/lib/data';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-400/20 bg-background/85 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-16 w-[min(1120px,calc(100%-1rem))] flex-wrap items-start justify-between gap-3 py-3 md:items-center" aria-label="Primary navigation">
        <a className="flex items-center gap-3 text-slate-50 no-underline" href="#home" onClick={() => setOpen(false)}>
          <span className="grid size-10 place-items-center rounded-lg border border-sky-200/30 bg-sky-300/10 font-extrabold text-sky-200">
            BM
          </span>
          <span>
            <strong className="block leading-tight">{profile.name}</strong>
            <small className="block text-sm text-muted">Software Developer</small>
          </span>
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-lg border border-slate-400/25 bg-surface text-slate-50 md:hidden"
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </span>
        </button>

        <ul
          id="primary-navigation"
          className={`${open ? 'flex' : 'hidden'} w-full list-none flex-col gap-2 p-0 md:flex md:w-auto md:flex-row md:items-center md:gap-1`}
        >
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                className="block rounded-lg px-3 py-2 text-center text-sm font-bold text-muted no-underline transition hover:bg-slate-400/10 hover:text-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-300 md:text-left"
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
