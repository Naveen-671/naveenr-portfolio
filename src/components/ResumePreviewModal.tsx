import { FileText, Download, X, ZoomIn, ZoomOut, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useResumeModal } from '@/hooks/useResumeModal';
import { useEffect, useRef, useState, useCallback } from 'react';

export default function ResumePreviewModal() {
  const { open, setOpen } = useResumeModal();
  const [zoom, setZoom] = useState(1.5);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const renderPdf = useCallback(async (scale: number) => {
    try {
      setLoading(true);
      setError(false);
      const pdfjsLib = await import('pdfjs-dist');
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

      const pdf = await pdfjsLib.getDocument('/Naveen_R_Resume.pdf').promise;
      setNumPages(pdf.numPages);
      canvasRefs.current = new Array(pdf.numPages).fill(null);

      // Wait for next frame so canvases are mounted
      await new Promise(r => setTimeout(r, 50));

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRefs.current[i - 1];
        if (!canvas) continue;
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;
        await page.render({ canvasContext: ctx, viewport }).promise;
      }
      setLoading(false);
    } catch {
      setError(true);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      renderPdf(zoom);
    }
  }, [open, zoom, renderPdf]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex flex-col animate-in fade-in duration-300">
      <div className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-border">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <FileText size={18} className="text-primary" />
          Naveen_R_Resume.pdf
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(z => Math.max(0.75, z - 0.25))}>
            <ZoomOut size={16} />
          </Button>
          <span className="text-xs text-muted-foreground w-12 text-center">{Math.round(zoom * 100)}%</span>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(z => Math.min(3, z + 0.25))}>
            <ZoomIn size={16} />
          </Button>
          <Button size="sm" variant="outline" className="gap-2 ml-2" asChild>
            <a href="/Naveen_R_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={14} /> Open
            </a>
          </Button>
          <Button size="sm" className="gap-2 glow-blue" asChild>
            <a href="/Naveen_R_Resume.pdf" download>
              <Download size={14} /> Download
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 ml-2" onClick={() => { setOpen(false); setZoom(1.5); }}>
            <X size={18} />
          </Button>
        </div>
      </div>

      <div ref={containerRef} className="flex-1 overflow-auto flex flex-col items-center gap-4 p-4 md:p-6">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center py-20 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-muted/50 text-primary">
              <FileText size={64} strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Unable to render PDF</h4>
              <p className="text-muted-foreground mb-6">You can still download or open it in a new tab.</p>
              <div className="flex gap-3 justify-center">
                <Button variant="outline" className="gap-2" asChild>
                  <a href="/Naveen_R_Resume.pdf" target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={14} /> Open in New Tab
                  </a>
                </Button>
                <Button className="gap-2 glow-blue" asChild>
                  <a href="/Naveen_R_Resume.pdf" download>
                    <Download size={14} /> Download
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Canvas pages */}
        {Array.from({ length: numPages }).map((_, i) => (
          <canvas
            key={i}
            ref={(el) => { canvasRefs.current[i] = el; }}
            className="rounded-lg shadow-2xl border border-border"
          />
        ))}
      </div>
    </div>
  );
}
