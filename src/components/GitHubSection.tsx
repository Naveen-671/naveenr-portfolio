import { Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const repos = [
  { name: 'Chat-With-PDF', description: 'RAG chatbot for PDF Q&A', lang: 'Python' },
  { name: 'Collaborative-Design', description: 'Real-time design platform with AI', lang: 'TypeScript' },
  { name: 'WhatsApp-AI-Outreach', description: 'Lead generation automation', lang: 'JavaScript' },
  { name: 'Financial-Doc-Analysis', description: 'NLP + RAG for financial reports', lang: 'Python' },
];

const langColors: Record<string, string> = {
  Python: 'bg-neon-blue',
  TypeScript: 'bg-neon-cyan',
  JavaScript: 'bg-yellow-400',
};

export default function GitHubSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="github" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Open <span className="gradient-text">Source</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Pinned repositories and projects on GitHub.
          </p>
          <Button variant="outline" size="sm" asChild className="gap-2 hover:border-primary/50 transition-colors duration-300">
            <a href="https://github.com/Naveen-671" target="_blank" rel="noopener noreferrer">
              <Github size={16} /> View GitHub Profile
            </a>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {repos.map((repo, i) => (
            <a
              key={repo.name}
              href={`https://github.com/Naveen-671/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass rounded-xl p-5 card-hover block group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Github size={14} className="text-muted-foreground" />
                <span className="text-sm font-semibold group-hover:text-primary transition-colors duration-300">{repo.name}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">{repo.description}</p>
              <Badge variant="secondary" className="text-[10px] gap-1.5">
                <span className={`h-2 w-2 rounded-full ${langColors[repo.lang] ?? 'bg-muted-foreground'}`} />
                {repo.lang}
              </Badge>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
