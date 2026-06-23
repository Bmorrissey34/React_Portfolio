import { profile, resumeHighlights } from '@/lib/data';
import { ButtonLink, Card, SectionHeading } from '@/components/ui';

export function ResumeSection() {
  return (
    <section id="resume" className="mx-auto w-[min(1120px,calc(100%-1rem))] scroll-mt-24 py-16">
      <SectionHeading eyebrow="Resume" title="Concise Overview">
        The page stays scannable, while the full PDF is available for download or opening in a new tab.
      </SectionHeading>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.7fr]">
        <Card className="p-5">
          <h3 className="text-xl font-bold text-slate-50">Education</h3>
          <p className="mt-2 leading-7 text-muted">
            Georgia Gwinnett College - B.S. Information Technology, Software Development concentration
          </p>
          <h3 className="mt-6 text-xl font-bold text-slate-50">Highlights</h3>
          <ul className="mt-3 space-y-2 pl-5 text-sm leading-6 text-muted">
            {resumeHighlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </Card>

        <Card className="p-5">
          <h3 className="text-xl font-bold text-slate-50">Full Resume PDF</h3>
          <p className="mt-2 leading-7 text-muted">Replace the PDF in public when your latest 2-3 page resume is ready.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={profile.resume} download variant="primary">Download Resume</ButtonLink>
            <ButtonLink href={profile.resume} target="_blank" rel="noreferrer">Open Resume</ButtonLink>
          </div>
        </Card>
      </div>
    </section>
  );
}
