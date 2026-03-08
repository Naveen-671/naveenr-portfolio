import { FileText, Download, X, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useResumeModal } from '@/hooks/useResumeModal';
import { useEffect } from 'react';

export default function ResumePreviewModal() {
  const { open, setOpen } = useResumeModal();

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
          <Button size="sm" variant="outline" className="gap-2" asChild>
            <a href="/Naveen_R_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <ExternalLink size={14} /> Open in New Tab
            </a>
          </Button>
          <Button size="sm" className="gap-2 glow-blue" asChild>
            <a href="/Naveen_R_Resume.pdf" download>
              <Download size={14} /> Download
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 ml-2" onClick={() => setOpen(false)}>
            <X size={18} />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto flex justify-center p-4 md:p-6">
        <object
          data="/Naveen_R_Resume.pdf"
          type="application/pdf"
          className="w-full max-w-4xl h-full rounded-lg border border-border shadow-2xl"
        >
          {/* Fallback if browser blocks embedded PDF */}
          <div className="flex flex-col items-center justify-center h-full gap-6 text-center p-8">
            <div className="p-6 rounded-2xl bg-muted/50 text-primary">
              <FileText size={64} strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">PDF Preview Unavailable</h4>
              <p className="text-muted-foreground mb-6 max-w-md">
                Your browser is blocking the embedded PDF preview. You can download the resume or open it in a new tab.
              </p>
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
        </object>
      </div>
    </div>
  );
}
