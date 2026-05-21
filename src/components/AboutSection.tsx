import { MapPin, GraduationCap, Code2, Award, Briefcase, Sparkles, Brain, Cpu, MessageSquare } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  const stats = [
    { label: 'Internships', value: '3 Completed', icon: Briefcase, color: 'text-neon-blue bg-neon-blue/10 border-neon-blue/20' },
    { label: 'Academic Standing', value: '9.2 CGPA', icon: GraduationCap, color: 'text-neon-purple bg-neon-purple/10 border-neon-purple/20' },
    { label: 'Certifications', value: '10+ Active', icon: Award, color: 'text-neon-cyan bg-neon-cyan/10 border-neon-cyan/20' },
    { label: 'Open Source', value: '30+ Repos', icon: Code2, color: 'text-neon-blue bg-neon-blue/10 border-neon-blue/20' },
  ];

  const categories = [
    {
      title: 'AI Engineering',
      icon: Brain,
      description: 'Building custom RAG architectures (vector & vectorless), orchestrating multi-agent systems with CrewAI, and fine-tuning VLMs/LLMs with QLoRA to deliver context-aware, low-hallucination document reasoning pipelines.',
    },
    {
      title: 'Full-Stack Development',
      icon: Cpu,
      description: 'Designing high-performance APIs with FastAPI/Node.js, architecting collaborative frontends using Next.js/React and Liveblocks, and integrating client-side sandbox runtimes like WebContainers.',
    },
    {
      title: 'Automation & Workflows',
      icon: MessageSquare,
      description: 'Orchestrating complex, event-driven web scraper pipelines and business process automations utilizing n8n, Apify, multi-channel webhooks, and conversational outreach CRM agents.',
    },
  ];

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-neon-blue/[0.02] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-neon-purple/[0.02] blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">About Me</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Personal <span className="gradient-text">Narrative</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            A quick look into who I am, what drives me, and the milestones I've achieved.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Narrative Info (Left) */}
          <div
            className={`lg:col-span-7 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="glass rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-accent" />
              
              <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-6 uppercase tracking-wider">
                <Sparkles size={16} className="animate-pulse" /> Who I Am
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-4 leading-snug">
                I build intelligent web applications and advanced AI reasoning systems that bridge technology with practical value.
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                I am a recent Information Science & Engineering graduate from Bahubali College of Engineering with an exceptional <strong className="font-semibold text-foreground">CGPA of 9.2/10</strong>. My focus is at the intersection of AI Engineering and Full-Stack Development.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Over the course of three internships at <strong className="font-semibold text-foreground">CryptoTech Laboratories</strong>, <strong className="font-semibold text-foreground">ScalePods</strong>, and <strong className="font-semibold text-foreground">Infosys Springboard</strong>, I have built complex document parsing pipelines, automated WhatsApp lead systems scaling to hundreds of leads weekly, and fine-tuned Vision-Language Models to solve structural document parsing tasks.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-border/50">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted text-xs font-medium text-foreground/80">
                  <MapPin size={14} className="text-red-400" />
                  Bangalore, Karnataka
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-xs font-medium text-primary">
                  <Sparkles size={14} />
                  Seeking Full-Time AI/Full-Stack Roles
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Grid (Right) */}
          <div
            className={`lg:col-span-5 grid grid-cols-2 gap-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            style={{ transitionDelay: '400ms' }}
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass rounded-2xl p-5 hover:border-primary/20 transition-all duration-500 hover:-translate-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500" />
                  <div className={`p-3 w-fit rounded-xl border mb-4 ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                  <h4 className="text-sm font-semibold text-muted-foreground mb-1 group-hover:text-foreground transition-colors">{stat.label}</h4>
                  <p className="text-lg font-bold text-foreground">{stat.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* What I Do Sub-section */}
        <div className="mt-24 max-w-5xl mx-auto">
          <h3 className={`text-xl font-bold mb-10 text-center uppercase tracking-widest text-primary/80 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            What I Do
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className={`glass rounded-2xl p-6 relative overflow-hidden transition-all duration-700 hover:border-primary/20 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${600 + idx * 150}ms` }}
                >
                  <div className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-700 group-hover:w-full w-0" />
                  <div className="p-3 w-fit rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform duration-500">
                    <Icon size={22} />
                  </div>
                  <h4 className="text-lg font-bold mb-3">{cat.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
