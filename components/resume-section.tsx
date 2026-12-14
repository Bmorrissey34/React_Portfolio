import { ArrowUpRight, Download, FileText, GraduationCap } from 'lucide-react';
import { profile, resumeHighlights } from '@/lib/data';
import { Reveal } from '@/components/motion';
import { ButtonLink, Card, SectionHeading } from '@/components/ui';

export function ResumeSection() {
  return (
    <section id="resume" className="section-shell section-padding scroll-mt-24">
      <Reveal>
        <SectionHeading eyebrow="04 / Resume" title="The bigger picture." />
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="h-full">
          <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-sm text-accent">
              <GraduationCap className="size-5" aria-hidden="true" />
              <span className="font-medium">Education &amp; background</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
              Georgia Gwinnett College
            </h3>
            <p className="mt-2 text-sm leading-7 text-muted">
              B.S. Information Technology · Software Development concentration
            </p>
            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
              {resumeHighlights.slice(1).map((highlight) => (
                <li className="flex gap-3 text-sm leading-7 text-muted" key={highlight}>
                  <span className="mt-3 size-1 shrink-0 rounded-full bg-violet-300/70" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="h-full">
          <Card className="relative flex h-full flex-col overflow-hidden p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-violet-400/10 blur-3xl" aria-hidden="true" />
            <FileText className="relative size-9 text-violet-300" strokeWidth={1.25} aria-hidden="true" />
            <h3 className="relative mt-6 text-xl font-semibold tracking-tight text-slate-50">All the details, in one place.</h3>
            <p className="relative mt-3 text-sm leading-7 text-muted">
              My experience, education, and technical projects in a downloadable PDF.
            </p>
            <div className="relative mt-7 flex flex-1 flex-wrap items-end gap-3">
              <ButtonLink href={profile.resume} download variant="primary" className="gap-2">
                <Download className="size-4" aria-hidden="true" />
                Download resume
              </ButtonLink>
              <ButtonLink href={profile.resume} target="_blank" rel="noreferrer" variant="ghost" className="gap-2">
                Open PDF
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
