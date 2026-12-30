import { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, FileText, Image as ImageIcon, X } from 'lucide-react';
import { useResumeModal } from '@/hooks/useResumeModal';

export default function ResumePreviewModal() {
  const { open, setOpen } = useResumeModal();
  const [viewMode, setViewMode] = useState<'image' | 'pdf'>('image');
  const [imgError, setImgError] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[100] flex flex-col bg-[var(--bg)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule-strong)] px-4 sm:px-6 py-3 bg-[var(--bg-subtle)]">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-[var(--accent)]" aria-hidden="true" />
            <h2 id="resume-modal-title" className="font-mono-tech text-[13px] font-medium text-[var(--ink)]">
              Naveen_R_Resume
            </h2>
          </div>

          <div
            className="inline-flex border border-[var(--rule-strong)] bg-[var(--bg)] p-0.5"
            style={{ borderRadius: 'var(--radius-sm)' }}
          >
            <button
              type="button"
              onClick={() => setViewMode('image')}
              className={`px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                viewMode === 'image'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
              style={{ borderRadius: '2px' }}
            >
              Preview (HD)
            </button>
            <button
              type="button"
              onClick={() => setViewMode('pdf')}
              className={`px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                viewMode === 'pdf'
                  ? 'bg-[var(--ink)] text-[var(--bg)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
              style={{ borderRadius: '2px' }}
            >
              PDF Embed
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/Naveen_R_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-ed min-h-[36px] px-3 text-[12px]"
          >
            <ExternalLink size={13} aria-hidden="true" />
            Open PDF
          </a>
          <a
            href="/Naveen_R_Resume.pdf"
            download="Naveen_R_Resume.pdf"
            className="btn-primary-ed min-h-[36px] px-3 text-[12px]"
          >
            <Download size={13} aria-hidden="true" />
            Download PDF
          </a>
          <a
            href="/Naveen_R_Resume.png"
            download="Naveen_R_Resume.png"
            className="btn-secondary-ed min-h-[36px] px-3 text-[12px]"
          >
            <ImageIcon size={13} aria-hidden="true" />
            PNG
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--rule-strong)] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--bg)] transition-colors"
            style={{ borderRadius: 'var(--radius-sm)' }}
            aria-label="Close resume preview"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 w-full overflow-y-auto bg-[var(--bg-code)] p-4 sm:p-6">
        {viewMode === 'image' ? (
          <div className="mx-auto max-w-[900px]">
            {!imgError ? (
              <img
                src="/Naveen_R_Resume.png?v=20261230"
                alt="Naveen R Resume (300 DPI)"
                onError={() => setImgError(true)}
                className="block w-full h-auto border border-[var(--rule-strong)] bg-white"
                style={{ borderRadius: 'var(--radius-sm)' }}
              />
            ) : (
              <div className="border border-[var(--rule-strong)] bg-[var(--bg-elevated)] p-6 text-center">
                <p className="text-sm text-[var(--ink-secondary)]">
                  Preview image could not be loaded. Use Open PDF or Download PDF above.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full min-h-[75vh] w-full border border-[var(--rule-strong)] bg-[var(--bg-elevated)]">
            <iframe
              src="/Naveen_R_Resume.pdf?v=20261230#view=FitH"
              title="Naveen R Resume PDF"
              className="h-full min-h-[75vh] w-full border-0"
            />
          </div>
        )}
      </div>
    </div>
  );
}
