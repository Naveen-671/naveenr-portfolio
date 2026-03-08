import { FileText, Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useResumeModal } from '@/hooks/useResumeModal';
import { useState, useEffect } from 'react';

export default function ResumePreviewModal() {
  const { open, setOpen } = useResumeModal();
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex flex-col animate-in fade-in duration-300">
      <div className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-border">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <FileText size={18} className="text-primary" />
          Naveen_R_Resume.pdf
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(z => Math.max(50, z - 25))}>
            <ZoomOut size={16} />
          </Button>
          <span className="text-xs text-muted-foreground w-12 text-center">{zoom}%</span>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(z => Math.min(200, z + 25))}>
            <ZoomIn size={16} />
          </Button>
          <Button size="sm" className="gap-2 ml-4 glow-blue" asChild>
            <a href="/Naveen_R_Resume.pdf" download>
              <Download size={14} /> Download
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 ml-2" onClick={() => { setOpen(false); setZoom(100); }}>
            <X size={18} />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto flex justify-center p-4 md:p-6">
        <iframe
          src="/Naveen_R_Resume.pdf"
          title="Resume Preview"
          className="rounded-lg border border-border shadow-2xl bg-white transition-all duration-300"
          style={{ width: `${zoom * 8}px`, height: `${zoom * 11}px`, maxWidth: '100%' }}
        />
      </div>
    </div>
  );
}
