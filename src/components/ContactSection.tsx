import { useState } from 'react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { z } from 'zod';

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Invalid email').max(255),
  message: z.string().trim().min(1, 'Message is required').max(1000),
});

const socials = [
  { icon: Mail, href: 'mailto:naveenr08012005@gmail.com', label: 'Email' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/naveen-r-4413822a1/', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/Naveen-671', label: 'GitHub' },
];

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast({ title: 'Validation Error', description: result.error.issues[0].message, variant: 'destructive' });
      return;
    }
    toast({ title: 'Message sent!', description: "Thanks for reaching out. I'll get back to you soon." });
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have a project in mind or want to collaborate? Drop me a message.
          </p>
        </div>

        <div className={`max-w-3xl mx-auto grid md:grid-cols-5 gap-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-4">
            <Input
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-muted/40 border-border focus:border-primary/50 transition-colors duration-300"
            />
            <Input
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-muted/40 border-border focus:border-primary/50 transition-colors duration-300"
            />
            <Textarea
              placeholder="Your message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="bg-muted/40 border-border resize-none focus:border-primary/50 transition-colors duration-300"
            />
            <Button type="submit" className="gap-2 glow-blue group">
              <Send size={16} className="group-hover:translate-x-1 transition-transform duration-300" /> Send Message
            </Button>
          </form>

          <div className="md:col-span-2 flex flex-col justify-center gap-4">
            {socials.map(({ icon: Icon, href, label }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-3 glass rounded-lg p-4 card-hover group transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
                style={{ transitionDelay: `${400 + i * 100}ms` }}
              >
                <Icon size={18} className="text-primary group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
