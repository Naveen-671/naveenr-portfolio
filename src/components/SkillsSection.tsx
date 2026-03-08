import { useScrollReveal } from '@/hooks/useScrollReveal';

const categories = [
  { title: 'Languages', skills: ['TypeScript', 'Python', 'Java', 'C', 'C#'] },
  { title: 'Frontend', skills: ['React', 'Next.js', 'TailwindCSS', 'HTML', 'CSS'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'] },
  { title: 'AI / ML', skills: ['RAG', 'LangChain', 'LLMs', 'AI Agents', 'NLP'] },
  { title: 'Infrastructure', skills: ['Git', 'Vercel', 'n8n', 'Webhooks', 'Postman'] },
  { title: 'Databases', skills: ['PostgreSQL', 'MongoDB', 'SQL'] },
];

export default function SkillsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Technologies I use to build intelligent, scalable applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {categories.map((cat, catIdx) => (
            <div
              key={cat.title}
              className={`glass rounded-xl p-5 card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${catIdx * 100}ms` }}
            >
              <h3 className="text-sm font-semibold text-primary mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg bg-muted/60 text-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: `${catIdx * 100 + skillIdx * 50}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
