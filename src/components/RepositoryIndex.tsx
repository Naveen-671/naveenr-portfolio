import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, REPO_INDEX, RepoIndexItem } from '@/data/portfolio';

const FILTERS: Array<'All' | RepoIndexItem['category']> = [
  'All',
  'RAG / ML',
  'Full-Stack',
  'Automation',
  'AI / Agents',
];

export default function RepositoryIndex() {
  const [filter, setFilter] = useState<'All' | RepoIndexItem['category']>('All');

  const visibleRepos =
    filter === 'All' ? REPO_INDEX : REPO_INDEX.filter((repo) => repo.category === filter);

  return (
    <section id="github" className="section-shell bg-[var(--bg-subtle)]">
      <div className="editorial-container">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div className="min-w-0">
            <span className="section-kicker">05 / Open Source</span>
            <h2 className="section-heading mt-2">Repository Index</h2>
            <p className="mt-2 font-mono-tech text-[12px] text-[var(--ink-muted)] tabular-nums">
              30 public repositories · 431 contributions in the last year (GitHub snapshot, Dec 2026) · Pull Shark ×2
            </p>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-ed w-fit shrink-0"
          >
            <Github size={15} aria-hidden="true" />
            github.com/{PROFILE.githubHandle}
          </a>
        </div>

        {/* Filter strip */}
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter repositories by category">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={`px-3 py-1.5 font-mono-tech text-[11.5px] border transition-colors ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                    : 'border-[var(--rule-strong)] bg-transparent text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
                style={{ borderRadius: 'var(--radius-sm)' }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Hairline index table */}
        <div className="overflow-x-auto border-y border-[var(--rule-strong)]">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--rule)] font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-muted)]">
                <th className="py-3 pr-4 font-medium">Repository</th>
                <th className="py-3 pr-4 font-medium">Category</th>
                <th className="py-3 pr-4 font-medium">Summary</th>
                <th className="py-3 pr-4 font-medium">Stack</th>
                <th className="py-3 font-medium text-right">Links</th>
              </tr>
            </thead>
            <tbody>
              {visibleRepos.map((repo) => (
                <tr
                  key={repo.name}
                  className="border-b border-[var(--rule)] last:border-b-0 hover:bg-[var(--bg)]/60 transition-colors"
                >
                  <td className="py-3.5 pr-4 font-mono-tech text-[12.5px] font-medium text-[var(--ink)] whitespace-nowrap">
                    {repo.name}
                  </td>
                  <td className="py-3.5 pr-4 font-mono-tech text-[11px] text-[var(--ink-muted)] whitespace-nowrap">
                    {repo.category}
                  </td>
                  <td className="py-3.5 pr-4 text-[13px] text-[var(--ink-secondary)] max-w-[340px]">
                    {repo.summary}
                  </td>
                  <td className="py-3.5 pr-4 font-mono-tech text-[11.5px] text-[var(--ink-muted)] whitespace-nowrap">
                    {repo.stack}
                  </td>
                  <td className="py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-3 text-[12.5px] font-medium">
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[var(--accent)] hover:underline underline-offset-4"
                        >
                          Live
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hairline-link"
                      >
                        Repo
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
