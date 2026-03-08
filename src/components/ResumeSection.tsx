import { useState } from 'react';
import { FileText, Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function ResumeSection() {
  const { ref, isVisible } = useScrollReveal();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [zoom, setZoom] = useState(100);

  return (
    <>
      <section id="resume" className="py-28" ref={ref}>
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">Document</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
              My <span className="gradient-text">Resume</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              A snapshot of my experience, skills, and achievements
            </p>
          </div>

          <div className={`max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div
              className="glass rounded-xl p-8 flex flex-col items-center gap-6 group cursor-pointer hover:border-primary/20 transition-all duration-500"
              onClick={() => setPreviewOpen(true)}
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-6 rounded-xl bg-muted/50 text-primary group-hover:bg-primary/10 transition-all duration-500 group-hover:scale-110">
                  <FileText size={48} strokeWidth={1.5} />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold mb-1">Naveen_R_Resume.pdf</h3>
                <p className="text-sm text-muted-foreground">Click to preview</p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 hover:border-primary/50"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreviewOpen(true);
                  }}
                >
                  <FileText size={14} /> Preview
                </Button>
                <Button
                  size="sm"
                  className="gap-2"
                  asChild
                  onClick={(e) => e.stopPropagation()}
                >
                  <a href="/Naveen_R_Resume.pdf" download>
                    <Download size={14} /> Download
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-screen preview modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex flex-col animate-in fade-in duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              Naveen_R_Resume.pdf
            </h3>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setZoom(z => Math.max(50, z - 25))}
              >
                <ZoomOut size={16} />
              </Button>
              <span className="text-xs text-muted-foreground w-12 text-center">{zoom}%</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setZoom(z => Math.min(200, z + 25))}
              >
                <ZoomIn size={16} />
              </Button>
              <Button size="sm" className="gap-2 ml-4" asChild>
                <a href="/Naveen_R_Resume.pdf" download>
                  <Download size={14} /> Download
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 ml-2"
                onClick={() => { setPreviewOpen(false); setZoom(100); }}
              >
                <X size={18} />
              </Button>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="flex-1 overflow-auto flex justify-center p-6">
            <iframe
              src="/Naveen_R_Resume.pdf"
              title="Resume Preview"
              className="rounded-lg border border-border shadow-2xl bg-white transition-all duration-300"
              style={{ width: `${zoom * 8}px`, height: `${zoom * 11}px`, maxWidth: '100%' }}
            />
          </div>
        </div>
      )}
    </>
  );
}
