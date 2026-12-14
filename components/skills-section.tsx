import { Code2, Database, Layers, Terminal, Wrench } from 'lucide-react';
import { skills } from '@/lib/data';
import { Reveal } from '@/components/motion';
import { Chip, SectionHeading } from '@/components/ui';

const groupIcons = {
  Frontend: Code2,
  Backend: Layers,
  Databases: Database,
  Tools: Wrench,
  Other: Terminal,
};

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell section-padding scroll-mt-24">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeading eyebrow="03 / The toolkit" title="Tools with purpose.">
            From the interface to the database, a practical toolkit for turning ideas into working software.
          </SectionHeading>
        </Reveal>

        <div>
          {Object.entries(skills).map(([group, items], index) => {
            const Icon = groupIcons[group as keyof typeof groupIcons] || Code2;

            return (
              <Reveal delay={index * 0.06} key={group}>
                <div className="grid gap-4 border-t border-white/10 py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-5">
                  <h3 className="flex items-center gap-3 text-sm font-medium text-slate-50 sm:items-start sm:pt-1.5">
                    <Icon className="size-4 shrink-0 text-accent/80" aria-hidden="true" />
                    {group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
