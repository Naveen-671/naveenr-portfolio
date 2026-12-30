import { useState, useEffect } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useResumeModal } from '@/hooks/useResumeModal';
import { PROFILE } from '@/data/portfolio';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#skills' },
  { label: 'Credentials', href: '#education' },
  { label: 'Repos', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('naveen-theme', next);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--rule)] bg-[var(--bg)]/95 backdrop-blur-sm"
      style={{ height: 'var(--header-h)' }}
    >
      <div className="editorial-container flex h-full items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-baseline gap-2.5 whitespace-nowrap shrink-0 no-underline group"
        >
          <span className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--ink)]">
            {PROFILE.name}
          </span>
          <span className="hidden lg:inline font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-colors">
            AI / Full-Stack
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isCurrent = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`whitespace-nowrap px-2.5 py-2 text-[13px] font-medium transition-colors ${
                  isCurrent
                    ? 'text-[var(--accent)] underline decoration-[var(--accent)] underline-offset-[6px]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <div className="mx-2 h-4 w-px bg-[var(--rule)]" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center border border-transparent text-[var(--ink-secondary)] hover:border-[var(--rule)] hover:text-[var(--ink)] transition-colors"
            style={{ borderRadius: 'var(--radius-sm)' }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <button
            type="button"
            onClick={() => useResumeModal.getState().setOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap border border-[var(--rule-strong)] px-3 text-[13px] font-medium text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--bg-subtle)] transition-colors"
            style={{ borderRadius: 'var(--radius-sm)' }}
          >
            <FileText size={14} aria-hidden="true" />
            Resume
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--rule)] text-[var(--ink)]"
            style={{ borderRadius: 'var(--radius-sm)' }}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--rule)] text-[var(--ink)]"
            style={{ borderRadius: 'var(--radius-sm)' }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-b border-[var(--rule)] bg-[var(--bg)]"
        >
          <nav aria-label="Mobile navigation" className="editorial-container flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[var(--rule)] py-3 text-[15px] font-medium text-[var(--ink)] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                useResumeModal.getState().setOpen(true);
              }}
              className="btn-primary-ed mt-4 w-full"
            >
              <FileText size={15} aria-hidden="true" />
              View Resume PDF
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
