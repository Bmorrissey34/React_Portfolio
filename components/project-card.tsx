import type { FeaturedProject } from '@/lib/data';
import { ButtonLink, Card, Chip } from '@/components/ui';

export function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <Card className="flex h-full flex-col p-5">
      <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-sky-200">Featured Project</p>
      <h3 className="text-xl font-bold text-slate-50">{project.name}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2" aria-label={`${project.name} technology stack`}>
        {project.tech.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>
      <ul className="mt-4 flex-1 space-y-2 pl-5 text-sm leading-6 text-muted">
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {project.links.map((link) =>
          link.placeholder ? (
            <span
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-500/30 bg-slate-400/10 px-4 py-2 text-sm font-bold text-slate-400"
              key={link.label}
            >
              {link.label} TBA
            </span>
          ) : (
            <ButtonLink href={link.href} target="_blank" rel="noreferrer" key={link.label}>
              {link.label}
            </ButtonLink>
          )
        )}
      </div>
    </Card>
  );
}
