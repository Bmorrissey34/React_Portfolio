'use client';

import { useEffect, useMemo, useState } from 'react';
import { excludedRepos, featuredProjects, profile } from '@/lib/data';
import { ButtonLink, Card, Chip, SectionHeading } from '@/components/ui';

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

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

function formatTopic(value: string) {
  return value
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function getRepoToolTags(repo: GitHubRepo) {
  const tags = [repo.language, ...(repo.topics || []).map(formatTopic)].filter(Boolean) as string[];

  return Array.from(new Set(tags.length > 0 ? tags : ['Code'])).slice(0, 5);
}

export function GitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  const featuredRepoNames = useMemo(
    () => new Set(featuredProjects.flatMap((project) => project.repoNames).map((name) => name.toLowerCase())),
    []
  );

  useEffect(() => {
    let mounted = true;

    fetch('https://api.github.com/users/Bmorrissey34/repos?sort=updated&per_page=100')
      .then((response) => {
        if (!response.ok) {
          throw new Error('GitHub API request failed');
        }

        return response.json() as Promise<GitHubRepo[]>;
      })
      .then((data) => {
        if (!mounted) {
          return;
        }

        const excluded = new Set(excludedRepos.map((repo) => repo.toLowerCase()));
        const visibleRepos = data
          .filter((repo) => !repo.fork)
          .filter((repo) => !excluded.has(repo.name.toLowerCase()))
          .filter((repo) => !featuredRepoNames.has(repo.name.toLowerCase()))
          .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
          .slice(0, repoLimit);

        setRepos(visibleRepos);
        setStatus('success');
      })
      .catch(() => {
        if (mounted) {
          setStatus('error');
        }
      });

    return () => {
      mounted = false;
    };
  }, [featuredRepoNames]);

  return (
    <section className="border-y border-slate-400/20">
      <div className="mx-auto w-[min(1120px,calc(100%-1rem))] py-16">
        <SectionHeading eyebrow="More on GitHub" title="Recent Public Repositories" />

        <Card className="p-5">
          {status === 'loading' ? <p className="text-muted">Loading recent repositories...</p> : null}
          {status === 'error' ? (
            <p className="text-muted">
              GitHub repositories could not be loaded right now, but the featured portfolio content is still available.
            </p>
          ) : null}
          {status === 'success' ? (
            <div className="grid gap-4 lg:grid-cols-3">
              {repos.map((repo) => (
                <article className="rounded-lg border border-slate-400/20 bg-background/45 p-4" key={repo.id}>
                  <h3 className="text-lg font-bold text-slate-50">{repo.name}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-muted">{repo.description || 'Public GitHub repository.'}</p>
                  <div className="mt-3 flex flex-wrap gap-2" aria-label={`${repo.name} tools`}>
                    {getRepoToolTags(repo).map((tag) => (
                      <Chip key={tag}>{tag}</Chip>
                    ))}
                  </div>
                  <div className="mt-3 text-xs text-muted">
                    Updated {formatDate(repo.updated_at)}
                  </div>
                  <a className="mt-4 inline-flex font-bold text-sky-200 no-underline hover:text-sky-100" href={repo.html_url} target="_blank" rel="noreferrer">
                    View repository
                  </a>
                </article>
              ))}
            </div>
          ) : null}
          <ButtonLink className="mt-5" href={profile.github} target="_blank" rel="noreferrer">
            View full GitHub profile
          </ButtonLink>
        </Card>
      </div>
    </section>
  );
}
