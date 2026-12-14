import { experience } from '@/lib/data';
import { Reveal } from '@/components/motion';
import { SectionHeading } from '@/components/ui';

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell section-padding scroll-mt-24">
      <Reveal>
        <SectionHeading eyebrow="02 / Experience" title="A practical foundation.">
          Software development, technical problem solving, and the work that connects them.
        </SectionHeading>
      </Reveal>

      <ol className="list-none p-0">
        {experience.map((item, index) => (
          <li key={item.title + '-' + item.organization}>
            <Reveal delay={index * 0.08}>
              <div className="grid gap-5 border-t border-white/10 py-8 md:grid-cols-[3rem_0.9fr_1.2fr] md:gap-8 md:py-10">
                <span className="font-mono text-sm text-accent/70" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="max-w-sm text-xl font-semibold leading-snug tracking-tight text-slate-50 md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.organization}</p>
                </div>
                <ul className="space-y-3">
                  {item.bullets.map((bullet) => (
                    <li className="flex gap-3 text-sm leading-7 text-muted" key={bullet}>
                      <span className="mt-3 size-1 shrink-0 rounded-full bg-accent/60" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
