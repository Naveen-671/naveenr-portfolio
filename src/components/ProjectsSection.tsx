import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const projects = [
  {
    title: 'Chat With PDF — RAG Chatbot',
    description:
      'AI chatbot that allows users to upload PDF documents and ask questions using natural language. Features document ingestion, embeddings, semantic retrieval, and context-aware LLM responses.',
    features: ['Document ingestion', 'Embeddings', 'Semantic retrieval', 'Context-aware LLM responses'],
    stack: ['Python', 'LangChain', 'Pinecone', 'LLMs'],
    color: 'neon-blue',
  },
  {
    title: 'Collaborative Web Designing Platform',
    description:
      'A real-time collaborative design platform similar to Figma with built-in AI code generation. Supports multi-user collaboration, live cursors, and design-to-code AI generation.',
    features: ['Multi-user collaboration', 'Live cursors', 'Real-time sync', 'AI design→code'],
    stack: ['Next.js', 'Liveblocks', 'Fabric.js', 'WebContainers', 'AI Agents'],
    color: 'neon-purple',
  },
  {
    title: 'WhatsApp AI Outreach Automation',
    description:
      'AI automation system for lead generation and conversational outreach. Integrates Google Maps scraping, automated messaging, AI conversation flows, and CRM dashboard.',
    features: ['Google Maps scraping', 'Automated messaging', 'AI conversations', 'Meeting scheduling'],
    stack: ['Apify', 'n8n', 'Webhooks', 'AI Agents'],
    color: 'neon-cyan',
  },
  {
    title: 'AI Financial Document Analysis',
    description:
      'AI platform that analyzes financial reports and extracts insights using NLP and RAG pipelines. Provides entity extraction, sentiment analysis, and document visualization.',
    features: ['Entity extraction', 'Sentiment analysis', 'RAG querying', 'Document visualization'],
    stack: ['Python', 'FastAPI', 'LangChain', 'Transformers'],
    color: 'neon-blue',
  },
];

export default function ProjectsSection() {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="py-24" ref={ref}>
      <div className="section-fade container mx-auto px-4" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            AI-powered products and developer tools built to solve real-world problems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="glass rounded-xl p-6 card-hover group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold leading-snug pr-4">{project.title}</h3>
                <ExternalLink size={16} className="text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1" />
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <ul className="grid grid-cols-2 gap-1.5 mb-5">
                {project.features.map((f) => (
                  <li key={f} className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-primary shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-[10px] font-medium bg-muted/80 hover:bg-muted">
                    {tech}
                  </Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
