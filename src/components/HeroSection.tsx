import { useState } from 'react';
import { ArrowDownRight, Check, Copy, FileText } from 'lucide-react';
import { LEDGER_METRICS, PROFILE } from '@/data/portfolio';
import { useResumeModal } from '@/hooks/useResumeModal';
import { ClaudeMark } from './BrandMarks';

export default function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="top" className="bg-[var(--bg)] pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20">
      <div className="editorial-container">
        {/* Top meta line */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--rule)] text-[13px] text-[var(--ink-muted)]">
          <span>
            {PROFILE.role} · {PROFILE.currentOrg}
          </span>
          <span className="tabular-nums">{PROFILE.location}</span>
        </div>

        {/* Asymmetric editorial lead */}
        <div className="grid gap-10 pt-8 pb-10 lg:grid-cols-12 lg:gap-12 lg:pt-12 lg:pb-14">
          <div className="min-w-0 lg:col-span-8">
            <h1 className="font-display text-[clamp(2.35rem,4.9vw,4rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
              I build AI agents and document pipelines that people can check before they act.
            </h1>

            <p className="prose-measure mt-6 text-[1.05rem] sm:text-[1.1rem] leading-[1.6] text-[var(--ink-secondary)]">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#experience" className="btn-primary-ed">
                See Experience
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
                onClick={handleCopyEmail}
                className="btn-secondary-ed font-mono-tech text-[12px]"
                aria-label={`Copy email address ${PROFILE.email}`}
              >
                {copiedEmail ? (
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

          {/* Right concise profile facts (git clone box removed) */}
          <aside
            aria-label="Quick profile facts"
            className="min-w-0 lg:col-span-4 border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 border-[var(--rule)] flex flex-col justify-center gap-5"
          >
            <dl className="space-y-4 text-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="text-[12px] font-medium text-[var(--ink-muted)]">Current Role</dt>
                <dd className="font-medium text-[var(--ink)]">
                  AI Automation Engineer, ScalePods (Remote · Jun 2026–Present)
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[12px] font-medium text-[var(--ink-muted)]">Focus Areas</dt>
                <dd className="text-[var(--ink-secondary)]">
                  Vectorless RAG, multimodal document ML, MCP tool validation, streaming copilot UIs
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[12px] font-medium text-[var(--ink-muted)]">Latest Credential</dt>
                <dd className="inline-flex items-center gap-2 text-[var(--ink-secondary)]">
                  <ClaudeMark size={15} className="shrink-0" />
                  <span>Claude Certified Architect – Foundations (Anthropic, Aug 2026)</span>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {/* Hairline Ledger Metrics (work results only) */}
        <div
          aria-label="Verified work metrics"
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
              <div className="mt-0.5 text-[12px] text-[var(--ink-muted)]">{metric.context}</div>
            </div>
          ))}
        </div>

        <div className="sr-only" role="status" aria-live="polite">
          {copiedEmail && `Copied ${PROFILE.email} to clipboard.`}
        </div>
      </div>
    </section>
  );
}
