import { EXPERIENCES } from '@/data/portfolio';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <div className="editorial-container">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <span className="section-kicker">02 / Career Ledger</span>
            <h2 className="section-heading mt-2">Work Experience</h2>
          </div>
          <p className="lg:col-span-5 text-[14.5px] leading-[1.6] text-[var(--ink-muted)]">
            Chronological record of shipped automation, document-understanding ML, and full-stack AI
            engineering roles.
          </p>
        </div>

        <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule-strong)]">
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="py-8 sm:py-10 grid gap-5 lg:grid-cols-12 lg:gap-10">
              {/* Fixed date column — guarantees zero heading/badge overlap */}
              <div className="min-w-0 lg:col-span-3 flex flex-col gap-2">
                <div
                  className="inline-flex h-10 w-fit max-w-[140px] items-center justify-center overflow-hidden border border-[var(--rule)] px-2 py-1"
                  style={{ backgroundColor: exp.logoBg, borderRadius: 'var(--radius-sm)' }}
                >
                  <img
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    className="h-full w-auto max-w-full object-contain"
                  />
                </div>
                <span className="font-mono-tech tabular-nums text-[12.5px] font-medium text-[var(--ink)]">
                  {exp.period}
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                  {exp.type}
                </span>
                {exp.current && (
                  <span className="mt-0.5 inline-flex w-fit items-center gap-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[var(--status-ok)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)]" aria-hidden="true" />
                    Current Role
                  </span>
                )}
              </div>

              {/* Content column */}
              <div className="lg:col-span-9">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] font-medium leading-tight tracking-[-0.015em] text-[var(--ink)]">
                    {exp.role}
                  </h3>
                  <span className="text-[15px] font-medium text-[var(--accent)]">
                    {exp.company}
                  </span>
                </div>

                <p className="prose-measure mt-2 text-[14.5px] leading-[1.58] text-[var(--ink-muted)]">
                  {exp.scope}
                </p>

                <ul className="prose-measure mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        className="mt-[0.65em] h-px w-3 shrink-0 bg-[var(--rule-strong)]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 font-mono-tech text-[11.5px] leading-[1.6] text-[var(--ink-muted)]">
                  {exp.stack.join(' · ')}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
