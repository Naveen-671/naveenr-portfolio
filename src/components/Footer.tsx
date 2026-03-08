import { Github, Linkedin, Mail, Code2, BookOpen, Heart, Brain } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/Naveen-671', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/naveen-r-4413822a1/', label: 'LinkedIn' },
  { icon: Brain, href: 'https://huggingface.co/Naveen671', label: 'HuggingFace' },
  { icon: Mail, href: 'mailto:naveenr08012005@gmail.com', label: 'Email' },
  { icon: Code2, href: 'https://leetcode.com/u/TPzIqmrcK5/', label: 'LeetCode' },
  { icon: BookOpen, href: 'https://geeksforgeeks.org/user/naveenr09bgm/', label: 'GeeksforGeeks' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border py-10">
      {/* Animated gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-shimmer bg-[length:200%_100%]" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-5">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-125 hover:drop-shadow-[0_0_8px_hsla(var(--neon-blue)/0.4)]"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            © {new Date().getFullYear()} Naveen R · Built with <Heart size={12} className="text-red-400 animate-pulse" /> from Bangalore
          </p>
        </div>
      </div>
    </footer>
  );
}
