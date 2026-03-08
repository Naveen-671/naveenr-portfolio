import { useScrollReveal } from '@/hooks/useScrollReveal';

const experiences = [
  {
    company: 'ScalePods',
    role: 'AI Automation Intern',
    description:
      'Built AI-driven WhatsApp outreach automation using Apify and n8n workflows. Developed conversational AI agents to qualify leads, schedule meetings, and track interactions.',
  },
  {
    company: 'Infosys Springboard',
    role: 'AI Intern',
    description:
      'Built an AI financial document analysis platform using NLP pipelines and RAG-based querying to extract insights from financial reports.',
  },
];

export default function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className={`glass rounded-xl p-6 card-hover relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <div className="absolute top-6 left-0 w-1 h-10 rounded-r-full bg-gradient-to-b from-primary to-accent" />
              <h3 className="text-lg font-semibold">{exp.company}</h3>
              <p className="text-sm text-primary font-medium mb-3">{exp.role}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
