import { profile } from '@/lib/data';
import { ButtonLink, Card } from '@/components/ui';

export function Hero() {
  return (
    <section id="home" className="mx-auto grid min-h-[calc(100vh-4rem)] w-[min(1120px,calc(100%-1rem))] scroll-mt-24 items-center gap-8 py-16 md:grid-cols-[1.5fr_0.8fr] md:py-20">
      <div className="max-w-4xl">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.14em] text-sky-200">{profile.location}</p>
        <h1 className="text-5xl font-extrabold leading-none text-slate-50 sm:text-7xl lg:text-8xl">{profile.name}</h1>
        <h2 className="mt-5 max-w-4xl text-2xl font-bold leading-tight text-slate-50 sm:text-4xl">{profile.headline}</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">{profile.intro}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="#projects" variant="primary">View Projects</ButtonLink>
          <ButtonLink href={profile.resume} download>Download Resume</ButtonLink>
          <ButtonLink href={profile.github} target="_blank" rel="noreferrer" variant="ghost">GitHub</ButtonLink>
          <ButtonLink href={profile.linkedin} target="_blank" rel="noreferrer" variant="ghost">LinkedIn</ButtonLink>
        </div>
      </div>

      <Card className="p-5">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-sky-200">Current Focus</p>
        <strong className="mt-3 block text-2xl leading-tight text-slate-50">Full-stack apps with practical, well-documented implementation.</strong>
        <ul className="mt-5 space-y-3 pl-5 text-sm leading-6 text-muted">
          <li>React, Next.js, Firebase, Java, Spring Boot</li>
          <li>Automation, IT support, and debugging experience</li>
          <li>AI-assisted development used with careful human review</li>
        </ul>
      </Card>
    </section>
  );
}
