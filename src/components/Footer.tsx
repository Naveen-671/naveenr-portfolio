import { PROFILE } from '@/data/portfolio';
import { GitHubMark, HuggingFaceMark, LinkedInMark } from './BrandMarks';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--rule-strong)] bg-[var(--bg-subtle)] py-8">
      <div className="editorial-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="font-mono-tech text-[11.5px] text-[var(--ink-muted)] tabular-nums">
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hairline-link"
          >
            <GitHubMark size={14} />
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hairline-link"
          >
            <LinkedInMark size={14} />
            LinkedIn
          </a>
          <a
            href={PROFILE.huggingfaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hairline-link"
          >
            <HuggingFaceMark size={14} />
            Hugging Face
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hairline-link">
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
