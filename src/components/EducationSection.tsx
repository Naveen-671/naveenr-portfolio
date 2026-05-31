import { GraduationCap, Award, FileText, ExternalLink } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { getProviderLogo } from './TechLogos';

const certs = [
  {
    name: 'Pydantic for LLM Workflows',
    provider: 'DeepLearning.AI',
    detail: 'Course covering Pydantic for robust data validation, parsing, and structured outputs in LLM workflows.',
    brandColor: '#F83151',
    verifyUrl: 'https://learn.deeplearning.ai/accomplishments/c992d2b3-f46d-4f5e-b9ec-133343ebf0b8',
  },
  {
    name: 'Model Context Protocol: Advanced Topics',
    provider: 'Anthropic',
    detail: 'Explored advanced MCP concepts including multi-tool workflows, context management, scalable AI agent communication, and structured orchestration.',
    brandColor: '#F0F0F0',
    verifyUrl: 'https://verify.skilljar.com/c/49x3hzjz4cme',
  },
  {
    name: 'Introduction to Model Context Protocol',
    provider: 'Anthropic',
    detail: 'Learned the fundamentals of Model Context Protocol (MCP) and AI tool integration, exploring communication between AI models, external tools, and applications.',
    brandColor: '#F0F0F0',
    verifyUrl: 'https://verify.skilljar.com/c/xefbumz6549x',
  },
  {
    name: 'Oracle Cloud Infrastructure 2025 AI Foundations',
    provider: 'Oracle',
    detail: 'Associate certification covering OCI AI services, machine learning fundamentals, and generative AI on Oracle Cloud.',
    brandColor: '#F80000',
    verifyUrl: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=A18A7480D290ED804583BB2B45ABB04976B78C0A94C2C52E9E3139BF421ABFD1',
  },
  {
    name: 'AI Agents Fundamentals',
    provider: 'Hugging Face',
    detail: 'Course with 72K+ enrollments covering agentic AI, tool-calling, multi-agent orchestration, and RAG agents. Dual certification.',
    brandColor: '#FFD21E',
    verifyUrl: 'https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/Naveen671/2025-08-05.png',
  },
  {
    name: 'Artificial Intelligence Fundamentals',
    provider: 'IBM SkillsBuild',
    detail: 'Credential covering NLP, computer vision, ML, deep learning, neural networks, and AI ethics.',
    brandColor: '#0530AD',
    verifyUrl: 'https://www.credly.com/badges/868a2af0-eef7-4cd3-86bf-d5d656da8674/linked_in_profile',
  },
  {
    name: 'Foundational C# with Microsoft',
    provider: 'freeCodeCamp',
    detail: 'Certification covering C# fundamentals, object-oriented programming, and .NET framework essentials.',
    brandColor: '#0A0A23',
    verifyUrl: 'https://freecodecamp.org/certification/NaveenR/foundational-c-sharp-with-microsoft',
  },
  {
    name: 'Google Data Analytics Professional Certificate',
    provider: 'Google — Coursera',
    detail: '8-course program · 180+ hours covering SQL, R, Tableau, data visualization, and data-driven decision making.',
    brandColor: '#4285F4',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/specialization/6D4TE6RJBM5U',
  },
  {
    name: 'HTML Essential Training',
    provider: 'LinkedIn Learning',
    detail: 'Comprehensive training on semantic HTML5, accessibility best practices, and modern web standards.',
    brandColor: '#0A66C2',
    verifyUrl: 'https://www.linkedin.com/learning/certificates/ce64aaa28d866a20c05e23eb0b393d6bd262af428a77d26c986f9cbb5d763b79',
  },
  {
    name: 'Google Cybersecurity Professional Certificate',
    provider: 'Google — Coursera',
    detail: 'Professional certification covering security frameworks, network security, threat analysis, and incident response.',
    brandColor: '#34A853',
    verifyUrl: 'https://coursera.org/verify/professional-cert/JQ76TVT278HN',
  },
];

const publications = [
  {
    title: 'Collaborative Web Designing Platform Using Liveblocks',
    journal: 'IJRASET — International Journal for Research in Applied Science & Engineering Technology',
    description: 'Research paper on building a real-time collaborative design platform with live cursors, presence awareness, component libraries, and AI-assisted code generation using Liveblocks and WebContainers.',
    tags: ['Liveblocks', 'Real-time Collaboration', 'WebContainers', 'AI Code Generation'],
    url: 'https://www.ijraset.com/best-journal/collaborative-web-designing-platform-using-liveblocks',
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
                    <span className="text-sm font-medium text-foreground">2026</span>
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
                  <div className="flex flex-wrap items-center gap-2">
                    {pub.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-medium text-primary/80 bg-primary/10 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                    {pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline ml-auto"
                      >
                        Read Paper <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Certifications */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certs.map((cert, i) => {
              const ProviderLogo = getProviderLogo(cert.provider);
              return (
                <div
                  key={cert.name}
                  className={`glass rounded-2xl p-6 group relative overflow-hidden transition-all duration-700 hover:border-primary/20 flex flex-col ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                  style={{ transitionDelay: `${200 + i * 100}ms` }}
                >
                  <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-700" />
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0 overflow-hidden"
                      style={{ backgroundColor: `${cert.brandColor}20` }}
                    >
                      {ProviderLogo ? (
                        <ProviderLogo size={20} />
                      ) : (
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: cert.brandColor }}
                        />
                      )}
                    </div>
                    <div>
                      <Award size={14} className="text-primary mb-0.5" />
                      <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider block">{cert.provider}</span>
                    </div>
                  </div>
                  
                  <h4 className="text-sm font-bold mb-3 leading-snug group-hover:text-primary transition-colors duration-300">{cert.name}</h4>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{cert.detail}</p>
                  
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline mt-auto pt-1"
                    >
                      <ExternalLink size={10} /> Verify Certificate
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
