import { skills } from '@/lib/data';
import { Card, Chip, SectionHeading } from '@/components/ui';

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto w-[min(1120px,calc(100%-1rem))] scroll-mt-24 py-16">
      <SectionHeading eyebrow="Toolkit" title="Skills">
        A balanced stack for building, debugging, deploying, and supporting practical applications.
      </SectionHeading>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <Card className="p-5" key={group}>
            <h3 className="text-xl font-bold text-slate-50">{group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
