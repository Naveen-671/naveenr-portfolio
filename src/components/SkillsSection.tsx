import { useScrollReveal } from '@/hooks/useScrollReveal';

const categories = [
  {
    title: 'Languages',
    skills: ['TypeScript', 'Python', 'Java', 'C', 'C#'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TailwindCSS', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'AI / ML',
    skills: ['RAG', 'LangChain', 'LLMs', 'AI Agents', 'NLP'],
  },
  {
    title: 'Infrastructure',
    skills: ['Git', 'Vercel', 'n8n', 'Webhooks', 'Postman'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'SQL'],
  },
];

export default function SkillsSection() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="py-24 border-t border-border" ref={ref}>
      <div className="section-fade container mx-auto px-4" ref={ref}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Technologies I use to build intelligent, scalable applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <div key={cat.title} className="glass rounded-xl p-5 card-hover">
              <h3 className="text-sm font-semibold text-primary mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-muted/60 text-foreground hover:bg-muted transition-colors"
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
