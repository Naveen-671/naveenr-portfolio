import { Github, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import GitHubContributions from './GitHubContributions';

const repos = [
  { name: 'Zentry', description: 'Award-winning game-style website clone with GSAP animations', lang: 'JavaScript', stars: 0 },
  { name: 'vibe', description: 'Collaborative platform for real-time team work', lang: 'TypeScript', stars: 1 },
  { name: 'Chat-With-Web', description: 'AI chatbot to chat with web content using RAG', lang: 'TypeScript', stars: 0 },
  { name: 'agentic-rag', description: 'Agentic RAG system with tool-calling & multi-step reasoning', lang: 'TypeScript', stars: 0 },
  { name: 'Financial-Insight-AI', description: 'AI-powered financial document analysis & insights', lang: 'JavaScript', stars: 0 },
  { name: 'figma', description: 'Collaborative web design platform (Figma-like)', lang: 'TypeScript', stars: 0 },
  { name: 'form_field_detection', description: 'ML-based form field detection from document images', lang: 'Python', stars: 0 },
  { name: 'aura-social-media-platform', description: 'Instagram-like social media platform', lang: 'TypeScript', stars: 0 },
];

const langColors: Record<string, string> = {
  Python: 'bg-blue-400',
  TypeScript: 'bg-neon-cyan',
  JavaScript: 'bg-yellow-400',
};

export default function GitHubSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="github" className="py-28" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">Open Source</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            GitHub <span className="gradient-text">Repos</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-4 text-lg">
            243+ contributions in the last year · Pull Shark x2 · GitHub Developer Program Member
          </p>
          <Button variant="outline" size="sm" asChild className="gap-2 hover:border-primary/50 transition-colors duration-300 hover:glow-blue">
            <a href="https://github.com/Naveen-671" target="_blank" rel="noopener noreferrer">
              <Github size={16} /> View Full Profile
            </a>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {repos.map((repo, i) => (
            <a
              key={repo.name}
              href={`https://github.com/Naveen-671/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass rounded-xl p-5 block group relative overflow-hidden transition-all duration-700 hover:border-primary/20 hover:scale-[1.02] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
              
              <div className="flex items-center gap-2 mb-3">
                <Github size={14} className="text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                <span className="text-sm font-bold truncate group-hover:text-primary transition-colors duration-300">{repo.name}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed line-clamp-2">{repo.description}</p>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-[10px] gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${langColors[repo.lang] ?? 'bg-muted-foreground'}`} />
                  {repo.lang}
                </Badge>
                {repo.stars > 0 && (
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Star size={10} /> {repo.stars}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>

        <GitHubContributions />
      </div>
    </section>
  );
}
