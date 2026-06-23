import type { FeaturedProject } from '@/lib/data';
import { ButtonLink, Card, Chip } from '@/components/ui';

export function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <Card className="flex h-full flex-col p-5">
      <div className="mb-5 overflow-hidden rounded-lg border border-slate-400/20 bg-slate-950/45">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || `${project.name} screenshot`}
            className="aspect-[16/9] w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="aspect-[16/9] p-4">
            <div className="flex h-full flex-col justify-between rounded-md border border-sky-200/15 bg-gradient-to-br from-slate-900 to-slate-950 p-4">
              <div>
                <div className="h-2 w-16 rounded-full bg-sky-300/50" />
                <div className="mt-4 h-3 w-3/4 rounded-full bg-slate-500/30" />
                <div className="mt-2 h-3 w-1/2 rounded-full bg-slate-500/20" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-10 rounded-md bg-sky-300/15" />
                <div className="h-10 rounded-md bg-slate-500/20" />
                <div className="h-10 rounded-md bg-slate-500/20" />
              </div>
            </div>
          </div>
        )}
      </div>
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
              className="inline-flex items-center text-sm font-bold text-slate-400"
              key={link.label}
            >
              {link.label}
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
