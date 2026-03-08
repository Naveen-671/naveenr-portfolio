import { ArrowDown, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TypewriterText from './TypewriterText';
import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { useScrollParallax } from '@/hooks/useScrollParallax';
import { use3DMode } from '@/hooks/use3DMode';
import { useMagneticHover } from '@/hooks/useMagneticHover';

const HeroWorkspace = lazy(() => import('./3d/HeroWorkspace'));

export default function HeroSection() {
  const { parallax } = useScrollParallax();
  const is3D = use3DMode((s) => s.enabled);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const sectionRef = useRef<HTMLElement>(null);
  const workBtn = useMagneticHover<HTMLDivElement>(10);
  const contactBtn = useMagneticHover<HTMLDivElement>(10);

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
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* 3D Developer Workspace Background */}
      {is3D && (
        <div className="absolute inset-0" style={{ transform: `translateY(${parallax(0.3)}px)` }}>
          <Suspense fallback={null}>
            <HeroWorkspace />
          </Suspense>
        </div>
      )}

      {/* Mouse-reactive gradient blob */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[160px] opacity-30 pointer-events-none transition-transform duration-[2s] ease-out"
        style={{
          background: 'radial-gradient(circle, hsla(var(--neon-blue) / 0.4), hsla(var(--neon-purple) / 0.2), transparent 70%)',
          left: `${mousePos.x * 100}%`,
          top: `${mousePos.y * 100}%`,
          transform: `translate(-50%, -50%) translateY(${parallax(0.1)}px)`,
        }}
      />

      {/* Gradient orbs */}
      <div
        className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] animate-pulse-glow ${is3D ? 'bg-neon-blue/10' : 'bg-neon-blue/25'}`}
        style={{ transform: `translateY(${parallax(0.15)}px)` }}
      />
      <div
        className={`absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[120px] animate-pulse-glow ${is3D ? 'bg-neon-purple/10' : 'bg-neon-purple/25'}`}
        style={{ transform: `translateY(${parallax(0.1)}px)`, animationDelay: '1.5s' }}
      />
      <div
        className={`absolute top-1/2 left-1/2 w-72 h-72 rounded-full blur-[100px] animate-pulse-glow ${is3D ? 'bg-neon-cyan/5' : 'bg-neon-cyan/20'}`}
        style={{ transform: `translateY(${parallax(0.2)}px)`, animationDelay: '3s' }}
      />
      <div
        className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full bg-neon-purple/10 blur-[140px] animate-morph"
        style={{ transform: `translateY(${parallax(0.25)}px)` }}
      />

      {/* Hero content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl" style={{ transform: `translateY(${parallax(0.05)}px)` }}>
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs text-muted-foreground mb-8 animate-fade-in backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Available for opportunities
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-4 animate-slide-up">
          <TypewriterText />
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-foreground/80 font-medium mb-2 animate-slide-up" style={{ animationDelay: '0.15s' }}>
          Building{' '}
          <span className="gradient-text animate-shimmer bg-[length:200%_100%]">Intelligent Web Applications</span>
        </p>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          I design and build AI-powered systems, developer platforms, and full-stack products using modern technologies like React, LangChain, and LLMs.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.45s' }}>
          <div ref={workBtn.ref} onMouseMove={workBtn.onMouseMove} onMouseLeave={workBtn.onMouseLeave} className="transition-transform duration-300 ease-out">
            <Button size="lg" asChild className="px-8 text-base glow-blue group relative overflow-hidden">
              <a href="#projects">
                <span className="relative z-10">View My Work</span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </a>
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
