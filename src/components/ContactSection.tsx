import { useState } from 'react';
import { Mail, Linkedin, Github, Send, Code2, BookOpen, Brain } from 'lucide-react';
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
  { icon: Mail, href: 'mailto:naveenr08012005@gmail.com', label: 'Email', detail: 'naveenr08012005@gmail.com' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/naveen-r-4413822a1/', label: 'LinkedIn', detail: 'naveen-r' },
  { icon: Github, href: 'https://github.com/Naveen-671', label: 'GitHub', detail: 'Naveen-671' },
  { icon: Brain, href: 'https://huggingface.co/Naveen671', label: 'HuggingFace', detail: 'Naveen671' },
  { icon: Code2, href: 'https://leetcode.com/u/TPzIqmrcK5/', label: 'LeetCode', detail: 'TPzIqmrcK5' },
  { icon: BookOpen, href: 'https://geeksforgeeks.org/user/naveenr09bgm/', label: 'GeeksforGeeks', detail: 'naveenr09bgm' },
];

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast({ title: 'Validation Error', description: result.error.issues[0].message, variant: 'destructive' });
      return;
    }
    setSending(true);
    setTimeout(() => {
      toast({ title: 'Message sent! ✨', description: "Thanks for reaching out. I'll get back to you soon." });
      setForm({ name: '', email: '', message: '' });
      setSending(false);
    }, 800);
  };

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      {/* Background geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 right-[10%] w-32 h-32 border border-primary/5 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-[10%] w-24 h-24 border border-accent/5 rotate-45 animate-float" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-1/2 right-[5%] w-16 h-16 border border-neon-cyan/5 rounded-lg rotate-12 animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-xs font-semibold text-primary uppercase tracking-[0.3em] mb-4 block">Connect</span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Have a project in mind or want to collaborate? Drop me a message.
          </p>
        </div>

        <div className={`max-w-4xl mx-auto grid md:grid-cols-5 gap-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
          <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
            <div className="relative group">
              <Input
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="bg-muted/40 border-border focus:border-primary/50 transition-all duration-300 h-12"
              />
              <div className="absolute bottom-0 left-0 w-0 group-focus-within:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
            </div>
            <div className="relative group">
              <Input
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-muted/40 border-border focus:border-primary/50 transition-all duration-300 h-12"
              />
              <div className="absolute bottom-0 left-0 w-0 group-focus-within:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
            </div>
            <div className="relative group">
              <Textarea
                placeholder="Your message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="bg-muted/40 border-border resize-none focus:border-primary/50 transition-all duration-300"
              />
              <div className="absolute bottom-0 left-0 w-0 group-focus-within:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
            </div>
            <Button type="submit" disabled={sending} className="gap-2 glow-blue group h-12 px-8">
              <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              {sending ? 'Sending...' : 'Send Message'}
            </Button>
          </form>

          <div className="md:col-span-2 flex flex-col justify-center gap-3">
            {socials.map(({ icon: Icon, href, label, detail }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 glass rounded-xl p-4 group relative overflow-hidden transition-all duration-500 hover:border-primary/20 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
                style={{ transitionDelay: `${400 + i * 80}ms` }}
              >
                <div className="absolute top-0 left-0 h-0 group-hover:h-full w-[2px] bg-gradient-to-b from-primary to-accent transition-all duration-500" />
                <Icon size={18} className="text-primary group-hover:scale-110 transition-transform duration-300 shrink-0" />
                <div>
                  <span className="text-sm font-medium text-foreground block">{label}</span>
                  <span className="text-xs text-muted-foreground">{detail}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
