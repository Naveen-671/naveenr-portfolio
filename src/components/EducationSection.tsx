import { GraduationCap, Award } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const certs = ['Google Data Analytics', 'IBM AI Fundamentals', 'HuggingFace AI Agents'];

export default function EducationSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
          <div className={`glass rounded-xl p-6 card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-muted/60 text-primary">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Bachelor of Engineering</h3>
                <p className="text-xs text-muted-foreground">Information Science & Engineering</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Bahubali College of Engineering — VTU Belagavi</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="text-2xl font-bold gradient-text">9.2</span>
              <span className="text-xs text-muted-foreground">CGPA</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Expected Graduation: 2026</p>
          </div>

          <div className={`glass rounded-xl p-6 card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '150ms' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-muted/60 text-primary">
                <Award size={20} />
              </div>
              <h3 className="font-semibold text-sm">Certifications</h3>
            </div>
            <div className="space-y-3">
              {certs.map((cert, i) => (
                <div
                  key={cert}
                  className={`flex items-center gap-2 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-sm text-muted-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
