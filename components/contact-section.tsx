import { profile } from '@/lib/data';
import { ButtonLink, Card, SectionHeading } from '@/components/ui';

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto w-[min(1120px,calc(100%-1rem))] scroll-mt-24 py-16">
      <SectionHeading eyebrow="Contact" title="Let's Connect">
        I am open to entry-level software development roles, project conversations, and practical technical work.
      </SectionHeading>
      <Card className="max-w-3xl p-5">
        <p className="font-bold text-muted">{profile.location}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={`mailto:${profile.email}`} variant="primary">Email</ButtonLink>
          <ButtonLink href={profile.github} target="_blank" rel="noreferrer">GitHub</ButtonLink>
          <ButtonLink href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</ButtonLink>
        </div>
      </Card>
    </section>
  );
}
