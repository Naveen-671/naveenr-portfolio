import { Github, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import GitHubContributions from './GitHubContributions';

const repos = [
  { name: 'AI-Web-Builder', description: 'Collaborative AI web design platform with real-time sync & Next.js live preview', lang: 'TypeScript', stars: 12 },
  { name: 'Vectorless-RAG-Agent', description: 'Vectorless document reasoning and hierarchy preserving PDF parsing', lang: 'Python', stars: 8 },
  { name: 'RepoLens', description: 'Visual repository codebase structural mapping and AI analysis tool', lang: 'TypeScript', stars: 5 },
  { name: 'Financial-Insight-AI', description: 'AI platform that analyzes financial reports and extracts insights using RAG', lang: 'Python', stars: 4 },
  { name: 'AI_short_video_generator_and_scheduler', description: 'End-to-end automated AI trend short video production pipeline', lang: 'Python', stars: 6 },
  { name: 'n8n-workflows', description: 'Google Maps scraping lead generation & WhatsApp outreach automation', lang: 'JavaScript', stars: 3 },
  { name: 'Chat-With-Web', description: 'AI chatbot to chat with any web content using RAG pipelines', lang: 'Python', stars: 3 },
  { name: 'Zentry', description: 'Award-winning game-style website clone with GSAP immersive animations', lang: 'JavaScript', stars: 10 },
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
