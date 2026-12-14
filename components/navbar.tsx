'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react';
import { navItems, profile } from '@/lib/data';
import { usePortfolioMotion } from '@/components/motion';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  const menuButton = useRef<HTMLButtonElement>(null);
  const { paused, systemReducedMotion, toggleMotion } = usePortfolioMotion();
  const motionLabel = systemReducedMotion ? 'Animations reduced by system preference' : paused ? 'Resume animations' : 'Pause animations';
  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href)).filter((section): section is Element => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(`#${visible[0].target.id}`);
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);
  return (
    <header className="site-header sticky top-0 z-40">
      <nav className="section-shell flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] py-3" aria-label="Primary navigation">
        <a className="flex items-center gap-3.5 no-underline" href="#home" onClick={() => setOpen(false)} aria-label={`${profile.name}, home`}>
          <span className="brand-mark flex size-10 items-center justify-center rounded-xl border border-white/15 font-mono text-sm font-semibold tracking-[-0.08em] text-cyan-100">bm<span className="text-accent">.</span></span>
          <span className="text-sm font-semibold tracking-tight text-slate-100">Brendan Morrissey<span className="mt-0.5 block font-mono text-[9px] font-normal uppercase tracking-[0.15em] text-slate-500">Software Developer</span></span>
        </a>
        <div className="flex items-center gap-2 lg:order-3">
          <button type="button" onClick={toggleMotion} disabled={systemReducedMotion} aria-label={motionLabel} title={motionLabel} aria-pressed={paused || systemReducedMotion} className="motion-toggle grid size-10 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:border-white/25 hover:text-white disabled:cursor-default">{paused && !systemReducedMotion ? <Play size={14} /> : <Pause size={14} />}</button>
          <button ref={menuButton} type="button" className="grid size-11 place-items-center rounded-xl border border-white/10 text-slate-200 lg:hidden" aria-controls="primary-navigation" aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen((value) => !value)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
        <ul id="primary-navigation" className={`${open ? 'flex' : 'hidden'} w-full list-none flex-col gap-1 pb-2 lg:order-2 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-0.5 lg:pb-0`}>
          {navItems.map((item) => <li key={item.href}><a href={item.href} aria-current={active === item.href ? 'location' : undefined} className={`nav-link flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors ${active === item.href ? 'bg-white/[0.05] text-white' : 'text-muted hover:text-white'} ${item.href === '#contact' ? 'lg:ml-2 lg:border lg:border-white/15' : ''}`} onClick={() => { setOpen(false); setActive(item.href); }}>{item.label}{item.href === '#contact' ? <ArrowUpRight size={13} className="text-accent" /> : null}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
