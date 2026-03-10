import { useScrollReveal } from '@/hooks/useScrollReveal';
import { lazy, Suspense } from 'react';
import { use3DMode } from '@/hooks/use3DMode';
import { techLogoMap } from './TechLogos';

const SkillsGraph3D = lazy(() => import('./3d/SkillsGraph3D'));

const categories = [
  { title: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'C', 'C#'], icon: '⟨/⟩' },
  { title: 'Frontend', skills: ['React', 'Next.js', 'TailwindCSS', 'HTML', 'CSS'], icon: '◧' },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'], icon: '⚙' },
  { title: 'AI / ML', skills: ['RAG', 'LangChain', 'LLMs', 'AI Agents', 'NLP', 'Transformers', 'Tanstack AI', 'Finetuning', 'Ollama'], icon: '◎' },
  { title: 'Infrastructure', skills: ['Git', 'Vercel', 'n8n', 'Webhooks', 'Postman', 'Docker'], icon: '△' },
  { title: 'Databases', skills: ['PostgreSQL', 'MongoDB', 'SQL', 'Pinecone', 'Qdrant DB'], icon: '⬡' },
];

export default function SkillsSection() {
  const { ref, isVisible } = useScrollReveal();
  const is3D = use3DMode((s) => s.enabled);

  return (
    <section id="skills" className="py-28 relative" ref={ref}>
      {is3D && (
        <Suspense fallback={null}>
          <SkillsGraph3D />
        </Suspense>
      )}

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">Expertise</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Skills & <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Technologies I use to build intelligent, scalable applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {categories.map((cat, catIdx) => (
            <div
              key={cat.title}
              className={`glass rounded-2xl p-6 group relative overflow-hidden transition-all duration-700 hover:border-primary/20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${catIdx * 120}ms` }}
            >
              <span className="absolute top-4 right-4 text-4xl opacity-[0.04] font-mono group-hover:opacity-[0.08] transition-opacity duration-500">{cat.icon}</span>
              <div className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-700 group-hover:w-full w-0" />

              <h3 className="text-sm font-semibold text-primary mb-5 uppercase tracking-wider">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, skillIdx) => {
                  const Logo = techLogoMap[skill];
                  return (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-muted/60 text-foreground/80 hover:bg-primary/20 hover:text-primary transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_-5px_hsla(var(--neon-blue)/0.3)] cursor-default ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                      style={{ transitionDelay: `${catIdx * 120 + skillIdx * 60}ms`, animationDelay: `${skillIdx * 0.5}s` }}
                    >
                      {Logo && <Logo size={14} />}
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
