import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TypewriterText from './TypewriterText';
import { lazy, Suspense } from 'react';
import { useScrollParallax } from '@/hooks/useScrollParallax';
import { use3DMode } from '@/hooks/use3DMode';

const HeroWorkspace = lazy(() => import('./3d/HeroWorkspace'));

export default function HeroSection() {
  const { parallax } = useScrollParallax();
  const is3D = use3DMode((s) => s.enabled);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* 3D Developer Workspace Background */}
      {is3D && (
        <div style={{ transform: `translateY(${parallax(0.3)}px)` }}>
          <Suspense fallback={null}>
            <HeroWorkspace />
          </Suspense>
        </div>
      )}

      {/* Gradient orbs — stronger when 3D is off */}
      <div
        className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] animate-pulse-glow ${is3D ? 'bg-neon-blue/10' : 'bg-neon-blue/20'}`}
        style={{ transform: `translateY(${parallax(0.15)}px)` }}
      />
      <div
        className={`absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[120px] animate-pulse-glow ${is3D ? 'bg-neon-purple/10' : 'bg-neon-purple/20'}`}
        style={{ transform: `translateY(${parallax(0.1)}px)`, animationDelay: '1.5s' }}
      />
      <div
        className={`absolute top-1/2 left-1/2 w-72 h-72 rounded-full blur-[100px] animate-pulse-glow ${is3D ? 'bg-neon-cyan/5' : 'bg-neon-cyan/15'}`}
        style={{ transform: `translateY(${parallax(0.2)}px)`, animationDelay: '3s' }}
      />
      {/* Extra orb for depth */}
      <div
        className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full bg-neon-purple/8 blur-[140px] animate-morph"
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
          <Button size="lg" asChild className="px-8 text-base glow-blue group relative overflow-hidden">
            <a href="#projects">
              <span className="relative z-10">View My Work</span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="px-8 text-base border-border hover:border-primary/50 transition-colors duration-500 group">
            <a href="#contact">
              <span className="group-hover:gradient-text transition-all duration-300">Contact Me</span>
            </a>
          </Button>
        </div>

        <a
          href="#metrics"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors animate-float"
          aria-label="Scroll down"
        >
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
