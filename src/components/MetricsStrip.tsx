import { Brain, Bot, Radio, Workflow } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const metrics = [
  { icon: Brain, label: 'RAG Systems' },
  { icon: Bot, label: 'AI Agents' },
  { icon: Radio, label: 'Realtime Apps' },
  { icon: Workflow, label: 'Automation Pipelines' },
];

export default function MetricsStrip() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="metrics" className="py-16 border-y border-border" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {metrics.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className={`flex flex-col items-center gap-3 text-center group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="p-3 rounded-xl bg-muted/50 text-primary group-hover:glow-blue transition-all duration-300 group-hover:scale-110">
                <Icon size={24} />
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
