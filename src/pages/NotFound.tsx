import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-6">
      <div className="max-w-md border-t border-[var(--rule-strong)] pt-6">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.07em] text-[var(--accent)]">
          Error 404
        </span>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-[-0.02em] text-[var(--ink)]">
          Page not found
        </h1>
        <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
          The route you requested does not exist on this portfolio.
        </p>
        <Link to="/" className="btn-primary-ed mt-6">
          Return to portfolio
        </Link>
      </div>
    </main>
  );
}
