import { ArrowUpRight, Download } from 'lucide-react';
import { Github, Linkedin } from '@/components/brand-icons';
import { profile } from '@/lib/data';
import { Reveal } from '@/components/motion';
import { ButtonLink } from '@/components/ui';

export function ContactSection() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-white/10 scroll-mt-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto h-80 max-w-4xl rounded-full bg-violet-500/[0.08] blur-[100px]" aria-hidden="true" />
      <div className="section-shell section-padding">
        <Reveal>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Have something in mind?</p>
          <h2 className="max-w-4xl text-[clamp(2.75rem,7.5vw,6.5rem)] font-semibold leading-[1.04] tracking-[-0.06em] text-slate-50">
            Let’s build something
            <br />
            <span className="text-violet-300">worth using.</span>
          </h2>
          <p className="mt-7 max-w-lg text-base leading-8 text-muted">
            Have a role, a project, or an idea to talk through? I’d like to hear about it.
          </p>
          <a
            href={'mailto:' + profile.email}
            className="mt-6 inline-flex max-w-full items-center gap-2 rounded-sm text-base font-medium text-slate-50 underline decoration-white/20 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent/60 sm:text-xl"
          >
            <span className="break-all">{profile.email}</span>
            <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
          </a>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={'mailto:' + profile.email} variant="primary" className="gap-2">
              Let’s talk
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={profile.resume} download className="gap-2">
              <Download className="size-4" aria-hidden="true" />
              Resume
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
            <p className="text-sm text-muted">Based in {profile.location}</p>
            <div className="flex flex-wrap gap-6">
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
                <Github className="size-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
                <Linkedin className="size-4" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
