import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import {
  CaseStudy,
  FLAGSHIP_PROJECTS,
} from '@/data/portfolio';
import ArchitectureDiagram from './ArchitectureDiagram';

function CaseStudyArticle({ study, defaultOpen = false }: { study: CaseStudy; defaultOpen?: boolean }) {
  const hasScreenshots = Boolean(study.screenshots && study.screenshots.length > 0);
  const [view, setView] = useState<'diagram' | 'screenshot'>('diagram');
  const [activeShot, setActiveShot] = useState(0);
  const [shotError, setShotError] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(defaultOpen);
  const detailsId = `case-details-${study.id}`;

  return (
    <article
      id={study.id}
      className="border-t border-[var(--rule-strong)] pt-10 pb-14 first:border-t-0 first:pt-0 scroll-mt-24"
    >
      {/* Header row */}
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-4">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            <span className="tabular-nums font-medium text-[var(--accent)]">{study.index}</span>
            <span>{study.category}</span>
          </div>

          <h3 className="mt-3 font-display text-[clamp(1.55rem,2.4vw,2rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            {study.title}
          </h3>

          <p className="mt-3 text-[0.95rem] leading-[1.58] text-[var(--ink-secondary)]">
            {study.outcome}
          </p>

          <p className="mt-4 inline-block border-l-2 border-[var(--accent)] pl-3 font-mono-tech text-[11.5px] text-[var(--ink)]">
            {study.metricBadge}
          </p>

          {/* Inline stack specification */}
          <div className="mt-5">
            <span className="block font-mono-tech text-[10px] uppercase tracking-[0.07em] text-[var(--ink-muted)] mb-1.5">
              Stack
            </span>
            <p className="font-mono-tech text-[12px] leading-[1.6] text-[var(--ink-secondary)]">
              {study.stack.join(' · ')}
            </p>
          </div>

          {/* Action links */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium">
            <a
              href={study.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hairline-link"
            >
              <Github size={14} aria-hidden="true" />
              Source Code
            </a>
            {study.liveLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline underline-offset-4"
              >
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Right visual + engineering brief */}
        <div className="min-w-0 lg:col-span-8 flex flex-col gap-6">
          {/* Diagram / Screenshot toggle when real screenshot exists */}
          <div>
            {hasScreenshots && (
              <div
                className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2"
                role="tablist"
                aria-label={`${study.title} visual view`}
              >
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'diagram'}
                    onClick={() => setView('diagram')}
                    className={`font-mono-tech text-[11px] uppercase tracking-[0.06em] pb-1 border-b-2 transition-colors ${
                      view === 'diagram'
                        ? 'border-[var(--accent)] text-[var(--ink)]'
                        : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    Architecture SVG
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={view === 'screenshot'}
                    onClick={() => setView('screenshot')}
                    className={`font-mono-tech text-[11px] uppercase tracking-[0.06em] pb-1 border-b-2 transition-colors ${
                      view === 'screenshot'
                        ? 'border-[var(--accent)] text-[var(--ink)]'
                        : 'border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    App Screenshot{study.screenshots!.length > 1 ? ` (${study.screenshots!.length})` : ''}
                  </button>
                </div>

                {view === 'screenshot' && study.screenshots!.length > 1 && (
                  <div className="flex items-center gap-2">
                    {study.screenshots!.map((shot, idx) => (
                      <button
                        key={shot.label}
                        type="button"
                        onClick={() => {
                          setShotError(false);
                          setActiveShot(idx);
                        }}
                        className={`px-2 py-0.5 font-mono-tech text-[10.5px] border transition-colors ${
                          activeShot === idx
                            ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                            : 'border-[var(--rule)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                        }`}
                        style={{ borderRadius: 'var(--radius-sm)' }}
                      >
                        {shot.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {view === 'diagram' || !hasScreenshots ? (
              <ArchitectureDiagram id={study.diagramId} caption={study.diagramCaption} />
            ) : (
              <figure>
                <div
                  className="overflow-hidden border border-[var(--rule)] bg-[var(--bg-subtle)]"
                  style={{ borderRadius: 'var(--radius-sm)' }}
                >
                  {!shotError ? (
                    <img
                      src={study.screenshots![activeShot].src}
                      alt={study.screenshots![activeShot].alt}
                      loading="eager"
                      onError={() => setShotError(true)}
                      className="block w-full aspect-[16/9] object-cover object-top"
                    />
                  ) : (
                    <div className="flex aspect-[16/9] items-center justify-center p-6 text-center font-mono-tech text-[12px] text-[var(--ink-muted)]">
                      Screenshot failed to load. Check the live deployment link below.
                    </div>
                  )}
                </div>
                <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  <span>{study.screenshots![activeShot].label} — Captured UI</span>
                  {study.screenshots![activeShot].liveUrl && (
                    <a
                      href={study.screenshots![activeShot].liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hairline-link"
                    >
                      Open live deployment
                    </a>
                  )}
                </figcaption>
              </figure>
            )}
          </div>

          {/* Visual-first summary + expandable engineering breakdown */}
          <div className="border-t border-[var(--rule)] pt-3">
            <button
              type="button"
              onClick={() => setDetailsOpen((prev) => !prev)}
              aria-expanded={detailsOpen}
              aria-controls={detailsId}
              className="group flex w-full items-center justify-between gap-3 py-1.5 text-left font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              <span>
                {detailsOpen ? 'Hide' : 'Read'} engineering details
                <span className="ml-2 text-[var(--ink-muted)] font-normal normal-case tracking-normal">
                  Problem · Constraints · Trade-off · Safeguards
                </span>
              </span>
              <ChevronDown
                size={15}
                className={`shrink-0 transition-transform duration-200 ${detailsOpen ? 'rotate-180 text-[var(--accent)]' : ''}`}
                aria-hidden="true"
              />
            </button>

            {detailsOpen && (
              <div id={detailsId} className="mt-3 flex flex-col gap-5">
                <dl className="grid sm:grid-cols-2 border-t border-[var(--rule)]">
                  <div className="py-4 sm:pr-6 border-b border-[var(--rule)]">
                    <dt className="font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-muted)] mb-1.5">
                      Problem
                    </dt>
                    <dd className="text-[13.5px] leading-[1.58] text-[var(--ink-secondary)]">
                      {study.problem}
                    </dd>
                  </div>
                  <div className="py-4 sm:pl-6 sm:border-l border-b border-[var(--rule)]">
                    <dt className="font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-muted)] mb-1.5">
                      Constraints
                    </dt>
                    <dd className="text-[13.5px] leading-[1.58] text-[var(--ink-secondary)]">
                      {study.constraints}
                    </dd>
                  </div>
                  <div className="py-4 sm:pr-6 border-b sm:border-b-0 border-[var(--rule)]">
                    <dt className="font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--accent)] mb-1.5">
                      Key Trade-off
                    </dt>
                    <dd className="text-[13.5px] leading-[1.58] text-[var(--ink)]">{study.tradeoff}</dd>
                  </div>
                  <div className="py-4 sm:pl-6 sm:border-l border-[var(--rule)]">
                    <dt className="font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-muted)] mb-1.5">
                      Failure Modes &amp; Safeguards
                    </dt>
                    <dd className="text-[13.5px] leading-[1.58] text-[var(--ink-secondary)]">
                      {study.failureModes}
                    </dd>
                  </div>
                </dl>

                {study.invariants && (
                  <div className="border border-[var(--rule)] bg-[var(--bg-subtle)] p-4" style={{ borderRadius: 'var(--radius-sm)' }}>
                    <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--accent)] mb-2.5">
                      Hard System Invariants
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-[12.5px] font-mono-tech text-[var(--ink)]">
                      {study.invariants.map((inv) => (
                        <li key={inv} className="flex items-start gap-2">
                          <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
                          <span>{inv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {study.comparison && (
                  <div className="overflow-x-auto border-y border-[var(--rule)]">
                    <table className="w-full min-w-[480px] border-collapse text-left text-[12.5px]">
                      <caption className="py-2 text-left font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                        {study.comparison.caption}
                      </caption>
                      <thead>
                        <tr className="border-y border-[var(--rule)] font-mono-tech text-[10.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                          <th className="py-2 pr-3 font-medium">{study.comparison.headers[0]}</th>
                          <th className="py-2 pr-3 font-medium">{study.comparison.headers[1]}</th>
                          <th className="py-2 font-medium text-[var(--accent)]">{study.comparison.headers[2]}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {study.comparison.rows.map(([dim, oldWay, newWay]) => (
                          <tr key={dim} className="border-b border-[var(--rule)] last:border-b-0">
                            <td className="py-2.5 pr-3 font-mono-tech text-[11.5px] font-medium text-[var(--ink)] whitespace-nowrap">
                              {dim}
                            </td>
                            <td className="py-2.5 pr-3 text-[var(--ink-muted)]">{oldWay}</td>
                            <td className="py-2.5 text-[var(--ink)]">{newWay}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="section-shell">
      <div className="editorial-container">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end mb-14">
          <div className="min-w-0 lg:col-span-7">
            <span className="section-kicker">01 / Selected Engineering</span>
            <h2 className="section-heading mt-2">Flagship Case Studies</h2>
          </div>
          <p className="min-w-0 lg:col-span-5 text-[14.5px] leading-[1.6] text-[var(--ink-muted)]">
            Seven systems spanning deterministic automation, vectorless retrieval, multimodal CV,
            AST visualization, and real-time codegen. Hover or click any diagram node to inspect.
          </p>
        </div>

        <div>
          {FLAGSHIP_PROJECTS.map((study, idx) => (
            <CaseStudyArticle key={study.id} study={study} defaultOpen={idx === 0} />
          ))}
        </div>

        <p className="mt-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
          * Reference benchmark published by the PageIndex framework cited in Vectorless-RAG-Agent; not an internal benchmark claim.
        </p>
      </div>
    </section>
  );
}
