import { useScrollReveal } from '@/hooks/useScrollReveal';

const experiences = [
  {
    company: 'Cryptotech',
    role: 'Full-Stack Developer Intern',
    period: 'Feb 2026 – Present',
    description:
      'Developed a Qwen-VL-based form field parser that extracts structured data from document images using vision-language models. Implemented agentic RAG systems with multi-step reasoning and tool-calling for enterprise document workflows.',
    highlights: ['Qwen-VL Form Parser', 'Agentic RAG systems', 'Vision-Language Models', 'Enterprise Workflows'],
  },
  {
    company: 'ScalePods',
    role: 'AI Automation Intern',
    period: 'Oct 2025 – Jan 2026',
    description:
      'Built AI-driven WhatsApp outreach automation using Apify and n8n workflows. Developed conversational AI agents to qualify leads, schedule meetings, and track interactions across multiple channels.',
    highlights: ['WhatsApp AI automation', 'n8n workflow orchestration', 'Lead qualification agents', 'CRM integration'],
  },
  {
    company: 'Infosys Springboard',
    role: 'AI Intern',
    period: 'Oct 2025 – Dec 2025',
    description:
      'Built an AI financial document analysis platform using NLP pipelines and RAG-based querying to extract insights from financial reports. Implemented entity extraction, sentiment analysis, and interactive visualizations.',
    highlights: ['NLP pipelines', 'RAG-based querying', 'Financial report analysis', 'Named entity recognition'],
  },
  {
    company: 'CodeAlpha',
    role: 'Full-Stack Developer Intern',
    period: 'Sep 2024',
    description:
      'Built production-grade e-commerce and social media platforms from the ground up. Developed a full-featured online store with product catalog, cart, checkout, and payment integration. Created an Instagram-style social media app with user feeds, image uploads, likes, comments, and real-time notifications.',
    highlights: ['E-commerce platform', 'Instagram clone', 'Payment integration', 'Real-time notifications'],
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
                  <div>
                    <h3 className="text-lg font-bold">{exp.company}</h3>
                    <p className="text-sm text-primary font-medium">{exp.role}</p>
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
