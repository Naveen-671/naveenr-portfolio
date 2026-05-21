import { ArrowDown, ChevronDown, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TypewriterText from './TypewriterText';
import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { useScrollParallax } from '@/hooks/useScrollParallax';
import { use3DMode } from '@/hooks/use3DMode';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { useResumeModal } from '@/hooks/useResumeModal';

const HeroWorkspace = lazy(() => import('./3d/HeroWorkspace'));

export default function HeroSection() {
  const { parallax } = useScrollParallax();
  const is3D = use3DMode((s) => s.enabled);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const sectionRef = useRef<HTMLElement>(null);
  const workBtn = useMagneticHover<HTMLDivElement>(10);
  const contactBtn = useMagneticHover<HTMLDivElement>(10);
  const resumeBtn = useMagneticHover<HTMLDivElement>(10);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  return (
    <section 
      id="home" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_15%)] opacity-5 transition-opacity duration-1000" />
      <div 
        className="absolute inset-0 z-0 opacity-30 transition-transform duration-300 ease-out pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, var(--background) 70%)',
          transform: `translate(${(mousePos.x - 0.5) * -20}px, ${(mousePos.y - 0.5) * -20}px)`,
        }}
      />
      
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        <div className="mb-6 relative group animate-fade-in inline-block" style={{ animationDelay: '0.1s' }}>
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm text-sm font-medium text-muted-foreground relative z-10 transition-all duration-300 hover:border-primary/50 hover:text-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Available for opportunities
          </span>
        </div>

        {is3D ? (
          <Suspense fallback={<div className="h-[200px] w-full max-w-3xl flex items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
            <div className="w-full max-w-4xl h-[300px] md:h-[400px] relative z-20 mx-auto mb-2 animate-fade-in">
              <HeroWorkspace />
            </div>
          </Suspense>
        ) : (
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4 select-none group">
            <div className="overflow-hidden pb-2">
              <span className="inline-block transform transition-transform duration-700 ease-out hover:scale-[1.02] bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground to-muted-foreground">
                <TypewriterText text="Full-Stack" delay={0} speed={100} />
              </span>
            </div>
          </h1>
        )}

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6 tracking-tight animate-slide-up" style={{ animationDelay: '0.15s' }}>
          Building <span className="gradient-text">AI-Powered Systems & Developer Tools</span>
        </h2>
        
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          AI Engineer specializing in RAG systems, multi-agent workflows, and full-stack development. Building the future with LangChain, LLMs, and modern web technologies.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animate-delay-300" style={{ animationDelay: '0.45s' }}>
          <div ref={workBtn.ref} onMouseMove={workBtn.onMouseMove} onMouseLeave={workBtn.onMouseLeave} className="transition-transform duration-300 ease-out">
            <Button size="lg" asChild className="px-8 text-base glow-blue group relative overflow-hidden">
              <a href="#projects">
                <span className="relative z-10">View My Work</span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </a>
            </Button>
          </div>
          <div ref={resumeBtn.ref} onMouseMove={resumeBtn.onMouseMove} onMouseLeave={resumeBtn.onMouseLeave} className="transition-transform duration-300 ease-out">
            <Button size="lg" variant="outline" className="px-8 text-base border-primary/30 hover:border-primary/60 transition-colors duration-500 group gap-2" onClick={() => useResumeModal.getState().setOpen(true)}>
              <Download size={16} className="group-hover:animate-bounce shrink-0" />
              <span className="group-hover:gradient-text transition-all duration-300">Resume</span>
            </Button>
          </div>
          <div ref={contactBtn.ref} onMouseMove={contactBtn.onMouseMove} onMouseLeave={contactBtn.onMouseLeave} className="transition-transform duration-300 ease-out">
            <Button size="lg" variant="outline" asChild className="px-8 text-base border-border hover:border-primary/50 transition-colors duration-500 group">
              <a href="#contact">
                <span className="group-hover:gradient-text transition-all duration-300">Contact Me</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Dramatic scroll indicator */}
        <a
          href="#metrics"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors flex flex-col items-center gap-1"
          aria-label="Scroll down"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium mb-2">Scroll</span>
          <span className="flex flex-col items-center animate-bounce">
            <ChevronDown size={16} className="opacity-40" />
            <ChevronDown size={16} className="-mt-2 opacity-70" />
            <ChevronDown size={16} className="-mt-2" />
          </span>
        </a>
      </div>
    </section>
  );
}
