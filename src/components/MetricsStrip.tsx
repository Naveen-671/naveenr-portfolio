import { Code2, GitFork, Award, Briefcase } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useScrollParallax } from '@/hooks/useScrollParallax';
import AnimatedCounter from './AnimatedCounter';

const metrics = [
  { icon: Code2, label: 'Projects Built', value: 15, suffix: '+' },
  { icon: GitFork, label: 'GitHub Contributions', value: 133, suffix: '+' },
  { icon: Award, label: 'Certifications', value: 7, suffix: '+' },
  { icon: Briefcase, label: 'Internships', value: 3, suffix: '' },
];

export default function MetricsStrip() {
  const { ref, isVisible } = useScrollReveal();
  const { parallax } = useScrollParallax();

  return (
    <section id="metrics" className="py-20 border-y border-border relative overflow-hidden" ref={ref}>
      {/* Background glow with parallax */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-neon-blue/[0.02] via-transparent to-neon-purple/[0.02]"
        style={{ transform: `translateX(${parallax(-0.03)}px)` }}
      />
      {/* Extra floating orb */}
      <div
        className="absolute -top-20 left-1/3 w-64 h-64 rounded-full bg-neon-blue/[0.03] blur-[80px]"
        style={{ transform: `translateY(${parallax(-0.06)}px)` }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map(({ icon: Icon, label, value, suffix }, i) => (
            <div
              key={label}
              className={`flex flex-col items-center gap-4 text-center group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-glow" />
                <div className="relative p-4 rounded-xl bg-muted/50 text-primary group-hover:bg-primary/10 transition-all duration-500 group-hover:scale-110">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  <AnimatedCounter target={value} suffix={suffix} isVisible={isVisible} />
                </div>
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors uppercase tracking-wider">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
