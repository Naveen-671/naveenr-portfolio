import { SKILL_MATRIX } from '@/data/portfolio';
import { TOOL_MARKS } from './BrandMarks';

export default function SkillsSection() {
  return (
    <section id="skills" className="section-shell bg-[var(--bg-subtle)]">
      <div className="editorial-container">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end mb-12">
          <div className="min-w-0 lg:col-span-7">
            <span className="section-kicker">03 / Technical Specification</span>
            <h2 className="section-heading mt-2">Stack &amp; Capabilities</h2>
          </div>
          <p className="min-w-0 lg:col-span-5 text-[14.5px] leading-[1.6] text-[var(--ink-muted)]">
            Grouped by architectural layer—visual index of tools shipped across internships and
            public repositories.
          </p>
        </div>

        <div className="border-y border-[var(--rule-strong)] divide-y divide-[var(--rule)]">
          {SKILL_MATRIX.map((row) => (
            <div
              key={row.domain}
              className="py-6 grid gap-4 md:grid-cols-12 md:gap-6 items-start"
            >
              <div className="md:col-span-3">
                <span className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.06em] text-[var(--accent)]">
                  {row.domain}
                </span>
                <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">
                  {row.note}
                </p>
              </div>

              <ul className="md:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-3">
                {row.tools.map((tool) => {
                  const Mark = TOOL_MARKS[tool];
                  return (
                    <li
                      key={tool}
                      className="flex items-center gap-2.5 text-[13.5px] font-medium text-[var(--ink)]"
                    >
                      {Mark ? (
                        <span
                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--rule)] bg-[var(--bg-elevated)]"
                          style={{ borderRadius: 'var(--radius-sm)' }}
                        >
                          <Mark size={14} />
                        </span>
                      ) : (
                        <span
                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--rule)] bg-[var(--bg-elevated)] font-mono-tech text-[9.5px] text-[var(--ink-muted)]"
                          style={{ borderRadius: 'var(--radius-sm)' }}
                          aria-hidden="true"
                        >
                          {tool.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                      <span className="truncate">{tool}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
