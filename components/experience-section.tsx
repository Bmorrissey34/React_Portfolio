import { experience } from '@/lib/data';
import { Card, SectionHeading } from '@/components/ui';

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto w-[min(1120px,calc(100%-1rem))] scroll-mt-24 py-16">
      <SectionHeading eyebrow="Background" title="Experience">
        Practical technical work across software projects, IT support, documentation, automation, and AI-assisted development.
      </SectionHeading>
      <div className="grid gap-4">
        {experience.map((item) => (
          <Card className="grid gap-5 p-5 md:grid-cols-[0.42fr_1fr]" key={`${item.title}-${item.organization}`}>
            <div>
              <h3 className="text-xl font-bold text-slate-50">{item.title}</h3>
              <p className="mt-2 font-bold text-muted">{item.organization}</p>
            </div>
            <ul className="space-y-2 pl-5 text-sm leading-6 text-muted">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
