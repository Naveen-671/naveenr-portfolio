import { useState } from 'react';
import { Mail, Linkedin, Github, Send, Code2, BookOpen, Brain, ArrowUpRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { z } from 'zod';
import emailjs from '@emailjs/browser';

const schema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Invalid email').max(255),
  message: z.string().trim().min(1, 'Message is required').max(1000),
});

const socials = [
  { icon: Mail, href: 'mailto:naveenr.aidev@gmail.com', label: 'Email', detail: 'naveenr.aidev@gmail.com' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/naveen-r-dev/', label: 'LinkedIn', detail: 'naveen-r-dev' },
  { icon: Github, href: 'https://github.com/Naveen-671', label: 'GitHub', detail: 'Naveen-671' },
  { icon: Brain, href: 'https://huggingface.co/Naveen671', label: 'HuggingFace', detail: 'Naveen671' },
  { icon: Phone, href: 'tel:+918618106703', label: 'Phone', detail: '+91 8618106703' },
  { icon: Code2, href: 'https://leetcode.com/u/TPzIqmrcK5/', label: 'LeetCode', detail: 'TPzIqmrcK5' },
];

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast({ title: 'Validation Error', description: result.error.issues[0].message, variant: 'destructive' });
      return;
    }
    setSending(true);

    try {
      // Support environment variables (recommended for Vercel/production) with fallback hardcoded placeholders
      const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_671_naveen';
      const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_671_naveen';
      const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      // We will attempt to send, and show an error/warning if the keys are placeholders,
      // but otherwise proceed with standard EmailJS sending.
      if (PUBLIC_KEY === 'YOUR_PUBLIC_KEY' || PUBLIC_KEY === '') {
        console.warn('EmailJS keys are not configured yet.');
        // Fallback mock delivery to simulate successful workflow in dev mode so it is elegant
        await new Promise((resolve) => setTimeout(resolve, 800));
        toast({
          title: 'Demo message received! ✨',
          description: "This portfolio is live! Once you update the EmailJS keys in your environment variables (.env or Vercel), messages will go straight to your inbox.",
        });
      } else {
        await emailjs.send(
          SERVICE_ID,
          TEMPLATE_ID,
          {
            from_name: result.data.name,
            from_email: result.data.email,
            message: result.data.message,
            to_name: 'Naveen R',
          },
          PUBLIC_KEY
        );
        toast({ title: 'Message sent! ✨', description: "Thanks for reaching out. I've received your email." });
      }

      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error);
      toast({
        title: 'Send Error ❌',
        description: 'Failed to deliver message. Please contact naveenr.aidev@gmail.com directly.',
        variant: 'destructive',
      });
    } finally {
      setSending(false);
    }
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

        <div className={`max-w-5xl mx-auto grid md:grid-cols-[1.2fr_1fr] gap-12 items-start transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
          {/* Form card */}
          <div className="glass rounded-2xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-700" />
            <h3 className="text-lg font-bold mb-1">Send a Message</h3>
            <p className="text-sm text-muted-foreground mb-6">I'll get back to you as soon as possible.</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative group/input">
                  <Input
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="bg-muted/40 border-border focus:border-primary/50 transition-all duration-300 h-12"
                  />
                  <div className="absolute bottom-0 left-0 w-0 group-focus-within/input:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
                </div>
                <div className="relative group/input">
                  <Input
                    type="email"
                    placeholder="Your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="bg-muted/40 border-border focus:border-primary/50 transition-all duration-300 h-12"
                  />
                  <div className="absolute bottom-0 left-0 w-0 group-focus-within/input:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
                </div>
              </div>
              <div className="relative group/input">
                <Textarea
                  placeholder="Tell me about your project..."
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="bg-muted/40 border-border resize-none focus:border-primary/50 transition-all duration-300"
                />
                <div className="absolute bottom-0 left-0 w-0 group-focus-within/input:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
              </div>
              <Button type="submit" disabled={sending} className="w-full gap-2 glow-blue group/btn h-12 text-base">
                <Send size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                {sending ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>

          {/* Social links */}
          <div className="space-y-4">
            <div className="mb-2">
              <h3 className="text-lg font-bold mb-1">Connect With Me</h3>
              <p className="text-sm text-muted-foreground">Find me on these platforms.</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {socials.map(({ icon: Icon, href, label, detail }, i) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass rounded-xl p-4 group/card relative overflow-hidden transition-all duration-500 hover:border-primary/20 hover:scale-[1.03] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${400 + i * 80}ms` }}
                >
                  <div className="absolute top-0 left-0 w-0 group-hover/card:w-full h-[2px] bg-gradient-to-r from-primary to-accent transition-all duration-500" />
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover/card:scale-110 transition-transform duration-300">
                      <Icon size={16} />
                    </div>
                    <ArrowUpRight size={14} className="text-muted-foreground opacity-0 group-hover/card:opacity-100 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 transition-all duration-300" />
                  </div>
                  <span className="text-sm font-semibold text-foreground block mb-0.5">{label}</span>
                  <span className="text-[11px] text-muted-foreground truncate block">{detail}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
