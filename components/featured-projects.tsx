import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, profile } from '@/lib/data';
import { Reveal } from '@/components/motion';
import { ProjectCard } from '@/components/project-card';
import { SectionHeading } from '@/components/ui';

export function FeaturedProjects() {
  return (
    <section id="projects" className="section-shell section-padding scroll-mt-24">
      <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <SectionHeading eyebrow="01 / Selected work" title="Built to be used.">A selection of applications, experiments, and problems I couldn&apos;t leave unsolved.</SectionHeading>
        <a href={profile.github} target="_blank" rel="noreferrer" className="mb-10 inline-flex shrink-0 items-center gap-2 text-sm text-muted transition-colors hover:text-accent md:mb-14">All repositories <ArrowUpRight size={16} /></a>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project, index) => <Reveal className={index < 2 ? 'md:col-span-2' : ''} key={project.name} delay={index < 2 ? 0 : (index % 2) * 0.07}><ProjectCard project={project} index={index} featured={index < 2} /></Reveal>)}
      </div>
    </section>
  );
}
