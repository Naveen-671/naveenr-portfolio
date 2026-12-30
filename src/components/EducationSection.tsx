import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PUBLICATION } from '@/data/portfolio';
import { getIssuerMark } from './BrandMarks';

export default function EducationSection() {
  return (
    <section id="education" className="section-shell">
      <div className="editorial-container">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7">
            <span className="section-kicker">04 · Credentials</span>
            <h2 className="section-heading mt-2">Education, Paper &amp; Certifications</h2>
          </div>
          <p className="lg:col-span-5 text-[14.5px] leading-[1.6] text-[var(--ink-muted)]">
            Academic record, peer-reviewed publication, and verified credentials across AI systems,
            MCP, cloud, and analytics.
          </p>
        </div>

        {/* Education & Publication side-by-side hairline spread */}
        <div className="grid gap-8 lg:grid-cols-12 pb-12 border-b border-[var(--rule-strong)]">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-muted)]">
              Degree
            </span>
            <h3 className="mt-2 font-display text-[1.55rem] font-medium leading-[1.18] tracking-[-0.015em] text-[var(--ink)]">
              {EDUCATION.degree}
            </h3>
            <p className="mt-2 text-[14.5px] text-[var(--ink-secondary)]">
              {EDUCATION.school} · {EDUCATION.university}
            </p>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-3 pt-4 border-t border-[var(--rule)]">
              <div>
                <div className="font-display tabular-nums text-3xl font-medium text-[var(--ink)] leading-none">
                  {EDUCATION.cgpa}
                </div>
                <div className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                  Cumulative GPA
                </div>
              </div>
              <div>
                <div className="font-mono-tech tabular-nums text-[15px] font-medium text-[var(--ink)] leading-none">
                  {EDUCATION.graduation}
                </div>
                <div className="mt-1.5 font-mono-tech text-[11px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                  Graduated · {EDUCATION.location}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 border-t pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 border-[var(--rule)]">
            <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--accent)]">
              Published Research
            </span>
            <h3 className="mt-2 font-display text-[1.45rem] font-medium leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
              {PUBLICATION.title}
            </h3>
            <p className="mt-2 font-mono-tech text-[11.5px] text-[var(--ink-muted)]">
              {PUBLICATION.journal}
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
              {PUBLICATION.summary}
            </p>
            <a
              href={PUBLICATION.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--accent)] hover:underline underline-offset-4"
            >
              Read paper on IJRASET
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Certifications Ledger */}
        <div className="mt-10">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h3 className="font-mono-tech text-[11.5px] uppercase tracking-[0.07em] text-[var(--ink)]">
              Certifications Ledger ({CERTIFICATIONS.length})
            </h3>
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              Ordered by recency &amp; AI relevance
            </span>
          </div>

          <div className="overflow-x-auto border-y border-[var(--rule)]">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--rule)] font-mono-tech text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-muted)]">
                  <th className="py-3 pr-4 font-medium">Credential</th>
                  <th className="py-3 pr-4 font-medium">Issuer</th>
                  <th className="py-3 pr-4 font-medium">Scope</th>
                  <th className="py-3 font-medium text-right">Proof</th>
                </tr>
              </thead>
              <tbody>
                {CERTIFICATIONS.map((cert) => {
                  const Mark = getIssuerMark(cert.issuer, cert.name);
                  return (
                    <tr
                      key={cert.name}
                      className="border-b border-[var(--rule)] last:border-b-0"
                    >
                      <td className="py-3.5 pr-4 font-medium text-[13.5px] text-[var(--ink)]">
                        <span className="inline-flex items-center gap-2.5">
                          {Mark && (
                            <span
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-[var(--rule)] bg-[var(--bg-elevated)]"
                              style={{ borderRadius: 'var(--radius-sm)' }}
                            >
                              <Mark size={14} />
                            </span>
                          )}
                          <span>
                            {cert.name}
                            {cert.year && (
                              <span className="ml-2 font-mono-tech tabular-nums text-[11px] font-normal text-[var(--ink-muted)]">
                                ({cert.year})
                              </span>
                            )}
                          </span>
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 font-mono-tech text-[11.5px] text-[var(--ink-secondary)] whitespace-nowrap">
                        {cert.issuer}
                      </td>
                      <td className="py-3.5 pr-4 text-[13px] text-[var(--ink-muted)] max-w-[340px]">
                        {cert.detail}
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap">
                        {cert.verifyUrl ? (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-[12.5px] font-medium hairline-link"
                          >
                            Verify
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                            On resume
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
