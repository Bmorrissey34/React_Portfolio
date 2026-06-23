import { featuredProjects } from '@/lib/data';
import { ProjectCard } from '@/components/project-card';
import { SectionHeading } from '@/components/ui';

export function FeaturedProjects() {
  return (
    <section id="projects" className="mx-auto w-[min(1120px,calc(100%-1rem))] scroll-mt-24 py-16">
      <SectionHeading eyebrow="Selected work" title="Featured Projects">
        Current projects are highlighted first, with technical context that helps recruiters understand what was built.
      </SectionHeading>
      <div className="grid gap-4 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard project={project} key={project.name} />
        ))}
      </div>
    </section>
  );
}
