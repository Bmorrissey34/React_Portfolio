import Image from 'next/image';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import type { FeaturedProject } from '@/lib/data';
import { InteractiveCard } from '@/components/motion';
import { Chip } from '@/components/ui';

const projectAccents = ['project-cyan', 'project-violet', 'project-rose', 'project-amber', 'project-green', 'project-blue'];

export function ProjectCard({ project, index = 0, featured = false }: { project: FeaturedProject; index?: number; featured?: boolean }) {
  return (
    <InteractiveCard className={`project-card ${projectAccents[index % projectAccents.length]} ${featured ? 'project-featured md:grid md:grid-cols-[1.12fr_1fr]' : 'flex flex-col'}`}>
      <div className={`project-preview relative overflow-hidden ${featured ? 'min-h-64 md:min-h-full' : ''}`}>
        <div className="project-preview-grid" aria-hidden="true" />
        <span className="absolute left-5 top-4 z-10 font-mono text-[10px] tracking-[0.15em] text-white/45">PROJECT_{String(index + 1).padStart(2, '0')}</span>
        <div className="project-browser relative mx-auto w-[87%] overflow-hidden rounded-lg border border-white/15 bg-background shadow-2xl">
          <div className="flex h-7 items-center gap-1 border-b border-white/10 bg-[#151721] px-3" aria-hidden="true">
            <span className="size-1 rounded-full bg-slate-500" /><span className="size-1 rounded-full bg-slate-600" /><span className="size-1 rounded-full bg-slate-700" />
            <span className="ml-3 truncate font-mono text-[8px] text-slate-400">{project.name.toLowerCase().replaceAll(' ', '-')}</span><ExternalLink className="ml-auto text-slate-500" size={9} />
          </div>
          {project.image ? <Image src={project.image} alt={project.imageAlt || `${project.name} screenshot`} width={1440} height={1080} sizes={featured ? '(max-width: 767px) 85vw, 600px' : '(max-width: 767px) 85vw, 500px'} className="aspect-[16/10] w-full object-cover object-top" /> : <div className="grid aspect-[16/10] place-items-center text-accent"><Code2 size={48} strokeWidth={1} /></div>}
        </div>
      </div>
      <div className={`relative z-10 flex flex-1 flex-col p-6 sm:p-8 ${featured ? 'lg:p-10' : ''}`}>
        <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted"><span className="size-1 rounded-full bg-accent/70" />{index === 0 ? 'Featured / Campus navigation' : index === 1 ? 'Full-stack / Activity tracking' : index === 2 ? 'Web app / Event management' : index === 3 ? 'Backend / Data collection' : index === 4 ? 'Hardware / Software' : 'Java / Game development'}</div>
        <h3 className={`font-semibold leading-tight tracking-[-0.035em] text-slate-50 ${featured ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>{project.name}</h3>
        <p className="mt-4 text-sm leading-7 text-muted">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.name} technology stack`}>{project.tech.map((tech) => <Chip key={tech}>{tech}</Chip>)}</div>
        <details className="project-details mt-5 text-sm text-muted"><summary className="w-fit cursor-pointer py-2 text-xs font-medium text-slate-300 transition-colors hover:text-accent">Behind the build</summary><ul className="mt-2 list-disc space-y-2 pl-4 text-xs leading-6">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></details>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-5 text-sm">
          {project.links.map((link) => link.placeholder ? <span className="text-xs text-slate-500" key={link.label}>{link.label}</span> : <a className="project-link inline-flex min-h-8 items-center gap-2 font-medium text-slate-200 transition-colors hover:text-accent" href={link.href} target="_blank" rel="noreferrer" key={link.label}>{link.label}<ArrowUpRight size={15} /></a>)}
        </div>
      </div>
    </InteractiveCard>
  );
}
