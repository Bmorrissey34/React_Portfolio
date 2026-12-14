'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Github } from '@/components/brand-icons';
import { excludedRepos, featuredProjects, profile } from '@/lib/data';
import { Reveal } from '@/components/motion';
import { ButtonLink, SectionHeading } from '@/components/ui';

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  updated_at: string;
  fork: boolean;
};

const repoLimit = 9;
const previewLimit = 3;
const featuredRepoNames = new Set(
  featuredProjects.flatMap((project) => project.repoNames).map((name) => name.toLowerCase())
);
const excludedRepoNames = new Set(excludedRepos.map((name) => name.toLowerCase()));
const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

function getRepoToolTags(repo: GitHubRepo) {
  const tags = [repo.language, ...(repo.topics || []).map((topic) => topic.replaceAll('-', ' '))]
    .filter((tag): tag is string => Boolean(tag));

  return Array.from(new Set(tags)).slice(0, 3);
}

export function GitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      try {
        const response = await fetch(
          'https://api.github.com/users/Bmorrissey34/repos?sort=updated&per_page=100',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('GitHub API request failed');
        }

        const data: GitHubRepo[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Unexpected GitHub API response');
        }

        const visibleRepos = data
          .filter((repo) => !repo.fork)
          .filter((repo) => !excludedRepoNames.has(repo.name.toLowerCase()))
          .filter((repo) => !featuredRepoNames.has(repo.name.toLowerCase()))
          .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
          .slice(0, repoLimit);

        if (!controller.signal.aborted) {
          setRepos(visibleRepos);
          setStatus('success');
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus('error');
        }
      }
    }

    void loadRepos();

    return () => controller.abort();
  }, []);

  const visibleRepos = expanded ? repos : repos.slice(0, previewLimit);

  return (
    <section id="github" className="section-padding border-y border-white/[0.07] bg-white/[0.015]">
      <div className="section-shell">
        <Reveal>
          <SectionHeading eyebrow="Beyond the highlights" title="More from the workbench.">
            Experiments, side projects, and the latest code from my public GitHub repositories.
          </SectionHeading>
        </Reveal>

        <div aria-busy={status === 'loading'}>
          <div role="status" className="text-sm leading-7 text-muted">
            {status === 'loading' ? (
              <p className="border-t border-white/10 py-8">Loading recent repositories...</p>
            ) : null}
            {status === 'error' ? (
              <p className="border-t border-white/10 py-8">
                Recent repositories could not be loaded. Explore the featured projects above or visit my GitHub profile below.
              </p>
            ) : null}
            {status === 'success' && repos.length === 0 ? (
              <p className="border-t border-white/10 py-8">
                My selected projects are featured above. You can explore all public repositories on GitHub.
              </p>
            ) : null}
          </div>

          {status === 'success' && repos.length > 0 ? (
            <div id="public-repositories" className="border-t border-white/10">
              {visibleRepos.map((repo, index) => (
                <Reveal key={repo.id} delay={(index % previewLimit) * 0.06}>
                  <article className="group grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-white/10 py-6 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:py-7">
                    <span aria-hidden="true" className="pt-1 font-mono text-xs text-muted/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold tracking-tight text-slate-50 sm:text-xl">
                        <a
                          className="inline-flex max-w-full items-center gap-2 rounded-sm transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={repo.name + ' on GitHub (opens in a new tab)'}
                        >
                          <span className="break-words [overflow-wrap:anywhere]">{repo.name}</span>
                          <ArrowUpRight className="size-4 shrink-0 text-muted transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                        {repo.description || 'Explore the source code and project details on GitHub.'}
                      </p>
                      <ul className="mt-3 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-xs text-muted" aria-label={repo.name + ' tools'}>
                        {getRepoToolTags(repo).map((tag) => (
                          <li className="flex items-center gap-1.5" key={tag}>
                            <span aria-hidden="true" className="size-1 rounded-full bg-accent/70" />
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="col-start-2 mt-4 font-mono text-[11px] text-muted/70 sm:col-start-auto sm:mt-1 sm:text-right">
                      Updated <time dateTime={repo.updated_at}>{dateFormatter.format(new Date(repo.updated_at))}</time>
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          {repos.length > previewLimit ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="public-repositories"
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-semibold text-muted transition-colors hover:text-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {expanded ? 'Show fewer repositories' : 'Show more repositories'}
              {expanded ? <ChevronUp className="size-4" aria-hidden="true" /> : <ChevronDown className="size-4" aria-hidden="true" />}
            </button>
          ) : <span />}
          <ButtonLink href={profile.github} target="_blank" rel="noreferrer" variant="ghost">
            <Github className="mr-2 size-4" aria-hidden="true" />
            Explore GitHub
            <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
