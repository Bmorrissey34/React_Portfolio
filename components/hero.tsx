import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Code2, Layers } from 'lucide-react';
import { Github, Linkedin } from '@/components/brand-icons';
import { profile } from '@/lib/data';
import { Reveal } from '@/components/motion';
import { ButtonLink } from '@/components/ui';

function DeveloperVisual() {
  return (
    <div className="developer-visual" aria-hidden="true">
      <div className="visual-grid" /><div className="orbit-halo" />
      <div className="orbit-globe">
        <svg viewBox="0 0 440 440" fill="none" className="h-full w-full">
          <defs><linearGradient id="orbit-stroke" x1="40" y1="40" x2="390" y2="400" gradientUnits="userSpaceOnUse"><stop stopColor="#67e8f9" stopOpacity="0.65" /><stop offset="0.5" stopColor="#a78bfa" stopOpacity="0.18" /><stop offset="1" stopColor="#a78bfa" stopOpacity="0.6" /></linearGradient></defs>
          <g stroke="url(#orbit-stroke)" strokeWidth="0.8">
            <circle cx="220" cy="220" r="167" />
            <ellipse cx="220" cy="220" rx="167" ry="62" transform="rotate(-30 220 220)" />
            <ellipse cx="220" cy="220" rx="167" ry="108" transform="rotate(-30 220 220)" />
            <ellipse cx="220" cy="220" rx="62" ry="167" transform="rotate(-30 220 220)" />
            <ellipse cx="220" cy="220" rx="108" ry="167" transform="rotate(-30 220 220)" />
            <path d="M75 304 365 136M136 75l168 290" /><circle cx="220" cy="220" r="200" strokeDasharray="2 9" strokeOpacity="0.45" />
          </g>
          <circle cx="76" cy="135" r="4" fill="#67e8f9" /><circle cx="364" cy="306" r="4" fill="#a78bfa" />
        </svg>
      </div>
      <div className="orbit-core"><Code2 size={42} strokeWidth={1.4} /></div>
      <div className="orbit-label orbit-label-react"><Braces size={17} /><span>React / Next.js</span></div>
      <div className="orbit-label orbit-label-java"><Layers size={17} /><span>Java / Spring Boot</span></div>
      <div className="code-window">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
          <div className="flex gap-1.5"><span className="size-1.5 rounded-full bg-slate-500" /><span className="size-1.5 rounded-full bg-slate-600" /><span className="size-1.5 rounded-full bg-slate-700" /></div>
          <span className="font-mono text-[10px] tracking-wider text-muted">approach.ts</span><Code2 size={12} className="text-slate-500" />
        </div>
        <div className="flex gap-5 px-5 py-5 font-mono text-[11px] leading-[1.9] sm:text-xs">
          <div className="select-none text-slate-600">01<br />02<br />03<br />04<br />05</div>
          <div className="text-slate-300">
            <span className="text-violet-300">const</span> developer = {'{'}<br />
            <span className="pl-4">focus: <span className="text-cyan-200">&apos;Full-stack&apos;</span>,</span><br />
            <span className="pl-4">mindset: <span className="text-cyan-200">&apos;Always building&apos;</span>,</span><br />
            <span className="pl-4">approach: <span className="text-cyan-200">&apos;Solve. Learn. Repeat.&apos;</span></span><br />
            {'}'};<span className="code-cursor ml-1 inline-block h-3 w-1.5 bg-accent/70 align-middle" />
          </div>
        </div>
      </div>
      <div className="visual-caption"><span className="size-1 rounded-full bg-accent" />FROM THE INTERFACE TO THE BACKEND</div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero-section relative isolate scroll-mt-28 overflow-hidden">
      <div className="hero-light" aria-hidden="true" />
      <div className="section-shell relative grid items-center gap-8 pb-12 pt-16 lg:min-h-[780px] lg:grid-cols-[1.15fr_1fr] lg:gap-0 lg:pb-20 lg:pt-24">
        <div className="relative z-10">
          <Reveal>
            <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] text-slate-300 sm:text-[11px]"><span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_#67e8f966]" />SOFTWARE DEVELOPER <span className="text-slate-600">/</span> {profile.location.toUpperCase()}</p>
            <p className="mb-4 text-sm font-medium tracking-wide text-slate-300">Hi, I&apos;m {profile.name}.</p>
            <h1 className="hero-title font-semibold tracking-[-0.05em] text-slate-50">Practical ideas.<br /><span className="gradient-text">Thoughtfully<br className="hidden lg:block" /> built.</span></h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-[30rem] text-base leading-[1.85] text-muted sm:text-lg">I build full-stack applications that solve real problems. From React interfaces to Java backends, I care about how things work—and how they feel to use.</p>
            <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="#projects" variant="primary">Explore my work <ArrowRight size={16} /></ButtonLink><ButtonLink href={profile.resume} download>Get my résumé <ArrowDown size={15} /></ButtonLink></div>
            <div className="mt-8 flex items-center gap-5"><a className="social-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub<ArrowUpRight size={12} className="text-slate-500" /></a><a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn<ArrowUpRight size={12} className="text-slate-500" /></a></div>
          </Reveal>
        </div>
        <Reveal className="min-w-0" delay={0.2}><DeveloperVisual /></Reveal>
      </div>
      <div className="section-shell flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.08] py-6">
        <p className="eyebrow text-slate-500">The tools behind the work</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-slate-400 sm:gap-x-8">{['React', 'Next.js', 'TypeScript', 'Java', 'Spring Boot', 'Firebase'].map((tool) => <span key={tool}>{tool}</span>)}</div>
        <a href="#projects" className="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-slate-400 transition-colors hover:text-accent xl:inline-flex">Scroll to explore <ArrowDown size={13} /></a>
      </div>
    </section>
  );
}
