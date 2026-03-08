import { GraduationCap, Award, ExternalLink, FileText } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const certs = [
  {
    name: 'Google Data Analytics Professional Certificate',
    provider: 'Google — Coursera',
    detail: '8-course program · 180+ hours covering SQL, R, Tableau, data visualization, and data-driven decision making.',
    color: 'neon-blue',
  },
  {
    name: 'IBM AI Fundamentals',
    provider: 'IBM SkillsBuild',
    detail: 'Credential covering NLP, computer vision, ML, deep learning, neural networks, and AI ethics.',
    color: 'neon-purple',
  },
  {
    name: 'HuggingFace AI Agents',
    provider: 'Hugging Face',
    detail: 'Course with 72K+ enrollments covering agentic AI, tool-calling, multi-agent orchestration, and RAG agents. Dual certification.',
    color: 'neon-cyan',
  },
];

const publications = [
  {
    title: 'Collaborative Web Designing Platform Using Liveblocks',
    journal: 'IJRASET — International Journal for Research in Applied Science & Engineering Technology',
    description: 'Research paper on building a real-time collaborative design platform with live cursors, presence awareness, component libraries, and AI-assisted code generation using Liveblocks and WebContainers.',
    tags: ['Liveblocks', 'Real-time Collaboration', 'WebContainers', 'AI Code Generation'],
  },
];

export default function EducationSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="py-28" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">Learning</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Education Card */}
          <div className={`glass rounded-2xl p-8 relative overflow-hidden group transition-all duration-700 hover:border-primary/20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-700" />
            
            <div className="flex items-start gap-5">
              <div className="p-3 rounded-xl bg-muted/60 text-primary group-hover:scale-110 transition-transform duration-500">
                <GraduationCap size={28} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-1">Bachelor of Engineering</h3>
                <p className="text-sm text-primary font-medium mb-2">Information Science & Engineering</p>
                <p className="text-sm text-muted-foreground mb-4">Bahubali College of Engineering — VTU Belagavi</p>
                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-4xl font-extrabold gradient-text">9.2</span>
                    <span className="text-xs text-muted-foreground ml-2">CGPA</span>
                  </div>
                  <div className="h-8 w-px bg-border" />
                  <div>
                    <span className="text-sm font-medium text-foreground">Expected 2026</span>
                    <p className="text-xs text-muted-foreground">Arsikere, Karnataka</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Publications */}
          {publications.map((pub, i) => (
            <div
              key={pub.title}
              className={`glass rounded-2xl p-8 relative overflow-hidden group transition-all duration-700 hover:border-primary/20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${150 + i * 150}ms` }}
            >
              <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-700" />
              
              <div className="flex items-start gap-5">
                <div className="p-3 rounded-xl bg-muted/60 text-primary group-hover:scale-110 transition-transform duration-500">
                  <FileText size={28} />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-2 block">Published Research</span>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors duration-300">{pub.title}</h3>
                  <p className="text-xs text-primary/70 font-medium mb-3">{pub.journal}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{pub.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {pub.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-medium text-primary/80 bg-primary/10 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Certifications */}
          <div className="grid md:grid-cols-3 gap-6">
            {certs.map((cert, i) => (
              <div
                key={cert.name}
                className={`glass rounded-2xl p-6 group relative overflow-hidden transition-all duration-700 hover:border-primary/20 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-700" />
                
                <div className="flex items-center gap-2 mb-4">
                  <Award size={18} className="text-primary" />
                  <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{cert.provider}</span>
                </div>
                
                <h4 className="text-sm font-bold mb-3 leading-snug group-hover:text-primary transition-colors duration-300">{cert.name}</h4>
                
                <p className="text-xs text-muted-foreground leading-relaxed">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
