import { useState } from 'react';
import { ArrowDownRight, Check, Copy, FileText, Terminal } from 'lucide-react';
import { LEDGER_METRICS, PROFILE } from '@/data/portfolio';
import { useResumeModal } from '@/hooks/useResumeModal';
import { ClaudeMark } from './BrandMarks';

export default function HeroSection() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'clone' | null>(null);

  const handleCopy = async (value: string, key: 'email' | 'clone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="top" className="bg-[var(--bg)] pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-18">
      <div className="editorial-container">
        {/* Top meta line */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--rule)] font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
          <span>
            {PROFILE.role} · {PROFILE.currentOrg}
          </span>
          <span className="tabular-nums">{PROFILE.location}</span>
        </div>

        {/* Asymmetric editorial lead */}
        <div className="grid gap-10 pt-8 pb-10 lg:grid-cols-12 lg:gap-12 lg:pt-12 lg:pb-14">
          <div className="min-w-0 lg:col-span-8">
            <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Production AI systems built with{' '}
              <em className="italic text-[var(--accent)] font-normal">deterministic</em> guardrails.
            </h1>

            <p className="prose-measure mt-6 text-[1.05rem] sm:text-[1.125rem] leading-[1.6] text-[var(--ink-secondary)]">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary-ed">
                Read Case Studies
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => useResumeModal.getState().setOpen(true)}
                className="btn-secondary-ed"
              >
                <FileText size={15} aria-hidden="true" />
                Resume PDF
              </button>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="btn-secondary-ed font-mono-tech text-[12px]"
                aria-label={`Copy email address ${PROFILE.email}`}
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check size={14} className="text-[var(--status-ok)]" aria-hidden="true" />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right dossier summary — tonal surface, zero nested rounded cards */}
          <aside
            aria-label="Quick profile facts"
            className="min-w-0 lg:col-span-4 border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 border-[var(--rule)] flex flex-col justify-between gap-6"
          >
            <dl className="space-y-4 text-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Current Role
                </dt>
                <dd className="font-medium text-[var(--ink)]">
                  AI Automation Engineer, ScalePods (Remote · Jun 2026–Present)
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Focus Areas
                </dt>
                <dd className="text-[var(--ink-secondary)]">
                  Vectorless RAG, multimodal document ML, MCP agent safety, streaming copilot UIs
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  Latest Credential
                </dt>
                <dd className="inline-flex items-center gap-2 text-[var(--ink-secondary)]">
                  <ClaudeMark size={15} className="shrink-0" />
                  <span>Claude Certified Architect – Foundations (Anthropic, Aug 2026)</span>
                </dd>
              </div>
            </dl>

            {/* Copyable CLI command */}
            <div className="bg-[var(--bg-code)] border border-[var(--rule)] p-3" style={{ borderRadius: 'var(--radius-sm)' }}>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  <Terminal size={12} aria-hidden="true" />
                  Inspect Flagship Repo
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.cloneSnippet, 'clone')}
                  className="font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--accent)] hover:underline"
                  aria-label="Copy git clone command"
                >
                  {copiedKey === 'clone' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <code className="block font-mono-tech text-[11px] leading-[1.55] text-[var(--ink)]">
                <span className="text-[var(--accent)]">git clone</span>{' '}
                <span className="break-words">https://github.com/Naveen-671/Vectorless-RAG-Agent.git</span>
              </code>
            </div>
          </aside>
        </div>

        {/* Hairline Ledger Metrics (Anti-Card: 1 flat horizontal band) */}
        <div
          aria-label="Verified impact metrics"
          className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--rule)]"
        >
          {LEDGER_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-5 sm:py-6 ${
                idx % 2 === 1 ? 'border-l border-[var(--rule)] pl-5 sm:pl-6' : 'pr-4'
              } ${
                idx >= 2 ? 'border-t border-[var(--rule)] lg:border-t-0 lg:border-l lg:pl-6' : ''
              } ${idx === 1 ? 'lg:pr-6' : ''}`}
            >
              <div className="font-display tabular-nums text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.025em] text-[var(--ink)]">
                {metric.value}
              </div>
              <div className="mt-2 text-[13px] font-medium text-[var(--ink)]">{metric.label}</div>
              <div className="mt-0.5 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                {metric.context}
              </div>
            </div>
          ))}
        </div>

        {/* Screen-reader live region for copy confirmations */}
        <div className="sr-only" role="status" aria-live="polite">
          {copiedKey === 'email' && `Copied ${PROFILE.email} to clipboard.`}
          {copiedKey === 'clone' && 'Copied git clone command to clipboard.'}
        </div>
      </div>
    </section>
  );
}
