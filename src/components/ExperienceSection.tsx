import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Building2 } from 'lucide-react';

const experiences = [
  {
    company: 'CryptoTech Laboratories Pvt. Ltd.',
    role: 'AI Developer Intern',
    period: 'Feb 2026 – May 2026',
    description:
      'Developed an AI pipeline for a digital signature platform using multimodal VLM fine-tuning, QLoRA, and layout-aware document analysis, improving checkbox and signature field recall by 65%. Architected a vectorless RAG backend with FastAPI, LangChain, PyMuPDF, and Docling to preserve document structure and visual hierarchy during retrieval and reasoning. Engineered secure multi-agent workflows using CrewAI, Qdrant, ChromaDB, Pydantic, and MCP-based validation to reduce hallucinations and enforce controlled agent access.',
    highlights: ['Multimodal VLM Fine-tuning', 'QLoRA', 'Vectorless RAG', 'CrewAI Multi-Agent', 'MCP Validation'],
    logo: '/cryptotech_logo.jpg',
  },
  {
    company: 'ScalePods',
    role: 'AI Automation Intern',
    period: 'Oct 2025 – Jan 2026',
    description:
      'Architected AI-driven WhatsApp outreach and lead automation workflows using n8n, Apify, webhooks, and Google Maps data pipelines to manage 500+ leads per week across multiple business domains. Developed conversational agent flows for lead qualification, response handling, meeting scheduling, calendar synchronization, and CRM/dashboard status tracking.',
    highlights: ['500+ Leads/Week', 'n8n Orchestration', 'WhatsApp AI Outreach', 'CRM Integration'],
    logo: '/scalepods_logo.jpg',
  },
  {
    company: 'Infosys Springboard',
    role: 'AI Intern',
    period: 'Oct 2025 – Dec 2025',
    description:
      'Built a financial document intelligence platform to extract entities, analyze sentiment, and generate insights from large-scale reports. Implemented RAG-based search and NLP pipelines using Python, FastAPI, LangChain, and transformer models. Delivered REST APIs and a responsive frontend for document ingestion, analysis, and visualization.',
    highlights: ['NLP Pipelines', 'RAG-based Search', 'Sentiment Analysis', 'FastAPI + React'],
    logo: '/infosys_logo.png',
  },
];

export default function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="py-28" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">Career</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Animated timeline line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-[1px]">
            <div
              className={`h-full bg-gradient-to-b from-primary via-accent to-primary/20 transition-all duration-[1.5s] ease-out origin-top ${isVisible ? 'scale-y-100' : 'scale-y-0'}`}
            />
          </div>

          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`relative flex items-start gap-8 mb-16 last:mb-0 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              style={{ transitionDelay: `${400 + i * 300}ms` }}
            >
              {/* Timeline dot */}
              <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 z-10">
                <div className="relative">
                  <div className="h-[14px] w-[14px] rounded-full bg-primary border-[3px] border-background" />
                  <div className="absolute inset-0 h-[14px] w-[14px] rounded-full bg-primary animate-ping opacity-20" />
                </div>
              </div>

              {/* Card */}
              <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] glass rounded-2xl p-6 group relative overflow-hidden hover:border-primary/20 transition-all duration-500 ${i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                {/* Animated side bar */}
                <div className={`absolute ${i % 2 === 0 ? 'left-0' : 'right-0 md:left-0'} top-0 w-[3px] h-0 group-hover:h-full bg-gradient-to-b from-primary to-accent transition-all duration-700`} />
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-auto min-w-[40px] max-w-[140px] rounded-md overflow-hidden bg-white/5 flex items-center justify-center shrink-0 border border-border/50 p-1">
                      {exp.logo ? (
                        <img src={exp.logo} alt={exp.company} className="w-auto h-full object-contain" />
                      ) : (
                        <Building2 size={20} className="text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{exp.company}</h3>
                      <p className="text-sm text-primary font-medium">{exp.role}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono bg-muted/60 px-2 py-1 rounded-md whitespace-nowrap self-start">{exp.period}</span>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{exp.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((h) => (
                    <span key={h} className="text-[10px] font-medium text-primary/80 bg-primary/10 px-2 py-1 rounded-md">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
