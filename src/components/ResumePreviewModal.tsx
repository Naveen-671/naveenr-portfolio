import { FileText, Download, X, ExternalLink, Image as ImageIcon } from 'lucide-react';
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
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex flex-col animate-in fade-in duration-300">
      <div className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-border">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <FileText size={18} className="text-primary" />
          Naveen_R_Resume
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom controls removed since native PDF viewer handles zooming */ }

          <Button size="sm" variant="outline" className="gap-2 text-xs" asChild>
            <a href="/Naveen_R_Resume.pdf" download>
              <Download size={14} /> Download PDF
            </a>
          </Button>
          <Button size="sm" className="gap-2 text-xs glow-blue" asChild>
            <a href="/Naveen_R_Resume.png" download>
              <ImageIcon size={14} /> Download Image
            </a>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 ml-2" onClick={() => { setOpen(false); }} aria-label="Close modal">
            <X size={18} />
          </Button>
        </div>
      </div>

      <div className="flex-1 w-full bg-black/40">
        <iframe 
          src="/Naveen_R_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH" 
          title="Naveen R Resume" 
          className="w-full h-full border-0"
        />
      </div>
    </div>
  );
}
