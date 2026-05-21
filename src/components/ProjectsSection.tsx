import { ExternalLink, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useRef, useState, lazy, Suspense } from 'react';
import { use3DMode } from '@/hooks/use3DMode';
import vibeAiImg from '@/assets/vibe_ai_codegen.png';
import webDesignerImg from '@/assets/web_designer.png';
import financialAiImg from '@/assets/financial_ai_preview.png';

const ProjectHolograms = lazy(() => import('./3d/ProjectHolograms'));

interface LiveDemoOption {
  label: string;
  url: string;
  image: string;
}

const projects = [
  {
    title: 'AI-Powered Collaborative Web Builder',
    description:
      'A multi-user collaborative web design platform using Liveblocks for real-time synchronization and Fabric.js for interactive design tools. Incorporated WebContainers to run a full Next.js environment directly in the browser, enabling live previews without local setup. Implemented AI-powered design-to-code generation using Inngest AI Agents and multiple LLMs to convert visual designs into functional website code with instant previews.',
    features: [
      'Real-time Collaboration',
      'Live Cursors & Presence',
      'AI Design→Code Generation',
      'WebContainer Live Preview',
      'Canvas-based Editing',
      'Published Research Paper (IJRASET)',
    ],
    stack: ['Next.js', 'Liveblocks', 'Fabric.js', 'WebContainers', 'AI Agents', 'LLMs'],
    color: 'neon-blue',
    github: 'https://github.com/Naveen-671/AI-Web-Builder',
    liveDemoOptions: [
      { label: 'AI Code Generation', url: 'https://vibe-seven-chi.vercel.app/', image: vibeAiImg },
      { label: 'Web Designer', url: 'https://webdesigner-pi.vercel.app/signup', image: webDesignerImg },
    ] as LiveDemoOption[],
  },
  {
    title: 'Hierarchical Vectorless RAG Agent',
    description:
      'A vectorless document reasoning system using PageIndex, PyMuPDF, and Docling to preserve PDF structure and retrieve relevant sections without embedding-based chunk search. Developed a hybrid agent workflow with client-side and server-side tool calling for document Q&A and multi-tool orchestration.',
    features: [
      'Vectorless Document Reasoning',
      'PDF Structure Preservation',
      'Hybrid Agent Workflow',
      'Multi-tool Orchestration',
      'Client & Server Tool Calling',
      'No Embedding Required',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'PyMuPDF', 'Docling'],
    color: 'neon-purple',
    github: 'https://github.com/Naveen-671/Vectorless-RAG-Agent',
  },
  {
    title: 'AI Financial Document Analysis',
    description:
      'AI platform that analyzes financial reports and extracts insights using NLP and RAG pipelines. Provides named entity extraction, sentiment analysis, and interactive document visualization with natural language querying.',
    features: [
      'Named Entity Extraction',
      'Sentiment Analysis',
      'RAG-based Querying',
      'Interactive Visualization',
      'Multi-format Support',
      'Trend Analysis',
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'Transformers', 'React'],
    color: 'neon-cyan',
    image: financialAiImg,
    github: 'https://github.com/Naveen-671/Financial-Insight-AI',
  },
  {
    title: 'RepoLens — Visual Repo Understanding',
    description:
      'An application where you can visually understand any GitHub repository instead of going through it manually or feeding it completely to an AI. Provides structured visual representation of codebases.',
    features: [
      'Visual Repo Analysis',
      'Code Structure Mapping',
      'AI-Powered Insights',
      'Interactive Exploration',
      'Dependency Visualization',
      'Smart Summaries',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'AI Agents'],
    color: 'neon-blue',
    github: 'https://github.com/Naveen-671/RepoLens',
  },
  {
    title: 'AI Short Video Generator & Scheduler',
    description:
      'Generate AI short videos on current trending topics across the internet and automatically schedule posting to YouTube and Instagram. End-to-end content automation pipeline.',
    features: [
      'Trend Detection',
      'AI Video Generation',
      'Auto-scheduling',
      'YouTube Integration',
      'Instagram Integration',
      'Content Pipeline',
    ],
    stack: ['Python', 'AI Agents', 'YouTube API', 'Instagram API'],
    color: 'neon-purple',
    github: 'https://github.com/Naveen-671/AI_short_video_generator_and_scheduler',
  },
  {
    title: 'WhatsApp AI Outreach Automation',
    description:
      'End-to-end AI automation system for lead generation and conversational outreach. Integrates Google Maps scraping for lead discovery, automated WhatsApp messaging, AI-driven conversation flows, and a CRM dashboard for tracking.',
    features: [
      'Google Maps Lead Scraping',
      'Automated WhatsApp Messaging',
      'AI Conversation Flows',
      'Meeting Scheduling',
      'CRM Dashboard',
      'n8n Orchestration',
    ],
    stack: ['Apify', 'n8n', 'Webhooks', 'AI Agents', 'WhatsApp API'],
    color: 'neon-cyan',
    github: 'https://github.com/Naveen-671/n8n-workflows',
  },
  {
    title: 'Chat With Web — RAG Chatbot',
    description:
      'AI chatbot that allows users to chat with web content using RAG pipelines. Features document ingestion, vector embeddings, semantic retrieval, and context-aware LLM responses.',
    features: [
      'Web Content Ingestion',
      'Vector Embeddings',
      'Semantic Retrieval',
      'Context-aware Responses',
      'Citation Support',
      'Multi-source Q&A',
    ],
    stack: ['Python', 'LangChain', 'Pinecone', 'OpenAI', 'FastAPI'],
    color: 'neon-blue',
    github: 'https://github.com/Naveen-671/Chat-With-Web',
  },
];

function ProjectCard({ project, index, isVisible }: { project: typeof projects[0]; index: number; isVisible: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showDemoOptions, setShowDemoOptions] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    card.style.transition = 'transform 0.15s ease-out';
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transition = 'transform 0.3s ease-out';
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    }
    setShowDemoOptions(false);
  };

  const hasMultipleDemos = !!(project as { liveDemoOptions?: LiveDemoOption[] }).liveDemoOptions;
  const demoOptions: LiveDemoOption[] = (project as { liveDemoOptions?: LiveDemoOption[] }).liveDemoOptions || [];

  const slideDir = index % 2 === 0 ? 'translate-x-0' : 'translate-x-0';
  const slideFrom = index % 2 === 0 ? '-translate-x-12' : 'translate-x-12';

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass rounded-2xl group relative overflow-hidden transition-all duration-300 hover:border-primary/30 ${isVisible ? `opacity-100 ${slideDir}` : `opacity-0 ${slideFrom}`}`}
      style={{ transitionDelay: `${index * 150}ms`, willChange: 'transform' }}
    >
      {/* Project preview image */}
      {project.image && (
        <div className="h-44 overflow-hidden border-b border-border/30">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, hsla(var(--neon-blue) / 0.1), transparent 40%)`,
        }}
      />
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border-gradient" />
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-${project.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div className="relative z-10 p-8">
        <div className="flex items-start justify-between mb-5">
          <h3 className="text-xl font-bold leading-snug pr-4 group-hover:gradient-text transition-all duration-300">{project.title}</h3>
          <div className="flex gap-2 shrink-0 mt-1">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-300" aria-label="GitHub">
              <Github size={18} />
            </a>
            {(project.liveDemo || hasMultipleDemos) ? (
              <a
                href={hasMultipleDemos ? demoOptions[0]?.url : project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300"
                aria-label="Live Demo"
                onClick={hasMultipleDemos ? (e) => { e.preventDefault(); setShowDemoOptions(!showDemoOptions); } : undefined}
              >
                <ExternalLink size={18} />
              </a>
            ) : (
              <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary transition-colors group-hover:rotate-12 duration-300" />
            )}
          </div>
        </div>

        {hasMultipleDemos && (
          <div className="relative mb-4">
            <button
              onClick={() => setShowDemoOptions(!showDemoOptions)}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full hover:bg-primary/20 transition-colors duration-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Demo
              <ExternalLink size={10} />
            </button>
            {showDemoOptions && (
              <div className="absolute top-full left-0 mt-2 z-30 flex gap-3 animate-in fade-in slide-in-from-top-2 duration-200">
                {demoOptions.map((opt) => (
                  <a
                    key={opt.label}
                    href={opt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/demo block rounded-xl overflow-hidden border border-border/50 bg-background/90 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_-5px_hsla(var(--neon-blue)/0.3)] w-44"
                  >
                    <div className="h-24 overflow-hidden">
                      <img src={opt.image} alt={opt.label} className="w-full h-full object-cover object-top group-hover/demo:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="px-3 py-2 text-[11px] font-semibold text-foreground text-center">
                      {opt.label}
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {!hasMultipleDemos && project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4 hover:bg-primary/20 transition-colors duration-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live Demo
          </a>
        )}

        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

        <ul className="grid grid-cols-2 gap-2 mb-6">
          {project.features.map((f, fi) => (
            <li
              key={f}
              className={`text-xs text-muted-foreground flex items-center gap-2 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
              style={{ transitionDelay: `${index * 150 + fi * 60}ms` }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 animate-pulse-glow" />
              {f}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-[11px] font-medium bg-muted/80 hover:bg-primary/20 hover:text-primary transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_-5px_hsla(var(--neon-blue)/0.3)]">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal();
  const is3D = use3DMode((s) => s.enabled);

  return (
    <section id="projects" className="py-28 relative" ref={ref}>
      {is3D && (
        <Suspense fallback={null}>
          <ProjectHolograms />
        </Suspense>
      )}

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">Portfolio</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            AI-powered products and developer tools built to solve real-world problems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
